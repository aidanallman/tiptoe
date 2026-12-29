# TIPTOE: design and contract

You are a mile-high giant who stayed out far too late. Home is on the other side of a sleeping city. Get there one huge socked foot at a time without waking anybody. Especially Mum.

Everyone alive has sneaked home past bedtime. That is the whole joke and the whole tension.

## The three things we must win on
1. **Scale you feel.** A block-sized sock lands and the mist rolls away from it, streetlights sway, a tram looks like a toy next to the toes.
2. **Quiet.** The game is about gentleness. The most dramatic moment is a landing that makes no sound at all.
3. **Light.** The city is dark and blue, lit by a huge moon, street lamps and mist. Every mistake lights windows, warm gold spreading outward in a ripple. Failure is the prettiest thing in the game, which is what makes it funny and cruel.

## The giant
A big soft teenager, any gender. Mustard chunky-knit jumper, dark trousers rolled at the ankle, long red and cream striped wool socks with a hole at the left big toe (the toe is a character: it wiggles, it curls when a cat is close). Shoes off, laces tied together, carried in one hand (THE universal image of sneaking in). Messy hair with a few birds asleep in it. Huge round nose, sleepy worried eyes, very readable from far away. Walks in a grand cartoon sneak: knees high, shoulders up, elbows in, free hand spread for balance. Holds breath with puffed cheeks when a foot is in the air. Winces at noise. Mouths "sorry". Upper body fades into moonlit haze, thin clouds drift past the chest, a little plane blinks past at head height.

## The one rule of control
**Hold to lift. Drag to aim. Let go and it comes down.** Everything else is learned by seeing.
- Press and hold anywhere: the next foot lifts and swings forward to a sensible default spot by itself. Holding and releasing with no drag at all is already a legal step, so a four year old can play.
- Drag: moves the foot. Touch is relative (thumb never has to cover the landing spot). Mouse: the foot goes to the pointer. Keyboard: Space holds, arrows/WASD steer.
- Let go: the foot falls, slowly at first, then faster. Press again and it catches itself. Speed at touchdown is loudness. Tapping to feather the last bit gives a perfectly silent landing. Easy to do, lovely to master.
- Hovering too long: balance wobbles, the foot drifts in growing circles, then it drops by itself. Waiting costs something.

## Landing spot
Players of an earlier game with this idea said they could not tell where the foot would land. In ours it is the clearest thing on screen: the giant's own moon shadow under the raised foot, sharp and foot shaped with toes, edged with a crisp bright outline that tightens as the foot drops. Clear = pale moonlight outline. Something in the way = that thing lights up and jiggles, and the outline breaks up and turns coral there (shape and motion change as well as colour, so it works for colour blind players).

## Sleep meter
Three letters: **Z Z Z**. Big, soft, breathing with the city's snore. Noise eats them, quiet slowly restores them. All gone = the city wakes. The score is how many people you woke. Lower is better, zero is legendary.
While a foot hangs over a loud place, the part of the letters this landing would cost turns orange and trembles. The one thing to blame gets an outline. Holding the foot still for two seconds makes the landing softer: the ring closes, and some orange prints turn white. After the first three steps the print rests beside a quiet place, so every step wants a small slide.

## Things in the way (all readable without words)
Nothing and nobody is ever hurt. Buildings are springy: they squash flat and pop back up with a boing, lights on, someone at the window.
- **Houses**: squash, boing, loud.
- **Trams**: slide along rails on a rhythm. Land in front and it brakes with an angry ding ding. Wait for the gap.
- **Cats**: sit in the best spots with glowing eyes. Hover above and they look up, then stroll away, very slowly, while you wobble. Step on one: enormous yowl (cat is fine, furious).
- **Dogs**: opposite of cats. Linger nearby and they start to growl, then bark. Move on quickly.
- **Power lines**: catch a wire with the foot low and it twangs like a guitar string.
- **Car park**: alarms. **Water**: quiet if gentle, then your sock squelches for the next two steps.
- **Soft things**: park grass, haystacks, a mattress factory roof (poof, silent, a tiny treat).
- **Clock tower**: when it strikes, its bongs cover any noise. Go go go.
- **The sneeze**: one set piece, late. A cloud tickles the giant's nose. Handle it or the whole city gets it.

## The route (one unbroken night, about three minutes)
0. **Opening shot**: street level, a real quiet street. Lamps hum, a cat, a late tram. The light goes. Lamps sway. A striped sock the size of the block comes down through the mist without a sound and stops filling the frame. The toe pokes out of its hole and wiggles. Camera rises up the leg, up through cloud, to a huge worried face with a finger to its lips. Title.
1. **Old Town**: teaches by layout. Squares, a park, first cat.
2. **The Canals**: water, bridges, boats, mist, lamps reflected.
3. **Tramtown**: tram lines, wires, car parks, the clock tower. The busiest.
4. **The Hills**: suburbs, dogs, washing lines, the sneeze, the last long steps.
5. **Home**: a cottage as big as a mountain, one last creaky step, the door... and a lamp clicks on. Mum. In the chair. With the look. Score.

**Caught**: windows light in a ring that spreads to the horizon. The giant freezes and pretends to be a landmark (Statue of Liberty with a shoe as the torch, a lighthouse, a tree with birds, a mountain). Two seconds, a laugh, back to the start of the district.

## Look
Storybook night photographed through a tilt-shift lens. NOT purple neon, NOT flat low-poly, NOT grey realism. Deep blue-green night (#07141f to #16364a), moon light a cool pale silver, lamps and windows real warm sodium gold, mist catching both. Materials feel handmade: knitted wool you can see stitches in, slate, wet cobbles, painted plaster. The mustard jumper and red striped socks are the only saturated things in the blue, so the eye always finds the giant.

## House rules
- Copy: short, warm, human. No contrast phrasing ("not X, it's Y"), no middle-dot separators, no emojis, no explainer subtitles.
- UI: no cards with coloured left edges, no light top bezels, no glow halos on text, no ring spinners. Hand-made feel.
- Every number we publish is measured.
- Never write private details, absolute home paths or account names into any file in this repo. It is public.

---
# Technical contract
Plain ES modules, WebGL2, three.js r188 through an import map (`"three": "/node_modules/three/build/three.module.js"`, `"three/addons/": "/node_modules/three/examples/jsm/"`). No framework, no build in development. A release is bundled with esbuild into `docs/` (GitHub Pages). All asset URLs go through `new URL('../../assets/x', import.meta.url)` or a relative `assets/x` from the page root: the live site sits under `/tiptoe/`.

**Targets**: 60 fps at 1080p on an Apple M2, 30+ on a mid phone. Under 200 draw calls, under 600k triangles on high. First paint under 2 s, total download under 8 MB. `quality` is 'high' | 'mid' | 'low'; low = phone.

**World space**: y up. The giant walks toward **+z**, the camera is ahead of the giant looking back toward -z, so we see the face. Screen right is +x. Foot 0 is the giant's left foot, on the +x side. Foot 1 is the right foot, on -x. Foot is about 34 long, 15 wide. The giant is about 125 tall. Houses 4 to 9 tall and 5 to 8 wide, towers up to 26, tram 9 long and 2.4 tall, street 5 to 6 wide, cat about 2.4 (toy-town proportions on purpose, so things read on a phone).
The playable corridor is x in [-60, 60]; districts run along +z, about 260 each, starting at z = 0. The world must be dressed well beyond the corridor (x to about +-260, plus hills and skyline).

**Files and owners**
- `src/map/`: `buildMap(seed)` pure data, no three. Gameplay owns.
- `src/core/`: `createSim(map, opts)` pure, deterministic, fixed 1/120 s step, runs in Node. Gameplay owns.
- `src/main.js`, `src/input.js`, `src/camera.js`: gameplay owns.
- `src/render/world.js` (+ helpers): `createWorld({THREE, renderer, scene, map, quality})`. World owns. Also `src/render/post.js` (`createPost({renderer, scene, camera, quality})` with `render(dt, state)` and `setSize`).
- `src/render/giant.js`: `createGiant({THREE, scene, quality})`. Giant owns.
- `src/audio/audio.js`: `createAudio()`. Sound owns.
- `src/ui/`: HUD, titles, endings.
- `studio/`: the live view.

**Every view module** returns `{ update(dt, state, events, camera), dispose?() }` and must cope with any state at any time (restarts, slow motion, time jumps). Modules never write to `state`.

**map** (all arrays of plain objects):
```
{ seed, length, spawn:[{x,z},{x,z}],
  districts:[{id:'oldtown'|'canals'|'tramtown'|'hills'|'home', z0, z1, checkpoint:[{x,z},{x,z}]}],
  streets:[{pts:[[x,z],...], w, kind:'cobble'|'asphalt'|'rail'|'path'}],
  pads:[{id, type:'square'|'park'|'water'|'carpark'|'grass'|'hay'|'mattress'|'rooftop'|'sand'|'field', poly:[[x,z],...]}],
  water:[{poly}],
  buildings:[{id,x,z,w,d,h,yaw,kind:'house'|'terrace'|'shop'|'tower'|'church'|'clock'|'factory'|'barn', people, hue:0..1}],
  lamps:[{x,z,h}], trees:[{x,z,r,h}], props:[{kind,x,z,yaw}],
  trams:[{id, path:[[x,z],...], len, speed, phase, gap}],
  cats:[{id,x,z}], dogs:[{id,x,z}], wires:[{id,ax,az,bx,bz,y}], clock:{x,z,...} }
```
**state** (read only for views):
```
{ t, phase:'title'|'play'|'caught'|'home', phaseT, district, 
  feet:[{x,y,z,yaw,vy,planted,surface,wet}, {...}],   // sole centre, y = height above ground
  active:0|1, held:bool, up:bool,                       // up = a foot is in the air
  drop:{x,z,yaw}, clear:0..1, hits:[{type,id}],         // where the foot lands if released now, sway included
  reach:{x,z,rx,rz}, wobble:0..1,
  noise:0..100, woken:int, asleep:int, steps:int, silent:int,
  mask:0..1 (clock covering noise), sneeze:0..1,
  trams:[{id,x,z,yaw,braking}], cats:[{id,x,z,mode:'sit'|'look'|'walk'|'bolt',yaw}], dogs:[{id,x,z,alert}],
  progress:0..1 }
```
**events** (drained every frame): `{type, x, z, ...}` with types
`lift{foot}`, `land{foot,x,z,yaw,surface,loud:0..1,silent:bool,hits}`, `squash{id}`, `wake{x,z,radius,power}` (windows light outward from here), `settle`, `tramBell{id}`, `catLook{id}`, `cat{id}` (yowl), `dog{id,level}`, `wire{id}`, `alarm`, `splash`, `squelch`, `poof`, `clock{n,of}`, `sneezeStart`, `sneezeHeld`, `sneeze`, `slip`, `checkpoint{district}`, `caught{pose}`, `home`, `mum`.

**Test hooks**: `window.__tiptoe = { state, map, sim, setQuality, teleport(district), pause(), step(seconds), info() }`. `?harness=1` stops the clock so tools can step it. `?district=n` starts there. `?q=low|mid|high`.

**Tools**: `PORT=522x node tools/serve.mjs`, `node tools/shot.mjs URL out.png [--mobile] [--size WxH] [--wait ms] [--frames n --every ms] [--eval js]` (put images in `.tmp/`). Look at your own screenshots, critically, many times. For frame-rate tests or long captures take the machine lock: `mkdir ../.gpu-lock` first, `rmdir ../.gpu-lock` after; if it exists, wait. Kill only processes you started.

**Git**: one shared checkout, no branches. Commit only your own files, by name (`git add <files> && git commit -m "..." -- <files>`), often. End commit messages with a blank line then `Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>` (use your own model name).

**Studio log**: tell the live view what you are doing, in plain funny-human words, a few times an hour and always at these moments:
`node tools/say.mjs <your name> start|note|done|blocked|unblocked|handoff "short text" [--to name]`
It must be true. It ends up on a public screen.

**Going easy on the machine**: one dev server for everyone, already running at http://127.0.0.1:5220 (restart: `PORT=5220 nohup node tools/serve.mjs > .tmp/serve.log 2>&1 &`). One headless browser at a time across the team: shot.mjs enforces it, and any script of yours that launches a browser must `import { lock } from './browser-lock.mjs'` and `await lock()` first. Batch your checks into one browser visit. Check `uptime` before heavy steps (renders, captures, frame-rate tests) and wait if load is far above 20; heavy steps go one at a time under `../.gpu-lock`. Commit often: a restart could happen at any moment.

**Bulky files live off the Desktop** (the Desktop syncs to iCloud and the disk is nearly full). `node_modules`, `.tmp` and `deliverables/work` are links to `~/.tiptoe-build/`. Keep every screenshot, frame dump, raw render, .blend and wav behind `.tmp/` or `deliverables/work/`, never loose in the repo, and delete frame dumps as soon as the video made from them is checked. Do not run `npm install` (it would replace the link); ask Juno for packages.

**Big output** (frame dumps, raw video, renders): write to the folder printed by `tools/workdir.sh`. It is an external drive when mounted, else `deliverables/work`. Ask again before each capture, quote the path (it has spaces), use numbered patterns like `frame-%05d.png` (that drive grows `._` files), and never put source there.

## Nights (Bramble, shift 4). The contract for weather
- `state.night` (1, 2, 3 ...), `map.night`, `map.mirror` (true on even nights: every x is flipped, feet swap sides; the cottage and the camera stay as they were). `?night=n`. Night 1 is unchanged.
- "Sneak out again" calls `sim.nextNight()`. It reopens the page with `?night=n+1`, so every view simply builds the new town. Being caught and "Start the night again" stay on the same night.
- `state.weather = { kind: 'clear' | 'snow' | 'storm', wind, gustIn, gustDir, gust, flash, rollIn, rumble }`
  - `wind`: signed push along x right now, units. `gustIn`: seconds until the next gust while it can be seen coming (0 when none is). `gustDir`: -1 or 1. `gust`: strength now, 0 to 1.
  - `flash`: 1 at the lightning, fading in half a second. `rollIn`: seconds until the thunder after a flash (0 when none is due). `rumble`: 0 to 1 while it rolls. `state.mask` follows it, so anything that already listens to the clock works.
- Snow: `state.prints = [{ x, z, yaw, foot, depth }]`, oldest first, at most 80, emptied at a new start. `foot.slide` runs 1 to 0 while a landed foot slides to the print.
- Storm: `map.puddles = [{ x, z, r }]` on the squares. A foot in one is a small splash and squelches for two steps (the usual `splash` and `squelch` events).
- Events: `slide {foot, x, z}`, `flump {ids}` (these roofs drop their snow, once each), `flash {in, dur}` (thunder follows after `in` seconds and rolls for `dur`), `thunder {dur}`, `gustSoon {in, dir, dur}`, `gust {dir, dur, power}`.
