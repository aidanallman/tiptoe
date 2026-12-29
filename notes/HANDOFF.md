# Handoff, updated 05:30 on 29 December

Due: videos and fact sheet to the coordinator by 11:00; the competition closes at 13:00 Central. Report to the local session "Opus Game Competition" (id in the notes outside this public folder).

Read this, then the last 40 lines of `PROGRESS.md`. Everything is committed; work only in this folder.

## Where it stands, 07:40
- FINAL BUILD PUBLIC: da4ab6d, built from e55f03b. 60 of 60 tests, played at the public address on both shapes, door proof 6 of 6 there, live view page clean.
- Frame rate read at 06:31 on the build before it: 60 on every shape (`PROGRESS.md`).
- `deliverables/`: fact sheet written, live view clip final and checked frame by frame (29.2 s), 20 screenshots, trailer being recut by Kit for the mended roof.

## Left to do
1. Kit's recut: check every frame of `deliverables/tiptoe-trailer.mp4` once more, look at stills 06, 07, 10, 15, 16.
2. Read the fact sheet against `node tools/facts.mjs` one last time.
3. Tell the coordinator; final report. `deliverables/` stays out of git.

## Rules that bite
Opus and Sonnet only. Nothing is posted anywhere beyond the public repo and its page. Hand picture-heavy checks to a helper that reports in a few lines.
Ports 5220 to 5229 only, one browser through `tools/browser-lock.mjs`, `.gpu-lock` in the shared parent for heavy work, stop only your own processes, leave `.tmp/audio` alone, commit by file name, no private details in anything public.
