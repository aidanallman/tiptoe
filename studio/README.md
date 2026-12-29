# The house that is building Tiptoe

A doll's house at night with one room per agent. Everything that happens in it really happened: the residents act out the studio's own logs.

**Run it**: `sh studio/start.sh`, then open http://localhost:5225/studio/ . The script starts (or restarts) the collector and the live server and leaves a running one alone. Logs: `.tmp/studio-collect.log`, `.tmp/studio-serve.log`.

**Replay**: `studio/?replay=1&speed=60`. Also `last=300` (start that many real seconds before the end) or `from=2026-12-29T03:45:00Z`, `sock=12` (the giant passes at 12 s), `fps=30`, `q=1` (pixel ratio). Replay reads the two log files, so it needs no live server, only static files.

**Film it**: `node tools/studio-record.mjs --out name.mp4 --secs 24 --fps 30 --size 1080x1920 --query "last=260&speed=9&sock=13"`. Frame by frame from the real log, under the machine lock, into the folder `tools/workdir.sh` prints, under `studio/`.
**Look at it**: `node tools/studio-look.mjs .tmp/name 1080x1920 "replay=1&last=300&speed=4" 2,9,16`.

## What is real
- `events.jsonl`: what each agent said out loud with `tools/say.mjs`. Append only.
- `activity.jsonl`: written by `tools/studio-collect.mjs` from the agents' transcripts. Written live to `.tmp/studio/`, copied here every 15 minutes. `totals.json` counts tool calls and tokens per agent.
- The transcript folder comes from `TIPTOE_SESSION` or the git-ignored `studio/local.json` (`{"session": "..."}`).

An activity event is assembled from an allow list: `t, who, kind, n, of, file, add, ms, to, role, shot`. `file` is a bare file name from inside this repo. Commands, prompts, messages, thoughts, outputs and paths are never written. `node tools/studio-scan.mjs` checks the public files against this machine's own private words. `shots/` holds small copies of pictures agents looked at inside this repo.

## Publishing it
`node tools/studio-build.mjs` writes `docs/studio/`: one bundled script, the frozen logs and small pictures, all relative, no server, under 4 MB. It opens on the whole night. The clock slows for a delivery or a line worth reading, hurries through quiet stretches, and the plate under the gable clock (or the small sign at the top) always says the true speed.

## The words
One sentence at a time, about whoever the camera is looking at, in words a child knows. `src/plain.js` holds all of them: `FILES` says what each file is about ("building little houses"), `SAID` retells each logged message, `PICS` lists the pictures for the big board. A new message without a retelling is quoted if it is plain, otherwise the caption says only what surely happened. File names never reach the screen. When you add a message with `say.mjs`, add its line to `SAID`.

`best/` holds the board's pictures: real frames of the game, each shown from the minute it was true.

## Who lives where, and what things mean
Attic Juno, 3 Tuck and Pip, 2 Bramble and Moss, 1 Wren and Otto, ground floor Fig and the front hall. Judges, and anyone the house has no room for, come up the street with a suitcase, wait on the doorstep, play in the hall, hold up their score and go home.

| You see | It really was |
|---|---|
| A present on the swing between floors | a handoff logged with `say.mjs ... handoff --to` |
| The big picture on the roof | the game as it looked at that minute |
| The giant on the roof, grey where unfinished | each `done` colours in the next part |
| A paper plane | a message to another agent, or a new one being hired |
| A balloon to the roof | a commit (a small house) or a `done` (the next piece of the giant, then landmarks) |
| Pictures held up or pinned to the wall | the screenshot that agent had just opened |
| The cat on the work | `blocked`, until `unblocked` or `done`, and three real hold-ups: the browser one robot kept for 16 minutes, an old copy that came back, the full disk |
| A teacup lost | a tool call that failed |
| Lamp off, nightcap on | finished, paused, or ten quiet minutes. Stretching: work started again |
| Tuck's sock down the wall | lines Tuck has written tonight |
| A number on a card | that judge's logged score |

The giant's sock passing by is ours. It keeps its own hours.

Lettering and all art are our own, drawn in code.
