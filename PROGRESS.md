# Progress (enough to pick the build up after a restart)
Deadline: 1 p.m. US Central, Tue Dec 29 2026. Aim: all five deliverables by 11 a.m. Read notes/DESIGN.md first.

**After a restart**: `PORT=5220 nohup node tools/serve.mjs > .tmp/serve.log 2>&1 &`, then the live view collector and server (see studio/README.md).
**Pace**: three agents at a time, one browser at a time, heavy work under ../.gpu-lock.

## Shifts
- First: Bramble (gameplay, map, camera), Wren (live view), Tuck (giant)
- Second: Moss (city, light, post), Pip (sound)
- Third: Fig (lettering, HUD, cinematics), then bots and judges

## Log
- 21:45 studio opened, design and contract written, team started
- 21:50 slowed to three agents because the Mac was overloaded
- 21:50 node_modules, .tmp and deliverables/work moved to ~/.tiptoe-build and linked, because the Desktop syncs to iCloud
- 22:03 external drive available for big output, see tools/workdir.sh; back to three agents once Wren ends the first shift
