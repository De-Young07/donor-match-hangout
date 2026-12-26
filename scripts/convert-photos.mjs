import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import convert from 'heic-convert';
import jsQR from 'jsqr';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'photos');

const REMOVED_PHOTOS = [
  'svcg-campus-unicorn.webp',
  'svcg-campus-commercialization.webp',
];

const PHOTO_MANIFEST = [
  // 3 Newly Added Moments (5 photos across Blood Access Symposium, Kwara AI Summit 2.0, and Haematology Dept UITH)
  {
    srcRel: 'Blood Access Symposium.jpeg',
    outName: 'blood-access-symposium-report.webp',
  },
  {
    srcRel: 'Kwara AI Summit 2.0.jpeg',
    outName: 'kwara-ai-summit-booth.webp',
  },
  {
    srcRel: 'Kwara AI Summit 2.0 Exhibition.jpeg',
    outName: 'kwara-ai-summit-exhibition.webp',
  },
  {
    srcRel: 'Haematology Dept. UITH.jpeg',
    outName: 'haematology-uith-team.webp',
  },
  {
    srcRel: 'Haematology Dept UITH.jpeg',
    outName: 'haematology-uith-clinical-demo.webp',
  },
  // Curated Existing Moments (with 2 S-VCG/Renewed Hope duplicates removed as requested)
  {
    srcRel: 'drive-download-20261225T150723Z-1-001/IMG_0356.HEIC',
    outName: 'svcg-cohort2-banner.webp',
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

/**
 * Replaces ONLY the QR code region on flier.jpeg with qr-code.jpeg, matching the white card's
 * exact warm off-white surface (#F9F3F3) and slight -2.35 deg angle while leaving 100% of the
 * rest of the flier untouched.
 */
async function buildUpdatedFlierWithNewQr(srcFlierPath, qrPath, outFlierPath) {
  const CARD_BG = { r: 249, g: 243, b: 243, alpha: 1 };

  // Check rightmost red text pixel in x: 960..1034, y: 745..925 to ensure zero overlap with "Scan the QR Code..."
  const flRaw = await sharp(srcFlierPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = flRaw.info.width;
  let maxRedTextX = 960;
  for (let y = 750; y <= 920; y++) {
    for (let x = 960; x <= 1032; x++) {
      const idx = (y * W + x) * 4;
      const r = flRaw.data[idx];
      const g = flRaw.data[idx + 1];
      if (r > 110 && r - g > 45) {
        if (x > maxRedTextX) maxRedTextX = x;
      }
    }
  }
  console.log('MAX_RED_TEXT_X:', maxRedTextX);

  // 1. Trim white border from qr-code.jpeg, tint white pixels to CARD_BG (#F9F3F3), resize to 148x148, pad 8px, and rotate -2.35 deg
  const trimmedQr = await sharp(qrPath)
    .trim({ threshold: 25 })
    .resize(146, 146, { kernel: sharp.kernel.nearest })
    .extend({
      top: 9,
      bottom: 9,
      left: 9,
      right: 9,
      background: { r: 255, g: 255, b: 255, alpha: 1 },
    })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Tint pure white to match the flier's warm off-white card (#F9F3F3) seamlessly
  const tintedData = Buffer.from(trimmedQr.data);
  for (let i = 0; i < tintedData.length; i += 4) {
    const lum = (tintedData[i] + tintedData[i + 1] + tintedData[i + 2]) / 3;
    if (lum > 200) {
      tintedData[i] = CARD_BG.r;
      tintedData[i + 1] = CARD_BG.g;
      tintedData[i + 2] = CARD_BG.b;
    } else if (lum < 70) {
      // Match deep charcoal ink tone on the flier (#141112)
      tintedData[i] = 18;
      tintedData[i + 1] = 14;
      tintedData[i + 2] = 15;
    }
  }

  const rotatedQrPatch = await sharp(tintedData, {
    raw: {
      width: trimmedQr.info.width,
      height: trimmedQr.info.height,
      channels: 4,
    },
  })
    .rotate(-2.35, { background: CARD_BG })
    .png()
    .toBuffer();

  const patchMeta = await sharp(rotatedQrPatch).metadata();
  const pw = patchMeta.width || 170;
  const ph = patchMeta.height || 170;

  // Old QR center on 1254x1254 flier is (1111, 837); clamp left >= maxRedTextX + 8
  const left = Math.max(maxRedTextX + 8, Math.round(1111 - pw / 2));
  const top = Math.round(837 - ph / 2);

  const compositedBuf = await sharp(srcFlierPath)
    .composite([{ input: rotatedQrPatch, left, top }])
    .jpeg({ quality: 94, mozjpeg: true })
    .toBuffer();

  await fs.writeFile(outFlierPath, compositedBuf);

  // Verify the composited QR scans cleanly on the updated flier!
  const verifyCrop = await sharp(compositedBuf)
    .extract({ left: 1000, top: 720, width: 230, height: 230 })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const decoded = jsQR(new Uint8ClampedArray(verifyCrop.data), verifyCrop.info.width, verifyCrop.info.height);
  console.log('VERIFIED_UPDATED_FLIER_QR:', decoded ? decoded.data : '<failed to decode>');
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

  // Clean up removed S-VCG photos
  for (const oldName of REMOVED_PHOTOS) {
    await fs.rm(path.join(OUT_DIR, oldName), { force: true });
  }

  const srcFlierPath = path.join(ROOT, 'flier.jpeg');
  const qrPath = path.join(ROOT, 'qr-code.jpeg');
  const publicFlierPath = path.join(ROOT, 'public', 'flier.jpeg');

  await buildUpdatedFlierWithNewQr(srcFlierPath, qrPath, publicFlierPath);
  await buildOgImage(publicFlierPath, path.join(ROOT, 'public', 'og-hangout.jpg'));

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
      // Convert new photo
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
