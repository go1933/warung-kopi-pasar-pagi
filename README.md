# Warung Kopi Pasar Pagi

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/go1933/warung-kopi-pasar-pagi/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/go1933/warung-kopi-pasar-pagi/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A spot-the-difference game in an Indonesian morning-market coffee stall.
Two near-identical pictures sit side by side; somewhere between them the
cat left the counter, the menu board changed its word, and the bananas
thinned out. Ring all nine differences in each of the five scenes before
the coffee goes cold.

![Warung Kopi Pasar Pagi cover](screenshots/1-cover.jpg)

## How to play

- **Click** a difference in either picture. Found differences get a
  numbered gold ring on both pictures, and the big red counter up top
  counts down what's left. Clicking an already-ringed difference is
  always free.
- **Keyboard:** arrow keys move the reticle, **Tab** switches picture,
  **Enter** marks, **H** spends a hint, **R** restarts the scene,
  **P** pauses, **M** mutes.
- A miss costs 25 points and 5 seconds. A hint costs 50 and pulses a
  teal ring where the pictures disagree. Consecutive finds build a combo
  bonus, and leftover time converts to points when a scene is cleared.

## The five scenes

1. **Meja Depan** — the front counter, teapot, jars, and the cat.
2. **Gerobak Kopi** — the coffee cart under its big umbrella.
3. **Dalam Warung** — ceiling fan, wall clock, and the old radio.
4. **Etalase Gorengan** — fried snacks behind glass, sambal below.
5. **Teras Senja** — dusk terrace, bicycle, cat on the rail.

Nine macro differences per scene, 2:30 on the clock each. Clear all five
for a grade from C to S.

## Running it

Static files, no build step, no network. Serve `game/` with any static
server, or use the bundled one (Node 22):

```sh
node serve.ts          # http://localhost:8080
```

Everything is drawn in code as SVG on a 1280×800 canvas — the stall, the
cart, the cat — and every sound is a WebAudio oscillator chime. There are
no image, font, or audio files to load.

## Layout

- `game/` — the playable game (`index.html`, `styles.css`, `src/*.js`)
  - `src/scenes.js` — the five scene painters and the difference registry
    (center + bounding box per difference) every marker reads
  - `src/main.js` — engine, HUD, markers, input, synthesized sound
- `screenshots/` — real renders of the game's own code
- `main.ts` / `vendor/makefun-game.ts` — the make.fun entry harness and
  dossier builder

Entered on [make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards

## License

MIT — see [LICENSE](LICENSE).
