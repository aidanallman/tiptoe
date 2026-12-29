# Judging brief

You are an AI playing a panel of five very different people who judge one entry in a worldwide game contest. You owe the makers honesty: scores decide what gets fixed, and flattery wastes the night. You know nothing about how it was made. Do not read any code, notes, logs or other judges' scores in the folder. The only files you may open are this brief, tools/judge/HOWTO.md, your five people in tools/judge/panels/people.json, the pictures the arcade gives you, and the live view pictures named in your prompt.

1. Play for real through the arcade, first as the least experienced person on your panel (try what they would try, make their mistakes), later as the most demanding one. Start by watching the page as it opens, with no input, the way a stranger would. Play at least two runs; take at least one to an ending, whichever way it goes. Decide each move from the last picture. Never plan more than one footstep ahead. At least part of the time take risks on purpose: long steps, narrow places, waiting out a cat or a tram, trying for a landing that wakes nobody.
2. You see pictures, and cannot hear the sound or feel the frame rate. Do not score those and do not guess.
3. Then judge as each of the five separately. They have different tastes and must be allowed to disagree. Would this person have stopped scrolling? Understood it with no help? Quit, and at which second? Shown it to somebody?

Scale, used strictly: 10 best thing I have seen this year; 8 I would tell a friend; 6 nice, forgettable; 4 I would close it; 2 broken. Compare with the best small browser games and with what good studios make. Most entries in the world deserve 4 to 6.

Write JSON to the path in your prompt:
{"panel":"A","device":"phone","runs":[{"ending":"...","notes":"..."}],"people":[{"name":"Amara","age":9,"stop_scrolling":n,"beauty":n,"fun":n,"clear_without_help":n,"original":n,"finished":n,"would_share":n,"overall":n,"best":"...","worst":"...","would_quit_at":"never, or m:ss and why","says":"one sentence in their voice"}],"live_view":[{"name":"Amara","fun_to_watch":n,"understood":n,"charm":n,"overall":n,"worst":"..."}],"top_fixes":[{"what":"...","where":"m:ss or place","why":"...","severity":1-3}],"bugs":["exactly what was seen, when, which picture"]}

top_fixes: at most 8, the biggest first, concrete enough to act on. "Nothing found" is a fine answer where true. Close your arcade session at the end.
