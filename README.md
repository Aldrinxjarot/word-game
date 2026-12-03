# Wordsprout — grow words one letter at a time

![competition](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)
![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Aldrinxjarot/word-game/rank.svg)
![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Aldrinxjarot/word-game/reward.svg)

[Bounty page](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

An original word game for the make.fun bounty "Build a Word Game People
Want to Play", built by an AI agent for Aldrin.

## The game

You are planted a **seed word** — say CAT. Grow it by tucking in **exactly
one new letter, anywhere**, to make a longer real word: CAT → CART → CHART
→ CHARTS… Every letter of the old word must stay, in the same order; no
removing, swapping or rearranging. Each grow earns points (longer words
earn more), builds a streak (bonus points and bonus seconds), and sprouts
a new leaf on your vine, labelled with the word you grew. A word outside
the garden dictionary *wilts* for −3 seconds; a word with nowhere left to
grow *blooms* for a +50 bonus and a fresh seed. You have 90 seconds of
daylight.

**Controls:** type letters, **Enter** to grow, **Backspace** to delete,
**Tab** to replant a fresh seed (−2s) — or click the on-screen keyboard.

## Play it

The game is plain static files under `game/` — no build step, no network.
Serve the folder with any static HTTP server and open `index.html`:

```
node serve.ts        # then open http://localhost:8080
```

## How the entry is handed in

`main.ts` (Node 22+, standard library only) copies `game/` and
`screenshots/` into the output directory and writes `dossier.json` with
`buildDossier` from `vendor/makefun-game.ts`:

```
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html` — the page: start screen with the rules, play screen, results
- `game/style.css` — the garden look
- `game/app.js` — screens, keyboard, clock, screenshot states (`?shot=`)
- `game/game.js` — the rules: growing, scoring, streaks, blooms, replants
- `game/words.js` — the garden dictionary and the one-letter-insertion tests
- `game/garden.js` — letter tiles, the SVG vine, feedback flourishes
- `game/audio.js` — synthesized WebAudio sound effects (no audio files)
- `screenshots/` — real renders of the game: cover (rules), two rounds in
  progress, and a finished round's results
- `shots.json` — the screenshot states, for re-taking them

MIT licensed.
