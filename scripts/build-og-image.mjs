// Renders scripts/og-image.svg to public/og-image.png, the 1200×630 card shown when the site is shared.
// Run with: node scripts/build-og-image.mjs
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const svg = await readFile(new URL('./og-image.svg', import.meta.url));
await sharp(svg)
  .png()
  .toFile(fileURLToPath(new URL('../public/og-image.png', import.meta.url)));
console.log('Wrote public/og-image.png');
