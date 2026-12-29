# How to play through the arcade

Run every command from the repository root. `<me>` is your session name, given in your prompt (or pick `judge-<your panel letter>`).

```
node tools/judge/play.mjs <me> open phone          (laptop panels: open desktop)
```

Each reply is one line with picture paths. Open them and look. Time in the game only moves while a command of yours is running, so think as long as you like.

## Commands

| command | what happens |
|---|---|
| `film <me> 20 phone` | The page from the moment it loads, 2 pictures a second, hands off. Written as `play.mjs film <me> 20 phone` (or `desktop`). |
| `<me> open phone` / `open desktop` | Opens the page as a stranger sees it. `--fresh` starts over from a new page. |
| `<me> watch 5` | 5 seconds pass with no input. |
| `<me> tap` | A quick press and release. `tap x y` to tap a button or a spot. |
| `<me> press` | Finger or mouse button goes down and **stays down**. `press x y` for a particular spot. |
| `<me> drag x y` | Moves to x,y over 0.6 s (`drag x y 1.5` for slower). On a phone you must be pressing. |
| `<me> release` | Lets go. |
| `<me> hold 2` | Keeps pressing for 2 more seconds (presses first if you weren't). |
| `<me> key Space down` / `up` | Keyboard, desktop only. Also `ArrowUp ArrowDown ArrowLeft ArrowRight Escape`. |
| `<me> step x y 1` | All in one: press, drag to x,y, hold 1 s, release, wait for things to come to rest. |
| `<me> close` | Always do this when you finish. |

Add `--then 2` to any action to keep watching for 2 s afterwards (normally 0.4 s).

## The pictures

- **Latest** is one full-size picture of right now. Its pixels are the coordinates you type. Aim from this one.
- **Frames** is a strip or grid of pictures spread over the time your command took, read left to right, top to bottom. The number above each is seconds of game time since you opened. It is shrunk, so do not take coordinates from it.
- On desktop the arrow is your mouse pointer (yellow while the button is down). On a phone the white ring is your finger while it touches. Both are drawn by the arcade so you know where you are.
- A picture cannot give you sound or smoothness. Do not judge those.

## Mouse and finger are different

- **Desktop:** while the button is down, the foot goes toward the place your pointer is on the ground. Where you drag to is where you are aiming.
- **Phone:** the foot moves the way your finger moves. Where the finger is on the glass does not matter, only how far and which way it travels. `press` and `step` put your finger down at 195,625 unless you say otherwise, so `step 195 565 1` slides it 60 pixels up and `step 245 625 1` slides it 50 pixels right. A small slide goes a long way.

Watch the pictures to see what your input did. If something on screen asks you to do something, try it.

## If something goes wrong

- "all 4 seats are taken": other judges are playing. Wait a few minutes and try again.
- "is not open": a seat closes itself after 15 minutes without a command. `open` again; it starts from the beginning.
- "already pressing": `release` first.
