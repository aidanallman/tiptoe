# Judge rig proof

Measured by `tools/judge/prove.mjs` on 2026-12-29 06:07 UTC. Bots send only the arcade's input commands (real CDP touch, mouse and keyboard events). Build played: the frozen copy of commit c80864d (`node tools/judge/freeze.mjs` refreshes it). Machine load at write time: 64.

| bot | device | trusted events seen by page | steps | ground covered | final phase | times caught | people woken | reached home |
|---|---|---|---|---|---|---|---|---|
| careful | phone | 2557 | 34 | 1156 | home | 0 | 49 | yes |
| stomper | phone | 147 | 4 | 118.4 | play | 1 | 30 | no |
| sleeper | phone | 0 | 0 | 0 | title | 0 | 0 | no |
| ghost | phone | 178 | 0 | 0 | title | 0 | 0 | no |
| button-masher | phone | 446 | 7 | 267.7 | play | 0 | 0 | no |
| careful | desktop | 1998 | 34 | 1156.8 | home | 0 | 50 | yes |
| stomper | desktop | 142 | 4 | 135.1 | play | 1 | 30 | no |
| sleeper | desktop | 0 | 0 | 0 | title | 0 | 0 | no |
| ghost | desktop | 201 | 0 | 0 | title | 0 | 0 | no |
| button-masher | desktop | 352 | 17 | 592.8 | play | 0 | 11 | no |
| keys | desktop | 16 | 3 | 90 | play | 0 | 5 | no |

Ground covered is how far the leading foot got past its starting point, in world units.

## Stepped clock against real clock (desktop, 5 careful steps each)

| clock | landings | mean fall, release to touchdown (game s) | mean loudness 0 to 1 | mean touchdown speed |
|---|---|---|---|---|
| stepped | 5 | 1.287 | 0.287 | 44.3 |
| real | 5 | 1.293 | 0.289 | 44.4 |

## Verdicts

- **TRUE**: Inputs reach the game. phone careful 2557 events, 34 steps; phone stomper 147 events, 4 steps; desktop careful 1998 events, 34 steps; desktop stomper 142 events, 4 steps; desktop keys 16 events, 3 steps.
- **TRUE**: The state changes. phone careful moved 1156; desktop careful moved 1156.8; phone button-masher moved 267.7; desktop button-masher moved 592.8; desktop keys moved 90.
- **TRUE**: A run can succeed. phone careful home in 34 steps; desktop careful home in 34 steps.
- **TRUE**: A run can fail. phone stomper caught 1; desktop stomper caught 1.
- **TRUE**: No input means no progress. phone sleeper 0 events, 0 steps, title; desktop sleeper 0 events, 0 steps, title.
- **TRUE**: Blocked input means no progress. phone ghost 178 events sent, 0 steps, title; desktop ghost 201 events sent, 0 steps, title.
- **TRUE**: The stepped clock behaves like the real clock. fall 1.287 s against 1.293 s, loudness 0.287 against 0.289.
