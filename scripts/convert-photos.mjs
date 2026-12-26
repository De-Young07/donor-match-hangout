import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import convert from 'heic-convert';
import jsQR from 'jsqr';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'photos');

const PHOTO_MANIFEST = [
  {
    srcRel: 'drive-download-20261225T150723Z-1-001/IMG_0356.HEIC',
    outName: 'svcg-cohort2-banner.webp',
  },
  {
    srcRel: 'drive-download-20261225T150723Z-1-001/IMG_0111.HEIC',
    outName: 'svcg-campus-unicorn.webp',
  },
  {
    srcRel: 'drive-download-20261225T150723Z-1-001/IMG_0124.HEIC',
    outName: 'svcg-ui-delegate-pass.webp',
  },
  {
    srcRel: 'drive-download-20261225T150723Z-1-001/IMG_0378.HEIC',
    outName: 'svcg-ministerial-keynote.webp',
  },
  {
    srcRel: 'drive-download-20261225T150723Z-1-001/IMG_0246.HEIC',
    outName: 'svcg-founders-networking.webp',
  },
  {
    srcRel: 'drive-download-20261225T150723Z-1-001/IMG_0132.HEIC',
    outName: 'svcg-campus-commercialization.webp',
  },
  {
    srcRel: 'drive-download-20261225T172822Z-1-001/Awareness Walk,UITH.jpg',
    outName: 'awareness-walk-uith.webp',
  },
  {
    srcRel: 'drive-download-20261225T172822Z-1-001/Awareness Walk,Ibadan.jpg',
    outName: 'awareness-walk-ibadan.webp',
  },
  {
    srcRel: 'drive-download-20261225T172822Z-1-001/Blood drive.jpg',
    outName: 'community-blood-drive.webp',
  },
  {
    srcRel: 'drive-download-20261225T172822Z-1-001/Drive Outreach.png',
    outName: 'drive-outreach-session.webp',
  },
  {
    srcRel: 'drive-download-20261225T172822Z-1-001/Copy of IMG-20260911-WA0121.jpg',
    outName: 'symposium-endorsement.webp',
  },
  {
    srcRel: 'drive-download-20261225T172747Z-1-001/Tech Bootcamp journey_.jpg',
    outName: 'tech-bootcamp-journey.webp',
  },
];

async function decodeQrFromFlier(flierPath) {
  try {
    const meta = await sharp(flierPath).metadata();
    const w = meta.width || 1254;
    const h = meta.height || 1254;
    // Try full image + bottom-right QR region where the QR sits on flier.jpeg
    const crops = [
      { left: Math.round(w * 0.6), top: Math.round(h * 0.5), width: Math.round(w * 0.4), height: Math.round(h * 0.4) },
      { left: 0, top: 0, width: w, height: h },
    ];
    for (const crop of crops) {
      const { data, info } = await sharp(flierPath)
        .extract(crop)
        .ensureAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });
      const code = jsQR(new Uint8ClampedArray(data), info.width, info.height);
      if (code && code.data) {
        console.log('DECODED_FLIER_QR:', code.data);
        return code.data;
      }
    }
    console.log('DECODED_FLIER_QR: <none detected>');
  } catch (err) {
    console.log('QR_DECODE_WARN:', err.message);
  }
  return null;
}

async function loadInputBuffer(absPath) {
  const raw = await fs.readFile(absPath);
  if (/\.heic$/i.test(absPath)) {
    const jpegBuf = await convert({
      buffer: raw,
      format: 'JPEG',
      quality: 0.92,
    });
    return Buffer.from(jpegBuf);
  }
  return raw;
}

async function buildOgImage(flierPath, outOgPath) {
  // Create a crisp 1200x630 <240KB OpenGraph banner featuring blurred ruby backdrop + sharp centered flier details
  const bg = await sharp(flierPath)
    .resize(1200, 630, { fit: 'cover', position: 'north' })
    .blur(22)
    .modulate({ brightness: 0.62, saturation: 1.15 })
    .toBuffer();

  const card = await sharp(flierPath)
    .resize(590, 590, { fit: 'contain' })
    .toBuffer();

  let quality = 82;
  let finalBuf = await sharp(bg)
    .composite([{ input: card, gravity: 'center' }])
    .jpeg({ quality, mozjpeg: true })
    .toBuffer();

  while (finalBuf.length > 235 * 1024 && quality > 55) {
    quality -= 6;
    finalBuf = await sharp(bg)
      .composite([{ input: card, gravity: 'center' }])
      .jpeg({ quality, mozjpeg: true })
      .toBuffer();
  }

  await fs.writeFile(outOgPath, finalBuf);
  console.log(`OG_IMAGE: public/og-hangout.jpg (${(finalBuf.length / 1024).toFixed(1)} KB)`);
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const flierPath = path.join(ROOT, 'flier.jpeg');
  await fs.copyFile(flierPath, path.join(ROOT, 'public', 'flier.jpeg'));

  await decodeQrFromFlier(flierPath);
  await buildOgImage(flierPath, path.join(ROOT, 'public', 'og-hangout.jpg'));

  for (const item of PHOTO_MANIFEST) {
    const absIn = path.join(ROOT, item.srcRel);
    const absOut = path.join(OUT_DIR, item.outName);

    try {
      const existing = await fs.stat(absOut);
      if (existing.size > 0 && existing.size <= 120 * 1024) {
        console.log(`SKIP_EXISTING: ${item.outName} (${(existing.size / 1024).toFixed(1)} KB)`);
        continue;
      }
    } catch {
      // File doesn't exist yet; proceed to convert
    }

    const inputBuf = await loadInputBuffer(absIn);

    let quality = 78;
    let width = 1080;
    let outBuf = await sharp(inputBuf, { failOn: 'none' })
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality })
      .toBuffer();

    while (outBuf.length > 118 * 1024 && quality > 42) {
      quality -= 7;
      if (quality < 62) width = 820;
      if (quality < 50) width = 720;
      outBuf = await sharp(inputBuf, { failOn: 'none' })
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality })
        .toBuffer();
    }

    await fs.writeFile(absOut, outBuf);
    console.log(`PHOTO: ${item.outName} (${(outBuf.length / 1024).toFixed(1)} KB, q=${quality})`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
