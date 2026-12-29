# Progress (enough to pick the build up after a restart)
Deadline: 1 p.m. US Central, Tue Dec 29 2026. Aim: all five deliverables by 11 a.m. Read notes/DESIGN.md first.

**After a restart**: `PORT=5220 nohup node tools/serve.mjs > .tmp/serve.log 2>&1 &`, then the live view collector and server (see studio/README.md).
**Pace**: three agents at a time, one browser at a time, heavy work under ../.gpu-lock.

## Shifts
- First: Bramble (gameplay, map, camera), Wren (live view), Tuck (giant)
- Second: Moss (city, light, post), Pip (sound)
- Third: Fig (lettering, HUD, cinematics), then bots and judges

Bramble first shift done 22:04: whole route playable in grey boxes. Pip on second shift.

## Log
- 21:45 studio opened, design and contract written, team started
- 21:50 slowed to three agents because the Mac was overloaded
- 21:50 node_modules, .tmp and deliverables/work moved to ~/.tiptoe-build and linked, because the Desktop syncs to iCloud
- 22:03 external drive available for big output, see tools/workdir.sh; back to three agents once Wren ends the first shift
- 22:05 git data lives in ~/.tiptoe-build/git (the .git here is a pointer file)
- 22:25 Tuck's giant done (first shift), Moss's city in, Pip's sound in, Fig's wordmark and HUD in. Real input walk looks superb.
- Next shifts: Bramble 2 (keep the face in frame while a foot is held; reaction beat after landing; scoring spread; bigger cats), Wren 2 (live view art pass), bots and judge rig
- 22:35 Pip done (no human has listened). Bramble second shift started: face framing, choices, scoring, difficulty
- 23:07 Fig done: title, HUD, opening, caught, homecoming, Mum's note (src/cinema.js, src/render/mum-room.js). Otto (Sonnet) started on the judge rig (tools/judge, tools/bots, port 5227)
- For the release: og:image needs the full live address; check fonts load from the bundled docs/
- 23:08 Moss done (world, caught wave, wet square, canals). Wren second shift: live view art pass, judges queue, docs/studio build. Juno: release bundle into docs/
- 23:12 tools/release.mjs builds the site into docs/; checked served from a plain static folder
- 23:25 Bramble second shift done (face in frame, two forks per district, fair scores, quiet help). Moss third shift: load time, hills, cat
- 23:43 what broke: my walk script held the one browser for 16 minutes (the opening film changed what the first press does). Fixed the script, and the lock now gives up after 10 minutes
- 00:10 Otto done: judge rig proven, all seven claims true (notes/JUDGE-RIG-PROOF.md). Round 1 judging starts on frozen copy c80864d: panels A to H, plus two control panels (sessions kite and lantern) on early build 01f126a who are not told
- 00:23 PUBLISHED: github.com/aidanallman/tiptoe, https://aidanallman.github.io/tiptoe/ (Pages serves docs/ on main). Played from the live address with tools/bots/live-address.mjs: 5 steps on desktop and phone shapes, 60 fps, ready in 1.7 s and 4.1 s at load 146 and 229
- To publish again: node tools/release.mjs && node tools/studio-build.mjs, look at new pictures in docs/studio/shots, commit docs, push, rerun live-address.mjs
- Next: rest of round 1 (panels C to H, and lantern control), then fixes, round 2, trailer, clip, screenshots, fact sheet
- Idea for load time: show a still picture of the opening frame at once and fade into the live one
- Fix list so far: a quick click or fast drag should make the foot twitch (coordinator played it); caught pose needs a longer beat or closer camera; still picture during load
- 00:42 panels A and B in; Bramble third shift on the noise rule and fairness
- 00:40 one panel at a time and a fresh Chrome per panel from now on (swap is eating the disk). Otto: arcade change and memory check (notes/MEMORY.md)
- Round 1 fix list for Fig after Bramble: note from Mum at the start ("be home by ten"), share button must answer visibly, reward for silence, place names, reason to play a second night, early hint of home, flat roses at the cottage, pale fog stripe over the jumper (Moss), long step print leaving the screen
- 00:37 control panel kite (early build, not told): overall 6 6 5 6 7, average 6.0, and it called the grey city plain boxes. Compare with panel C (same people, current build)
- 00:45 panel C (current build): 8 7 6 7 8, average 7.2 against 6.0 from the same five people on the early build
- 00:50 Moss fourth shift: noise ring, silent prize, dawn through the night, judge bugs. Tuck next: twitch, totter, hair seam. Then Fig.
- 00:55 Bramble third shift done (noise ring numbers, fair stumbles, no lazy clicking, touch drag, dogs). Fig second shift: Mum's first note, reward for silence, share answer, secret ending, forecast, still picture while loading
- PLAN "Every night is different": night 1 clear, night 2 snow (quiet, slippery, footprints stay), night 3 storm (thunder covers noise). Bramble owns state.night, ?night=n and rules; Moss weather; Pip sound; Fig note and names
- Order agreed with the coordinator: truth of the footprint proven by a bot (Otto, notes/TRUTH.md), then snow night. FEATURE FREEZE 8 a.m. Live view scored charm 8.4 but understood 5.67: Wren must make who is doing what clearer before the final clip. Fact sheet must give both 7.07 and the early build's 6.0
- 01:12 Moss fourth shift done (amber ring, fireflies, dawn, barks). Bramble fourth shift: honest feet, framing, nights 2 snow and 3 storm
- 01:18 Fig second shift done (Mum's first note, five moods, neighbours, secret ending, still while loading, names, forecast). Tuck second shift: totter, twitch, pride, side view. Still to ask Pip: unheard streak, totter, snow and storm
- 01:20 DECISION: round 1 closes with panels A to D (20 people) plus control kite. Round 2 = all 40 people on the improved build once ring, truth check, nights and memory fixes are in (aim about 3 a.m.). Round 3 on a subset if time allows before the 8 a.m. freeze
- 01:25 Otto: truth bot 2120 landings, 2 lies (wire, bell ending), with Bramble. Memory: phone about 140 MB steady, one leak in Mum's room (Moss fixing), screenshots cause Chrome's growth. Moss fifth shift: snow and storm
- 01:27 Otto: loading must survive dropped, stalled or missing files (tools/bots/lossy.mjs, notes/LOADING.md). Must be in the next publish
- 01:40 Tuck second shift done. Pip third shift: snow, storm, streak music. Three nights are in the rules
- 01:48 disk low: two agents only (Bramble, Otto); Moss and Pip pausing. Judge pictures and early frames moved to the external drive (judge-pictures, early-frames)
- 01:50 Pip paused (recipes written, not packed or wired: see list in studio log). .tmp/audio (17 MB scratch) is left alone: the safety guard asked for Aidan's OK to delete it. Resume Pip after Bramble or Otto ends
- QUIET WINDOW: save frame-rate reading, trailer capture and final live view capture for ONE window after the 8 a.m. freeze (about 40 min). Tell the coordinator 15 minutes ahead with the length. Trailer capture steps the clock frame by frame, so only the frame-rate reading truly needs quiet
- 01:55 Otto: loading survives lost files, 32 of 32 cases (notes/LOADING.md). Moss: snow and storm drawn. tools/publish.sh builds from the last commit in a clean copy, plays it, then fills docs/. Pip wiring sound for nights
- 01:58 round 1 closed, 20 people: see tools/judge/panels/round1/summary.json. New from panel D: awake count fell from 130 to 126 after a loss (Bramble)
- 02:10 PUBLISHED second build (commit 3b3bbb7), played from the live address on both shapes
- 02:10 truth rerun, 2360 landings a night: quiet lies night 1: 5 samples, night 2: 1, night 3: 0, all from power lines. Bramble fixing. Do NOT claim zero until rerun. Round 2 starts from the commit that passes
- fix list: returning hand overlapped by a speech bubble on phones (Juno doing)
- 01:58 bubbles no longer cover the hand (dev/bubbles.mjs). Earlier times in this file after 00:50 were estimates, git times are right
- 02:00 Pip done: streak music, snow, storm, Mum's snore, 2.79 MB of sound, still no human listener. Wren third shift: be understood; sheet .tmp/judge/live-view-2.jpg for round 2
- 02:06 truth rerun on 81f6d09: zero quiet lies on nights 1, 2, 3 (7093 landings). Waiting for Moss's lit wire, then freeze and round 2 (two panels at a time, plus control lantern)
- 02:10 ROUND 2 opens on frozen commit ce8e8de. Panels run as fresh agents, sessions judge-a2 ... judge-h2, papers in tools/judge/panels/round2, plus control lantern (panel D people, laptop, early build). Order: A, B, C, D, E, F, G, H, lantern
- 02:15 Moss done (wire, blink, wind). Kit hired: trailer rig, storyboard, animatic, draft stills (tools/film, deliverables). Bramble todo after round 2: HAIR 130 to 140 in src/camera.js, tuft clips in wide
- 02:32 Wren third shift done: billboard, plain sentences, live-view-2.jpg, clip 03b on the drive (never use 03 without b). Still to do: dawn clip after 07:15, caption higher in wide portrait shots, final 20 to 30 s clip
- 02:42 round 2 panel A: 8 7 6 7 8 = 7.2 (was 6.6). Fix list 2: hand must not say "let go" over a house (show the slide first); Zs must never refill while more people wake; one clear meaning for the outline; always a quiet landing in reach (Hills); caught needs a lasting mark (note, Mum crosser); hold on Mum longer, plainer small print; door opens on flat black, black patches at wall foot (Moss/Fig); note photo covers the sound button
- 02:43 round 2 panel B: 8 7 8 8 8 = 7.8 (was 7.4). Bramble fifth shift on Zs, hand order, print under pointer, sneeze, quiet spot always in reach, lasting mark. Visual list for Moss, Tuck, Fig later: carried shoes ghost, white fringe on title hair, noisy cottage windows, flat black behind the door
- 02:50 storyboard and animatic reviewed. Moss sixth shift: cottage wall hole, hallway behind the door, noisy windows, shoe ghost, hair fringe. Kit's notes to send when a panel closes: print must be quiet white when "let go" shows; "Get home" shot quiet too; cat shot light is harsh; hold the link longer (stay 30 to 35 s); reshoot after the cottage fix. deliverables/draft stays out of git
- 02:53 round 2 panel D: 7 8 8 6 7 = 7.2 (round 1 had the same people; compare with tally). Biggest: aim not repeatable on desktop, press lost during a yawn, jagged print has no size. All sent to Bramble. Control lantern now playing the early build with the same people
- PLAN CHANGE: round 2 is panels A to D again (same people, so before and after can be compared) plus lantern. Panels E to H (20 new people) become round 3, on the build with these fixes, before the freeze
- 02:58 round 2 panel C: 7 8 6 8 8 = 7.4 (was 7.2). ROUND 2 with the same 20 people: overall 7.4 (was 7.1), fun 6.65 (6.35), clear 6.3 (6.15), beauty 8.85, original 8.75, finished 7.85, share 7.65. Live view 6.65 (was 7.03), but understood 6.8 (was 5.75). Fig fourth shift: Mum longer, letter, share button, hints
- 03:23 Moss sixth shift done (26475e5, b4029de): cottage whole, dim hallway, calm windows, no shoe ghost, no hair fringe; Hills 33 of 35 spots under 600k. Kit on trailer notes and a dry run of the full command
- 03:28 Fig fourth shift done (c0f013e): Mum holds 5.4 s, letter and photo fit in nine sizes, share always answers, bigger hints. Bramble committed his rules (6bba12b, 0d4804e), truth rerun still to come. Pip on the ending timing and rule sounds
- 03:36 Bramble fifth shift done. My own truth rerun on a clean copy of c0f013e, 6900 landings: 0 quiet lies on nights 1, 2, 3; exact 97.7, 97.9, 94.7 percent; 45 of 45 tests. Pointer test: same pointer, same landing
- 03:37 ROUND 3 opens on frozen commit c0f013e with new people, panels E, F, G, H. Papers in tools/judge/panels/round3. Live view shown afterwards with a new sheet from Wren (live-view-3.jpg)
- 03:40 control lantern: the round 2 laptop people on the 01f126a early build, not told: 5 6 6 4 5 = 5.2, against 7.2 for the same people on the round 2 build. With kite: early build 5.6 over ten sittings (6.0 and 5.2). Panel F opens
- 03:46 Pip fifth shift done (701509e, 96ad9f2): ending sounds read Fig's cut times, wake sound grows with people, small bell when the print turns white. 2.80 MB. No human has listened. Third publish starting
- 03:47 PUBLISHED third build (from 09bbd01), played at the live address on both shapes, 4 steps each, 60 fps, ready 1.5 s and 1.4 s (load 58 and 43). Live replay page opened at its live address on both shapes: 60 fps, no errors; opening is slow and the billboard clips, both sent to Wren
- 03:55 Kit done (61999de): dry run at full size, 3 shots in 2 min 41 s; whole trailer forecast 8 min, 650 MB of work files on the drive. Animatic reviewed again, good. Before the final render: game now says "slide", trailer still says "aim", make them match; recheck the doorway cut on Fig's committed timing
- 04:03 Wren fourth shift done (73936bd, 2e5913d): the hole in the wall is now the story of the clip, one sign at a time, crafts match makers. live-view-3.jpg ready for panels E to H. Final clip command: node tools/studio-record.mjs --out <file> --secs 29.2 --query "cut=wall". Test render 04b on the drive looked at in stills, good
- 04:08 round 3 panel F (laptop, new people): 9 7 8 7 6 = 7.4. Bramble sixth shift: reach edge, stuck feet, teach "wait", Zs preview. Tuck: wrist stump in the sneeze close-up, breath, pale shoes. Moss later: cottage shutter flicker (two surfaces, pictures judge-f3 0311 to 0318). Panel H seated, F scoring the live view
- 04:10 panel F live view (sheet 3): 8 6 8 7 5 = 6.8. Wren: matching before and after pictures, sheet 4
- 04:13 round 3 panel E (phone, new people): 7 8 7 8 8 = 7.6. Top fault for both new panels: the print slides sideways at full reach (Bramble, first). Fig fifth shift: sock in the first half second, share the letter as a picture, letter jump, hand retires. Panel G seated (phone)
- 04:15 panel E live view (sheet 3): 6 8 6 8 7 = 7.0. Same complaint as F, passed to Wren
- Wren fifth shift done (f8afadf): wall story unbroken with a matching before and after, then panel F and its real scores. Final: node tools/studio-record.mjs --out <file> --secs 28.4 --query "cut=wall". Sheet 4 ready. Fact sheet note: the hole stays on screen about 2 s after the repair commit
- 04:28 Tuck fourth shift done (5e7e174, 2fa46d2): closed forearm and new nose pinch, breath aside, shoes now teal canvas with cream toes (trailer must be refilmed). Moss seventh: shutter flicker, outline on snow
- 04:35 Fig fifth shift (0d772de, b614315): sock on screen from the first frame, landing at about 2.0 s, hand at 4.7 s phone and 5.8 s laptop; letter goes out as a picture. Still to retake the loading picture after Bramble's map commit. Bramble's new map took 2.5 to 4 s to build: told to bake it
- 04:46 round 3 panel H (laptop, new people): 8 9 8 6 8 = 7.8; live view sheet 3: 7 8 7 7 8 = 7.4. H saw other judges' score cards in the live view picture before writing its own: say so in the fact sheet
- 04:52 round 3 panel G (phone, new people): 8.5 6.5 8 6.5 8 = 7.5; live view 7 5.5 8 6.5 7.5 = 6.9. ROUND 3, 20 NEW people: overall 7.6, clear 7.2 (was 6.3), fun 6.85, finished 8.2, live view 7.0. G and H saw other scores in the live view picture
- Last list. Bramble: sneeze press, first lesson, resting print near a quiet spot, show the culprit, wire and cat, keyboard, wait hint. Fig: doorway exposure, statue held longer with Mum's line, Mum's face light, bigger jokes, loading picture. Stop adding at 06:00
- Moss seventh shift done (e063329): shutters, chimneys, door opens inward, print with a dark edge on bright ground and thick from the side; Hills peak 606 to 609 thousand triangles, 4 of 64 spots over. Clip and trailer must be refilmed
- Fig fifth shift complete (1842cda, 359709c, 603c653): doorway light, statue stands 6 s with 16 Mum lines, 44 whispers, Mum's face, presses while loading remembered, loading picture retaken. Waiting for Bramble's last commit, then my full test
- 05:12 Bramble sixth shift done (855b932, b726e04, 04d3cee, 8ea08e7). My own check on a clean copy of 8ea08e7: 54 of 54 tests; truth bot 6951 landings, 0 quiet lies; exact 98.9, 98.9, 97.6 percent. Careful bot home on both shapes (34 steps, 15 and 12 awake), no errors, pictures looked at. Stomper caught after 2 steps
- 05:25 ROUND 4, final check on 8ea08e7: panels A (phone) and D (laptop), the same people as rounds 1 and 2. Only faults get fixed after this
- Nits seen: long whispers touch the screen edge on phones and cover the sock; Mum's sleeve has a hard square edge
- 05:40 final check panel D (laptop): 6 8 8 7 7 = 7.2, the same average as rounds 1 and 2. Faults to Bramble: clock tower vanishes and breaks its promise, hidden thing at the front door, "slide" not taught, free prints on later nights, praise with an alarm, sneeze without a price. Fig (whispers, Mum's sleeve) and Pip (10adce4) done
- 05:48 final check panel A (phone): 9 8 7 7 8 = 7.8 (6.6 and 7.2 before). Round 4, ten of the first people: 7.5. The same ten gave 6.9 in round 1 and 7.2 in round 2. Faults out to Bramble (door step, overshoot, wait, boxes, pause confirm), Fig (black screen, stale photo, bubbles, small lines), Tuck (shoe, lantern). All due 07:00
- 05:42 neither final check panel saw earlier scores or quotes (their transcripts checked). Front door step goes first, committed alone, proved by finishing nights 1 to 3 with touch and mouse. Times in this file are by hand; git has the exact ones
- 06:10 Kit ready: node tools/film/trailer.mjs --full --built --hold 110 after publishing; stills the same way. Fig (54ae9cd, 8004228) and Tuck (8c9df6c, 8553903, b2ed8c1) faults done
- 06:12 door proof rerun by me on the built 99abd9c, real touch and mouse, nights 1 to 3, both shapes: all six reach home, print steers and stays white
- 06:27 FROZEN AND PUBLISHED: release from 22dc73e (game c12f8a9). Clean copy: 60 of 60 tests, 6657 landings with 0 quiet lies, careful bot home on both shapes, nights 2 and 3 played. Live address: played on both shapes, 60 and 58.7 fps, the door proof 6 of 6 at the public address, live view 60 fps. Frame rate reading next at 06:35
- 06:36 frame rate at the public address, load 9 falling to 5, first four towns, real clock: laptop 2x 60.0, 1920x1080 60.0, phone 3x 60.0, worst gap 16.8 ms; phone with processor slowed 4 times 60.0, worst 33.4 ms (node dev/speed.mjs)
- 06:39 coordinator played the public build: nights 1 and 3 home, no errors; repo and history clean. Magenta wall pictures and a missing icon on the live view page: Wren, then the final clip
- 07:05 live view page refreshed (no magenta, icon). Final clip in deliverables/tiptoe-live-view.mp4, silent, 28.4 s, master on the drive. Trailer rendered; Kit recutting: last frame lost its title, Shhh too short. Film scripts had used ports 5241 and 5242, outside our range; being moved
- 07:06 Kit's recut and 16 stills done from the built game. Moss closing a gap in the cottage roof; then republish, refilm the home shot and stills 10 and 16
- 07:35 FINAL BUILD PUBLIC da4ab6d (from e55f03b), checked at the public address. Live view clip final
- 07:41 Kit's recut on the final game and six retaken stills in; last frame by frame check running. Drafts copied to the drive
- 07:45 DONE. Trailer final after a second check of every frame. All five deliverables in deliverables/
