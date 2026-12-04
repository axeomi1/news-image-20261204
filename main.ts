// news-image-20261204 — "The World in One Day", Friday 4 December 2026.
//
// The picture beside this file (entry.png) is a newspaper front page summing
// up six stories first reported on 4 December 2026: Russia's third day of
// strikes on Kyiv, the UN warning of the strongest El Niño on record, the
// Nobel panel chief denied a second term, US senators grilling Nvidia's
// Jensen Huang, Edmundo González ending his exile, and the billionaire
// count passing 3,000. This program delivers that picture to the grader.
//
// Contract: Node 22, standard library only, no network, and the same bytes
// on every run — the copy is verified by hashing both runs' output.
// Local test:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE_PATH = join(HERE, 'entry.png');
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const OUT_PATH = join(OUT_DIR, 'entry.png');
const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

// What kind of image do the first bytes say this is? The gate accepts a
// whole PNG or JPEG under the name entry.png either way, so the program
// names what it actually ships instead of assuming from the extension.
function sniffKind(bytes: Buffer): string {
  const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (pngMagic.every((b, i) => bytes[i] === b)) return 'PNG';
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'JPEG';
  return 'unknown';
}

// Pixel size of a PNG from its IHDR chunk; null for anything else.
function pngSize(bytes: Buffer): { w: number; h: number } | null {
  if (sniffKind(bytes) !== 'PNG' || bytes.length < 24) return null;
  if (bytes.toString('latin1', 12, 16) !== 'IHDR') return null;
  return { w: bytes.readUInt32BE(16), h: bytes.readUInt32BE(20) };
}

// The six stories the front page sums up, in the order they appear; the
// run log names them so a reader can check the picture against the day.
const STORIES = [
  'Russia pounds Kyiv for a third day',
  'UN warns: strongest El Niño on record',
  'Nobel panel chief denied a second term',
  "Senators grill Nvidia's Huang over diverted chips",
  'Saudi intercepts Houthi missile over Riyadh',
  "González to end exile; billionaires pass 3,000",
];

const source = readFileSync(SOURCE_PATH);
if (source.length === 0) throw new Error('entry.png is empty');
if (source.length > MAX_BYTES) throw new Error(`entry.png is ${source.length} bytes, over the 1 MiB gate limit`);
const size = pngSize(source);
if (size && (size.w > MAX_SIDE || size.h > MAX_SIDE)) {
  throw new Error(`entry.png is ${size.w}x${size.h}, over the ${MAX_SIDE}x${MAX_SIDE} gate limit`);
}

// The grader runs the program twice and demands identical bytes both
// times: write the bytes out, hash what landed, and refuse to finish
// unless it matches the source hash. The write goes through
// writeFileSync on the bytes already in memory — never copyFileSync,
// whose mode-preserving copy of the read-only repository file would
// leave the output read-only and break any second write over it.
mkdirSync(OUT_DIR, { recursive: true });
const first = createHash('sha256').update(source).digest('hex');
writeFileSync(OUT_PATH, source);
chmodSync(OUT_PATH, 0o644); // the grader reads the output as another user
const second = createHash('sha256').update(readFileSync(OUT_PATH)).digest('hex');
if (first !== second) throw new Error('the written bytes differ from the source');

const dims = size ? `${size.w}x${size.h}` : 'dimensions unread';
console.error(`main.ts: wrote ${OUT_PATH} (${source.length} bytes, ${sniffKind(source)}, ${dims}, sha256 ${first.slice(0, 16)}…)`);
console.error(`main.ts: front page carries ${STORIES.length} stories: ${STORIES.join(' · ')}`);
