import { mkdir, copyFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const srcDir = process.env.GRAPHICS_DIR ?? '/tmp/social-assets/grafiki';
const root = path.resolve('public');

const covers = [
  'basic-prompt-pack',
  'pro-prompt-pack',
  'mega-prompt-pack',
  'etsy-shopify-seller-prompt-pack',
  'ugc-creator-prompt-pack',
  'real-estate-agent-prompt-pack',
  'photo-to-video-prompt-pack',
  'niche-trio-bundle',
  'all-access-bundle',
];

async function writeWebp(from, to) {
  await mkdir(path.dirname(to), { recursive: true });
  await sharp(from).webp({ quality: 82 }).toFile(to);
}

async function copyPng(from, to) {
  await mkdir(path.dirname(to), { recursive: true });
  await copyFile(from, to);
}

const jobs = [
  ['hero-1920x1080.png', 'images/hero/hero-1920x1080.png'],
  ['hero-background-1920x1080.png', 'images/hero/hero-background-1920x1080.png'],
  ['og-default-1200x630.png', 'images/og/og-default-1200x630.png'],
  ['logo-wordmark-transparent.png', 'images/logo/logo-wordmark-transparent.png'],
  ['logo-wordmark-on-black.png', 'images/logo/logo-wordmark-on-black.png'],
  ['icon-512.png', 'icon-512.png'],
];

for (const slug of covers) {
  jobs.push([`${slug}-cover-1200x1200.png`, `images/covers/${slug}-1200x1200.png`]);
  jobs.push([`${slug}-og-1200x630.png`, `images/og/${slug}-1200x630.png`]);
}

for (const [fromRel, toRel] of jobs) {
  const from = path.join(srcDir, fromRel);
  const to = path.join(root, toRel);
  await copyPng(from, to);
  if (to.endsWith('.png') && !toRel.startsWith('icon-')) {
    await writeWebp(from, to.replace(/\.png$/, '.webp'));
  }
}

await sharp(path.join(srcDir, 'icon-512.png'))
  .resize(180, 180)
  .png()
  .toFile(path.join(root, 'apple-touch-icon.png'));

await sharp(path.join(srcDir, 'icon-512.png'))
  .resize(32, 32)
  .png()
  .toFile(path.join(root, 'favicon-32.png'));

console.log(`Wrote images to ${root}`);
