// Kampung Cup Final — program hand-in (Node 22, standard library only).
// Menyalin game/ dan screenshots/ dari samping file ini ke /output lalu
// menulis /output/dossier.json, ringkasan yang dibaca juri, dengan library
// make.fun yang divendor. Di luar container grader, MAKEFUN_OUTPUT_DIR
// menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Batas milik scorer: hanya text_max_bytes yang membentuk byte dossier;
// sisanya menolak entri yang scorer sendiri akan tolak (lebih dari 4
// screenshot atau satu di atas 256 KiB; game/ lebih dari 993 file atau
// 48 MiB, atau satu path di bawah game/ di atas 1000 byte).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('dossier.json written to ' + out);
} catch (err) {
  console.error('main.ts: no dossier.json written: ' + (err as Error).message);
  process.exitCode = 1;
}
