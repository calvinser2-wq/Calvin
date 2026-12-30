// Plays ad 2 from start to finish, slamming lids just before each pest lands.
// Usage: node tools/test_ad2.js <url or file path> <output folder> [portrait|small|landscape|desktop] [play|mash|idle]
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const [, , target, outDir, only, mode = 'play'] = process.argv;
const url = /^https?:/.test(target) ? target : 'file://' + path.resolve(target);
fs.mkdirSync(outDir, { recursive: true });
async function play(browser, name, viewport, touch) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: touch ? 2 : 1, hasTouch: touch, isMobile: touch });
  const page = await ctx.newPage(), errors = [], requests = [], seen = {}, t0 = Date.now(); let lastTap = 0;
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  page.on('request', r => { if (!/^(data|blob):/.test(r.url()) && r.url() !== url) requests.push(r.url()); });
  const shot = n => page.screenshot({ path: `${outDir}/${name}-${n}.png` });
  const X = b => viewport.width / 2 + (b - 1) * Math.min(viewport.width * .3, 160);
  const tap = async b => { lastTap = Date.now(); await page.mouse.click(X(b), viewport.height * .72); };
  await page.goto(url); let s, stateAt = {};
  while (Date.now() - t0 < 60000) {
    s = await page.evaluate(() => ({ st: __ad.state, ...__ad.stats }));
    if (!seen[s.st]) { seen[s.st] = 1; stateAt[s.st] = Date.now() - t0; }
    const k = s.st + '-shot', due = { hook: 1.9, teach: 1.6, wave1: 1.2, wave2: 3, wave3: 3.5, finale: 1.6, payoff: 1.9, end: 2 }[s.st];
    if (!seen[k] && s.t > due) { seen[k] = 1; await shot(Object.keys(stateAt).length + '-' + s.st); if (s.st === 'end') break; continue; }
    if (mode === 'mash') { if (s.st !== 'end') await tap(Math.floor(Math.random() * 3)); await page.waitForTimeout(90); continue; }
    if (mode === 'idle') { await page.waitForTimeout(200); continue; }
    if ((s.st === 'teach' || s.st === 'finale') && seen[k] && Date.now() - lastTap > 500) await tap(1);
    else if (/wave/.test(s.st)) for (const p of s.pests) if (p.left < .35 && !s.shut[p.b]) { await tap(p.b); break; }
    await page.waitForTimeout(25);
  }
  const over = await page.evaluate(() => [...document.querySelectorAll('#cta,#again,#line,#stars,#logo,#mute')].filter(e => { const r = e.getBoundingClientRect(); return r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1; }).map(e => e.id));
  if (s.st === 'end') { await page.click('#cta', { force: true }); await page.waitForTimeout(700); await shot('9-mission'); }
  console.log(JSON.stringify({ name, mode, stateAt, eaten: s.eaten, bonks: s.bonks, stars: s.stars, finished: s.st === 'end', errors, requests, offscreen: over }));
  await ctx.close();
}
(async () => {
  const b = await chromium.launch(), sizes = { portrait: [390, 844, true], small: [360, 640, true], landscape: [844, 390, true], desktop: [1440, 900, false] };
  for (const [n, [width, height, touch]] of Object.entries(sizes)) if (!only || only === n) await play(b, n, { width, height }, touch);
  await b.close();
})();
