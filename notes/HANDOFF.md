# Handoff, 05:15 on 29 December

Read this, then the last 40 lines of `PROGRESS.md`. Everything is committed; work only in this folder.

## Where it stands
- Public: https://aidanallman.github.io/tiptoe/ is build three (from 09bbd01). Everything after it is committed and not yet public.
- Release candidate: 8ea08e7. 54 of 54 tests on a clean copy. The judges' copy on port 5229 is this commit.
- Judge rounds are closed: 7.1, 7.4 (same 20), 7.6 (20 new). Early build, unwitting: 6.0 and 5.2. Papers in `tools/judge/panels`.

## Left to do, in order
1. Truth bot on a clean copy, nights 1 to 3 (`NIGHT=n node tools/bots/truth.mjs sim 45`), zero quiet lies wanted.
2. Play the candidate for real on phone and laptop shapes, look at the pictures, fix only faults. No new features. Freeze at 08:00.
3. Publish: `sh tools/publish.sh`, look at every new picture in `docs/studio/best` and `docs/studio/shots`, privacy grep, commit `docs`, push, then `node tools/bots/live-address.mjs desktop 4` and `phone 4`, and `node dev/studio-live.mjs`.
4. Tell the coordinator 15 minutes before the quiet window (about 40 minutes from 08:00). Frame rate reading first, with the load written down.
5. Trailer: `node tools/film/trailer.mjs --full`, then `node tools/film/stills.mjs --full`. Before it: the word "aim" becomes "slide", the sock shot starts at `film(0)`, doorway cut rechecked against Fig's times.
6. Live view clip: `node tools/studio-record.mjs --out <file> --secs 28.4 --query "cut=wall"`.
7. Check both videos frame by frame, then put the five deliverables in `deliverables/`: link, trailer, live view clip, screenshots, fact sheet. Bulky work goes to the external drive folder for this project.
8. Fact sheet from `node tools/facts.mjs`, `tools/judge/panels/*/summary.json`, `notes/`, `PROGRESS.md`. Judges are AI. Panels G and H saw other scores in the live view picture before writing their own. Nobody has listened to the sound. No real phone, Safari or Firefox was tested. The live view clip shows the hole about two seconds past the repair.

## Rules that bite
Ports 5220 to 5229 only, one browser through `tools/browser-lock.mjs`, `.gpu-lock` in the shared parent for heavy work, stop only your own processes, leave `.tmp/audio` alone, commit by file name, no private details in anything public.
