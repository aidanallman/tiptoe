# Memory check

Run with `node tools/bots/memory.mjs <frozen|current|shots> <phone|desktop>`: real input, garbage collected before each reading, headless Chrome on a shared machine under heavy load (1 min load 29 to 190). MB. "GL" is every texture and buffer the game allocated, plus the canvas. "GPU" is the Chrome GPU process footprint. Frozen is round 1 (c80864d), current is the working tree of that hour.

| Run | Point | JS heap | geo / tex | GL | GPU |
|---|---|---|---|---|---|
| frozen phone | after load | 30 | 91 / 24 | 115 | 181 |
| frozen phone | night 1, night 2 | 35, 36 | 299/45, 300/56 | 139, 141 | 266, 284 |
| current phone | after load | 36 | 116 / 29 | 121 | 212 |
| current phone | night 1, night 2, restart 3 | 42, 43, 43 | 309/47, 309/58, 198/52 | 142, 143, 140 | 294, 317, 312 |
| current desktop | after load | 43 | 129 / 31 | 195 | 289 |
| current desktop | night 1, night 2, restart 3 | 49, 50, 49 | 354/52, 354/65, 240/59 | 287, 337, 332 | 435, 558, 485 |

Renderer process footprint stayed between 170 and 290 MB in every run.

## 1. A real leak: Mum's room, once per night home

- `src/render/mum-room.js:93` `dispose()` frees `material.map` only. Each night adds 11 textures on a phone (about 1 MB, the knit bump maps) and it never frees them. Fix: dispose every texture on each material (`bumpMap` at least).
- Same function does not free the bulb's shadow (`bulb` made at `src/render/mum-room.js:73`). Desktop: one more 1024 cube shadow map per night, 24 MB colour plus 24 MB depth. Fix: `bulb.shadow.dispose()`.
- Steady across restarts: geometries, listeners, live audio nodes, renderer process. JS heap gains about 1 MB a night.
- Unexplained and small: current build on phone gains about 18 DOM nodes a night (desktop element count is flat).

## 2. Growth caused by the judges' screenshots

200 screenshots on an idle game: heap, geometries, textures and renderer flat; GPU process footprint 227 to 407 MB. It is Chrome's capture, not the game. The arcade now closes the whole Chrome when the last seat leaves.

## 3. Large but steady

Phone: about 140 MB of GL objects. `src/main.js` (line 16, `antialias: quality !== 'high'`) gives the phone tier a 4x MSAA canvas although the picture is drawn through its own targets: canvas total 32 MB, most of it the MSAA.

Five largest, current build:

| Phone | MB | Desktop | MB |
|---|---|---|---|
| `post.js:43` MSAA colour, 624x1350 | 12.9 | `mum-room.js:73` bulb shadow (colour + depth, per copy) | 48 |
| `world/bake.js:84` 810x2580 | 8.0 | `post.js:43` MSAA colour, 1280x720 x4 | 28 |
| `world/bake.js:79` 810x2580 | 8.0 | `world/bake.js:56` 512x512x14 | 19 |
| `world/bake.js:104` 540x1720 half float | 7.1 | `world/bake.js:104` 864x2752 half float | 18 |
| `post.js:43` colour, or its depth | 6.4 each | 2048 shadow (colour + depth, via `post.js:51`) | 32 |

(Paths are under `src/render/`.)
