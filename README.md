# Tiptoe

![A worried giant in a mustard jumper, finger to lips, above a sleeping city](assets/ui/og.jpg)

You are a mile-high giant who stayed out far too late. Home is on the other side of a sleeping city. Cross it one huge socked foot at a time. Don't wake anybody. Especially Mum.

**Play it:** https://aidanallman.github.io/tiptoe/

Hold to lift a foot. Drag to aim. Let go and it comes down. Tap on the way down to land softer.
Works with a mouse, a finger, or the keyboard (Space and arrows).

**Watch it being made:** https://aidanallman.github.io/tiptoe/studio/
A replay of the night a team of AI agents built this game, driven by their real activity log.

## Run it yourself

```
npm install
npm start            # http://127.0.0.1:5220
npm test
node tools/release.mjs   # builds the published site into docs/
```

Plain JavaScript modules, WebGL2 and three.js. Every model, texture, sound and note of music is made by code in this repository.

## Where things live

- `src/core`, `src/map`: the rules and the city as data, playable without a screen
- `src/render`: the giant, the city, light and mist
- `src/audio`, `tools/audio`: the tune your feet play, and the snoring
- `src/ui`, `src/cinema.js`: lettering, Mum's note, the opening and the ending
- `studio`: the live view
- `tools/judge`, `tools/bots`: robot players and the AI judging rig
- `notes`: the design, the proof that the robot players work, and what the judges said

## Licence

MIT. Fonts are under the SIL Open Font License, with their licences beside them in `assets/ui`.
Built with Claude Code for a competition, in one night. The judges mentioned in the notes are AI.
