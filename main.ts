// main.ts — Wordsprout's hand-in program.
//
// The game itself is the static site in game/ (open game/index.html in a
// browser and play; no build step, no network). This program delivers it:
// it copies game/ and screenshots/ into the output directory and writes
// dossier.json there with buildDossier from the vendored house library, so
// the dossier is byte for byte the one the gate rebuilds and compares.
//
// Run it the way the grader does (Node 22+):
//   MAKEFUN_OUTPUT_DIR=<dir> node main.ts
// Outside the grader, MAKEFUN_OUTPUT_DIR names the output directory;
// inside, /output is used. The output directory itself is never deleted —
// only the game/, screenshots/ and dossier.json this program manages
// inside it are refreshed, and each refresh clears a folder's contents
// rather than removing the folder (its parent may be read-only).

import {
  cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's caps for this bounty, as the kit's gate.json states them.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Replace a folder's contents without removing the folder itself.
function refreshFolder(from: string, to: string): void {
  mkdirSync(to, { recursive: true });
  for (const entry of readdirSync(to, { withFileTypes: true })) {
    rmSync(join(to, entry.name), { recursive: true, force: true });
  }
  cpSync(from, to, { recursive: true });
}

mkdirSync(out, { recursive: true });
refreshFolder(join(here, 'game'), join(out, 'game'));
if (existsSync(join(here, 'screenshots'))) {
  refreshFolder(join(here, 'screenshots'), join(out, 'screenshots'));
}

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`main.ts: handed in game/ and screenshots/; dossier.json is ${Buffer.byteLength(dossier)} bytes.`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: the dossier house refuses this entry: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
