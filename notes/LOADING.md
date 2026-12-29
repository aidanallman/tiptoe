# A lost file must never leave a blank screen

Fixed in 4e80ac3: an inline loader in `index.html` (three tries, gives up on a silent line, a note that a tap or key clears), `src/fetch.js` for the giant and sound, giant falls back to the light one, sound keeps asking quietly, the note card no longer waits on a lost font.

Test: `node tools/release.mjs` (built in a copy), then `node tools/bots/lossy.mjs <copy>/docs list`, `... docs`, `... docs slow`, `... docs extra`. Phone shape, CPU 4x slower, plain static folder, machine load 90 to 390. "Live" is the first real frame, in seconds from opening. After a message the file is put back and the screen tapped.

| File | dropped once | dropped always | stalled for ever | 404 |
|---|---|---|---|---|
| `code/v/tiptoe.js` | live 3 | message 2, tap recovers 3 | message 21, tap recovers 3 | message 2, tap recovers 3 |
| `giant-low.bin` | live 4 | message 4, tap recovers 2 | message 19, tap recovers 2 | message 4, tap recovers 1 |
| `tiptoe-a.mp3` | live 3 | live 3 | live 3 | live 4 |
| `tiptoe-b.mp3` | live 3 | live 3 | live 3 | live 4 |
| `first-tall.webp` | live 6 | live 3 | live 3 | live 3 |
| `icon.svg` | live 3 | live 4 | live 3 | live 3 |
| `mansalva.woff2` | live 3 | live 3 | live 3 | live 3 |
| `aurore.woff2` | live 3 | live 3 | live 3 | live 4 |

Whole network at 1.5 Mbit/s with 300 ms delay: live at 16.1 s. Nothing lost: live at 3.7 s.

32 lost-file cases: none stuck, no page errors. Also checked: a tap while the file is still gone brings the note back, a key recovers once it returns, lost sound is asked for again.

On a laptop (`... docs laptop`), with `giant-high.bin` lost the light giant stands in: live at 4 s when dropped, 2 s on 404, 18 s when stalled.

Not covered: the page itself (`index.html`) failing shows the browser's own error.

The public site changes only after `node tools/release.mjs` and a push.
