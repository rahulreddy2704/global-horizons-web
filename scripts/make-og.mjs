// Generates public/og.jpg (1200×630) from the hero photo with the concept title. Run: node scripts/make-og.mjs
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#10252e" stop-opacity="0.94"/>
      <stop offset="0.6" stop-color="#193541" stop-opacity="0.7"/>
      <stop offset="1" stop-color="#193541" stop-opacity="0.35"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <text x="80" y="230" font-family="Georgia, serif" font-size="28" letter-spacing="5" fill="#d9b77e">OVERSEAS CONSULTANCY</text>
  <text x="80" y="340" font-family="Georgia, serif" font-size="110" fill="#fbfaf7">Global Horizons</text>
  <text x="80" y="415" font-family="Georgia, serif" font-style="italic" font-size="50" fill="#d9b77e">Your next chapter starts beyond borders.</text>
  <text x="80" y="550" font-family="Arial, sans-serif" font-size="26" fill="#fbfaf7" fill-opacity="0.85">Concept website · illustrative · study, work, visit, business</text>
</svg>`;

await sharp(path.join(root, 'src/assets/images/hero-horizon.jpg'))
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .composite([{ input: Buffer.from(overlay), top: 0, left: 0 }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(path.join(root, 'public/og.jpg'));

console.log('wrote public/og.jpg');
