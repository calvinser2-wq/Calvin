// Plays ad 1 from start to finish with real pointer drags.
// Usage: node tools/test_ad1.js <url or file path> <output folder> [portrait|small|landscape|desktop]
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const target = process.argv[2], outDir = process.argv[3];
const url = /^https?:/.test(target) ? target : 'file://' + path.resolve(target);
fs.mkdirSync(outDir, { recursive: true });

async function play(browser, name, viewport, touch) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: touch ? 2 : 1, hasTouch: touch, isMobile: touch });
  const page = await ctx.newPage(), errors = [], requests = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  page.on('request', r => { if (!r.url().startsWith('data:') && r.url() !== url) requests.push(r.url()); });
  const shot = n => page.screenshot({ path: `${outDir}/${name}-${n}.png` });
  const ad = () => page.evaluate(() => ({ state: __ad.state, ...__ad.s }));
  const until = async (f, ms = 12000) => { const t = Date.now(); let s; while (Date.now() - t < ms) { s = await ad(); if (f(s)) return s; await page.waitForTimeout(40); } throw Error(`${name}: timeout in ${s.state}`); };
  const dragTo = async (it, b) => { await page.mouse.move(it.x, it.y); await page.mouse.down(); await page.mouse.move((it.x + b.x) / 2, (it.y + b.y) / 2, { steps: 5 }); await page.mouse.move(b.x, b.y - 20, { steps: 5 }); await page.mouse.up(); };

  const t0 = Date.now();
  await page.goto(url); await page.waitForTimeout(650); await shot('1-hook-a'); await page.waitForTimeout(1350); await shot('2-hook-b');
  let s = await until(s => s.state === 'teach'); const interactive = Date.now() - t0;
  await until(s => s.items.some(i => i.st === 'rest')); await page.waitForTimeout(1700); await shot('3-teach');
  // wrong bin must bounce, never score
  s = await ad(); await dragTo(s.items[0], s.bins[2]); await page.waitForTimeout(500);
  s = await ad(); if (s.sorted !== 0) throw Error('wrong bin scored');
  while (true) {
    s = await until(s => ['lock', 'payoff'].includes(s.state) || s.items.some(i => i.st === 'rest'));
    if (s.state === 'lock' || s.state === 'payoff') break;
    if (s.state === 'r1' && !page.r1) { page.r1 = 1; await page.waitForTimeout(500); await shot('4-round1'); s = await ad(); }
    if (s.state === 'r2' && !page.r2) { page.r2 = 1; await until(q => q.arm, 9000).catch(() => { }); await page.waitForTimeout(650); await shot('5-round2-grab'); s = await ad(); }
    const it = s.items.find(i => i.st === 'rest'); if (it) await dragTo(it, s.bins[it.b]); await page.waitForTimeout(330);
  }
  await page.waitForTimeout(900); await shot('6-lock');
  for (const b of (await ad()).bins) { await page.mouse.click(b.x, b.y); await page.waitForTimeout(260); }
  await until(s => s.state === 'payoff'); await page.waitForTimeout(1200); await shot('7-hiccup'); await page.waitForTimeout(1000); await shot('8-clean');
  await until(s => s.state === 'end'); const total = Date.now() - t0; await page.waitForTimeout(1900); await shot('9-end');
  const over = await page.evaluate(() => [...document.querySelectorAll('#end *, #mute')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1); }).map(e => e.id || e.className || e.tagName));
  await page.click('#cta', { force: true }); await page.waitForTimeout(700); await shot('10-mission');
  await page.click('#done', { force: true }); await page.click('#again', { force: true }); await until(s => s.state === 'teach');
  s = await ad();
  console.log(JSON.stringify({ name, interactiveMs: interactive, totalMs: total, errors, requests, offscreen: over, replaySorted: s.sorted }));
  await ctx.close(); if (errors.length || requests.length || over.length) process.exitCode = 1;
}
(async () => {
  const b = await chromium.launch();
  const only = process.argv[4], sizes = { portrait: [390, 844, true], small: [360, 640, true], landscape: [844, 390, true], desktop: [1440, 900, false] };
  for (const [n, [width, height, touch]] of Object.entries(sizes)) if (!only || only === n) await play(b, n, { width, height }, touch);
  await b.close();
})();
