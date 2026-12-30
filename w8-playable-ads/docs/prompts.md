# Prompts

Both prompts are complete on their own, so either one can be pasted into Google AI Studio (Build), Netlify Agent Runners or another builder.

## Ad 1: Starve the Monster

Built in conversation with Claude. This is the build brief written out as one reusable prompt, including the changes made after testing (slower monster, litter moved clear of the bins, the new button text).

```text
Build a mobile playable ad (HTML5 mini-game advert) called "STARVE THE MONSTER" for a student anti-litter campaign named DEBUG THE CITY. Audience: Malaysian primary school kids aged 6 to 12. Campaign line: "Rubbish goes in the bin. Pick it. Sort it. Lock it."

DELIVERABLE
One self-contained index.html. Canvas 2D art, WebAudio sound, embedded fonts, no external requests, under 1 MB. Portrait first, landscape supported, touch and mouse through pointer events.

CONCEPT
Kuala Lumpur, 2090, late afternoon under green smog. A Trash Monster made of recognisable litter sits in the street. It grows when it eats litter and shrinks when litter is sorted. Adults appear only from the waist down, in orange trousers with silver shin stripes and black boots.

THE ONE MECHANIC
Drag litter into the matching bin: BLUE for paper, ORANGE for plastic and cans, BROWN for glass. The monster reaches out to steal litter, and the player can snatch it back out of its hand. A wrong bin shakes and returns the item. Nobody can lose or get stuck.

FLOW, about 30 seconds
0. HOOK, 3 seconds, plays by itself. A janitor sweeps, litter rains down, the monster rears up with the janitor's legs kicking in its mouth, then gulps.
1. TEACH with zero words. One newspaper, one pointing hand that drags it to the blue bin.
2. ROUND 1. Two items. The monster grabs slowly.
3. ROUND 2. Four items. The monster grabs faster.
4. LOCK. The three lids glow. Tap each one to slam and padlock it.
5. PAYOFF. The starved monster hiccups the janitors back out and crumbles. The city wipes from smog to a clean blue day.
6. END CARD. Logo, campaign line, 1 to 3 stars, one large pulsing button "Clean up my street", small "Play again", footer "Student concept ad".

CTA
const CLICK_URL = "" at the top of the script. When it holds a link, call mraid.open if it exists, otherwise window.open. When it is empty, open a card titled "Your first real mission": Pick up one piece of litter. Drop it in the right colour bin. Close the lid. The CTA fires only from a real tap. No store badges, no invented ratings.

RULES
No instruction text during play. If the player waits 3 seconds, show the hand on a correct move. First input within 3.5 seconds, and a tap skips the hook. Every touch gets sound and movement at once. Drag, tap then tap, and keys 1, 2, 3 all work. Visible mute button of at least 44 px. Respect prefers-reduced-motion. Bold flat 2D cartoon, thick dark outlines, readable at 360 px wide.

Play it through at 360x640, 390x844 and 844x390, then fix any overlap, clipping or console error before you finish.
```

## Ad 2: Lids Down

This is the exact prompt sent to Netlify Agent Runners.

```text
Build a mobile playable ad (HTML5 mini-game advert) called "LIDS DOWN!" for a student anti-litter campaign named DEBUG THE CITY. Audience: Malaysian primary school kids aged 6 to 12. Campaign line: "Rubbish goes in the bin. Pick it. Sort it. Lock it." This ad sells ONLY the third step, LOCK IT.

DELIVERABLE
A single self-contained index.html served at the site root as a plain static site. No framework, no build step, no backend, no database, no external requests at all: all CSS, JS, art and sound inline (draw art with Canvas 2D paths or inline SVG, synthesise sound with WebAudio). Under 1 MB. If you want a display font, embed a small subset as base64 woff2 (for example Lilita One or Baloo 2 from the fontsource npm package), otherwise use a rounded system stack. 60fps on a mid-range phone, devicePixelRatio aware, works in portrait 9:16 (primary) and landscape, resizes live, no scrolling, no text selection, touch and mouse via pointer events.

CONCEPT
Kuala Lumpur, 2090, NIGHT. A neon mamak back alley (roller shutters, a tiled five-foot-way, warm string bulbs, magenta and cyan neon signs with simple shapes, Petronas-like twin tower silhouettes far away, wet ground reflecting the neon). Three big friendly wheelie bins stand in a row, front-on, lids open, with faces implied by reflectors: BLUE for paper, ORANGE for plastic and cans, BROWN for glass (Malaysian recycling colours, do not change them). Cartoon pests want what is inside: RATS running along the ground from left and right, COCKROACHES dropping from the pipes above, FLIES buzzing in on wobbly curves. They are funny, never scary: big eyes, tiny teeth, no blood.

THE ONE MECHANIC: tap a bin to SLAM its lid. The lid slams instantly, stays shut for about 0.9 seconds, then springs open again. If a pest reaches a bin while the lid is shut it BONKS off with squash and stretch, sees stars, and tumbles away. If the lid is open the pest dives in, the bin shakes and burps, and one of three glowing alley bulbs goes out (it comes back with the next 3 bonks, so nobody can lose or get stuck).
THE TWIST from wave 3: a janitor's gloved hand (arm only, orange sleeve, never show an adult's face) tosses neat rubbish towards the matching bin. Rubbish needs an OPEN lid, pests need a SHUT lid. So the player must read what is coming, not mash.

FLOW (about 30 seconds in total)
0. HOOK, 3 seconds, plays by itself: a lone bin, lid open, a rat tiptoes in on a drum roll, peers inside, then eyes light up everywhere in the dark (dozens of glowing pairs). Swarm noise. Freeze.
1. TEACH with zero words: one slow rat approaches the middle bin, time slows almost to a stop just before it jumps, and an animated pointing hand taps the bin with a ripple. The game waits for the player. Tap: SLAM, BONK, screen shake, confetti of tin-can clangs.
2. WAVE 1: 3 single pests, one lane at a time.
3. WAVE 2: 5 pests, mixed lanes, two overlapping, combo counter shown as growing stars.
4. WAVE 3: pests plus 3 pieces of thrown rubbish as described.
5. FINALE: the entire swarm charges all three bins at once. Time slows, all three lids glow, hand cue taps. One tap slams ALL THREE at once in a chain, a shockwave ring sends every pest flying off screen.
6. META PAYOFF, 2.5 seconds: the bins upgrade in front of the player (bolts lock, lids turn chrome with a glowing padlock badge, wheels light up), dark alley lights up section by section, string bulbs all on, a clean street. Two janitors seen from the WAIST DOWN only (orange trousers with silver shin stripes, black boots) do a little dance.
7. END CARD: logo "DEBUG THE CITY", line "Rubbish goes in the bin. Pick it. Sort it. Lock it.", 1 to 3 stars based on how many pests got in, and ONE large pulsing button "Lock the city down". A small "Play again" text button under it. Small footer text: "Student concept ad".

CTA BEHAVIOUR
There is no live game to install yet, so never claim there is one: no app store badges, no Roblox name or logo, no invented numbers, ratings or awards. Implement function onCTA(): if window.CLICK_URL is a non-empty string, call mraid.open(url) when mraid exists, else window.open(url). Otherwise show an in-ad card titled "Your first real mission" with three illustrated ticks: "Pick up one piece of litter", "Drop it in the right colour bin", "Close the lid", and the small line "Debug the City is a student concept. The full game is not out yet." Set const CLICK_URL = "" at the very top of the script with a comment. The CTA must only ever fire from a real tap. Also keep a small persistent CTA pill in the top corner from wave 2 onward.

RULES
- No instruction text during gameplay. Teach by motion and the pointing hand only. Short reward words like "BONK!" are fine.
- If the player does nothing for 3 seconds, show the hand again on the correct bin.
- First input is possible within 3.5 seconds of load, and tapping skips the hook.
- Every tap gives feedback inside 100 ms: sound, squash, particles, shake.
- Sound starts only after the first tap, with a visible mute button of at least 44px. Respect prefers-reduced-motion by removing screen shake.
- Tap areas are generous (the whole bin column). Works with one thumb. Also allow keys 1, 2, 3 or arrow keys plus Enter for accessibility.
- Pause timers when the tab is hidden.
- Never use em dashes in visible copy.
- Look: bold flat 2D cartoon with thick dark outlines, saturated neon on deep blue night, big readable shapes at 360px wide. It must look like a polished studio ad, not a prototype: gradients in the sky, neon glow, rim light on bins, shadows under everything, eased motion with anticipation and overshoot.
- Expose window.__ad = { state, skipTo(stateName) } for testing, with state names hook, teach, wave1, wave2, wave3, finale, payoff, end.

Before you finish, play it through in a headless browser at 390x844 and 844x390, fix any overlap, clipping or console error, and check the end card fits at both sizes.
```
