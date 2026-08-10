// One-time/occasional asset generator. Run with: node scripts/generate-assets.mjs
// - Optimizes the headshot to WebP + PNG fallback (~576px, 2x display size)
// - Generates apple-touch-icon, a PNG favicon, and a 1200x630 OG image
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const srcHeadshot = resolve(root, 'src/assets/images/Edgar_Patino_Headshot.png');
const imgOut = resolve(root, 'src/assets/images');
const pub = resolve(root, 'public');

const accent = '#34d399';
const bg = '#090b10';

async function headshot() {
  await sharp(srcHeadshot)
    .resize(576, 576, { fit: 'cover', position: 'top' })
    .webp({ quality: 82 })
    .toFile(resolve(imgOut, 'headshot.webp'));
  await sharp(srcHeadshot)
    .resize(576, 576, { fit: 'cover', position: 'top' })
    .png({ quality: 82, compressionLevel: 9 })
    .toFile(resolve(imgOut, 'headshot.png'));
  console.log('✓ headshot.webp + headshot.png');
}

async function icons() {
  const iconSvg = Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
      <rect width="512" height="512" rx="112" fill="${bg}"/>
      <text x="50%" y="52%" text-anchor="middle" dominant-baseline="central"
        font-family="monospace" font-size="240" font-weight="700" fill="${accent}">EP</text>
    </svg>`);
  await sharp(iconSvg).resize(180, 180).png().toFile(resolve(pub, 'apple-touch-icon.png'));
  await sharp(iconSvg).resize(32, 32).png().toFile(resolve(pub, 'favicon-32.png'));
  console.log('✓ apple-touch-icon.png + favicon-32.png');
}

async function ogImage() {
  const headshotBuf = await sharp(srcHeadshot)
    .resize(300, 300, { fit: 'cover', position: 'top' })
    .composite([
      {
        input: Buffer.from(
          `<svg width="300" height="300"><rect width="300" height="300" rx="32" fill="white"/></svg>`
        ),
        blend: 'dest-in',
      },
    ])
    .png()
    .toBuffer();

  const og = Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <defs>
        <radialGradient id="glow" cx="80%" cy="10%" r="80%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="${bg}" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="name" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${accent}"/>
          <stop offset="100%" stop-color="#10b981"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="${bg}"/>
      <rect width="1200" height="630" fill="url(#glow)"/>
      <text x="90" y="270" font-family="Inter, sans-serif" font-size="40" fill="#96a0af" font-weight="600">Hi, I'm</text>
      <text x="90" y="360" font-family="Inter, sans-serif" font-size="92" fill="url(#name)" font-weight="800">Edgar Patino</text>
      <text x="90" y="430" font-family="Inter, sans-serif" font-size="42" fill="#e9edf3" font-weight="600">Software Engineer I</text>
      <text x="90" y="500" font-family="monospace" font-size="28" fill="#96a0af">Full-stack · React · Node · Cloud</text>
    </svg>`);

  await sharp(og)
    .composite([{ input: headshotBuf, top: 165, left: 810 }])
    .png()
    .toFile(resolve(pub, 'og-image.png'));
  console.log('✓ og-image.png');
}

await headshot();
await icons();
await ogImage();
console.log('Done.');
