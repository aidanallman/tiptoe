#!/usr/bin/env node
// Play Tiptoe through the arcade, one command at a time. Paths printed are relative to the repo.
import { ensure, send } from './client.mjs';
const HELP = `node tools/judge/play.mjs <session> <command>
  open phone|desktop|landscape-phone [--fresh]
  watch <seconds>          let time run, hands off
  press [x y]              finger or mouse button down, and keep it down
  drag x y [seconds]       move there (mouse: the foot follows the pointer. touch: the foot moves as your finger moves)
  release                  let go
  tap [x y]
  hold <seconds>           keep pressing while time runs
  key <Space|ArrowUp|...> down|up
  step x y [hold seconds]  press, drag to x y, hold, let go, wait for the foot
  close
  --then <seconds>         how long to watch after an action (default 0.4)
node tools/judge/play.mjs film <name> <seconds> [phone|desktop]`;
const argv = process.argv.slice(2), opts = {}, rest = [];
for (let i = 0; i < argv.length; i++) { if (argv[i] === '--fresh') opts.fresh = true; else if (argv[i] === '--then') opts.then = argv[++i]; else rest.push(argv[i]); }
let [session, cmd, ...args] = rest;
if (session === 'film') [session, cmd, ...args] = [cmd, 'film', ...args];
if (!session || !cmd) { console.log(HELP); process.exit(1); }
try { await ensure(); console.log((await send(session, cmd, args, opts)).line); } catch (e) { console.log('error: ' + e.message); process.exit(1); }
