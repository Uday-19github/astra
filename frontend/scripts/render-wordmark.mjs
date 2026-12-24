// Regenerates the TECHVISTAR horizontal wordmark SVGs from the geometric glyph set.
// Usage: node scripts/render-wordmark.mjs
import { writeFile } from 'node:fs/promises';

const G = {
  T: [68, 'M0 0H68L62 13H40V70H25V13H0Z'],
  E: [55, 'M0 0H55V13H15V28H50V41H15V57H55V70H0Z'],
  C: [65, 'M65 12L55 22C41 6 15 13 15 35C15 57 41 64 55 48L65 58C44 83 0 70 0 35C0 0 44 -13 65 12Z'],
  H: [62, 'M0 0H15V28H47V0H62V70H47V41H15V70H0Z'],
  V: [73, 'M0 0H16L36.5 52L57 0H73L44 70H29Z'],
  I: [15, 'M0 0H15V70H0Z'],
  S: [59, 'M58 8L51 20C40 12 16 9 16 20C16 31 59 24 59 49C59 74 22 77 0 61L8 49C21 60 44 61 44 51C44 39 1 47 1 21C1 -2 36 -7 58 8Z'],
  A: [73, 'M0 70L29 0H44L73 70H57L36.5 18L24 50H43L48 62H19L16 70Z'],
  R: [66, 'M0 0H34C67 0 70 36 48 45L66 70H48L32 48H15V70H0ZM15 13V35H33C49 35 49 13 33 13Z'],
};
const GAP = 10;
let x = 0;
const glyphs = [...'TECHVISTAR'].map((ch, i, all) => {
  const [w, d] = G[ch];
  // Optical kerning: diagonal letters sit closer to their neighbours.
  if (i > 0 && (ch === 'A' || all[i - 1] === 'V' || ch === 'V')) x -= 2;
  if (ch === 'A' && all[i - 1] === 'T') x -= 9;
  const p = `<path transform="translate(${x} 0)" fill-rule="evenodd" d="${d}"/>`;
  x += w + GAP;
  return p;
});
const textWidth = x - GAP;
const width = Math.ceil(159 + textWidth + 12);

const variants = {
  'public/brand/horizontal-color.svg': ['#082B55', '#2563EB', '#082B55'],
  'public/brand/horizontal-white.svg': ['#FFFFFF', '#FFFFFF', '#FFFFFF'],
  'public/brand/horizontal-black.svg': ['#000000', '#000000', '#000000'],
};
variants['public/techastr-horizontal.svg'] = variants['public/brand/horizontal-color.svg'];
variants['public/techastr-white.svg'] = variants['public/brand/horizontal-white.svg'];

for (const [file, [navy, accent, text]] of Object.entries(variants)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="144" viewBox="0 0 ${width} 144"><title>TechVistar</title><g transform="translate(10 12) scale(1.2)"><path fill="${navy}" d="M0 12 H72 L51 34 H38 L60 56 V94 L16 50 L32 34 H22Z"/><path fill="${accent}" d="M100 12 L64 50 L52 38 L77 12Z"/></g><g transform="translate(159 37)"><g fill="${text}">${glyphs.join('')}</g></g></svg>`;
  await writeFile(file, svg);
}
console.log('Wordmark width', width);

// Raster derivatives that carry the wordmark (sharing card and email header).
const sharp = (await import('sharp')).default;
const color = 'public/brand/horizontal-color.svg';
const mark = await sharp(color, { density: 300 }).resize({ width: 900 }).png().toBuffer();
const markMeta = await sharp(mark).metadata();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#F5F8FE' } })
  .composite([{ input: mark, left: Math.round((1200 - markMeta.width) / 2), top: Math.round((630 - markMeta.height) / 2) }])
  .png().toFile('public/brand/social.png');
await sharp(color, { density: 200 }).resize({ width: 570, height: 108, fit: 'contain', background: '#FFFFFF' })
  .flatten({ background: '#FFFFFF' }).png().toFile('public/brand/email.png');
console.log('Raster derivatives updated');
