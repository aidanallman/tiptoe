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

## Who lives where
Attic Juno, 3 Tuck and Pip, 2 Bramble and Moss, 1 Wren and interface, ground floor Fig and testers. Balloon to the roof: a commit (a small city piece) or a `done` (the next piece of the giant). Basket in the lift: a handoff. Paper plane: a message or a new hire. Cat on the work: blocked. Dropped cup: something failed. Lamp off: asleep, finished or ten quiet minutes. Tuck's sock out of the window grows with the lines Tuck writes.

Lettering and all art are our own, drawn in code.
