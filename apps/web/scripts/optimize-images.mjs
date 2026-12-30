import crypto from 'node:crypto';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(WEB_ROOT, '..', '..');
const SOURCE_DIR = path.join(REPO_ROOT, 'assets', 'source-media');
const MANIFEST_PATH = path.join(__dirname, 'photo-manifest.json');
const OUT_IMAGES = path.join(WEB_ROOT, 'public', 'images', 'alqaser');
const OUT_ICONS = path.join(WEB_ROOT, 'public', 'icons');
const APP_DIR = path.join(WEB_ROOT, 'src', 'app');
const REPORT_DIR = path.join(REPO_ROOT, 'reports');

async function exists(filePath) {
  try {
    await stat(filePath);
    return true;
  } catch {
    return false;
  }
}

async function ensureDirs() {
  await mkdir(OUT_IMAGES, { recursive: true });
  await mkdir(OUT_ICONS, { recursive: true });
  await mkdir(APP_DIR, { recursive: true });
  await mkdir(REPORT_DIR, { recursive: true });
}

async function fileMeta(filePath) {
  const s = await stat(filePath);
  const m = await sharp(filePath).metadata();
  return {
    file: path.relative(REPO_ROOT, filePath).replaceAll('\\', '/'),
    width: m.width,
    height: m.height,
    format: m.format,
    hasExif: Boolean(m.exif),
    bytes: s.size,
  };
}

async function buildLogoAssets(report) {
  const src = path.join(SOURCE_DIR, 'logo.jpg');
  const size = 640;
  const circleSvg = Buffer.from(`<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg"><circle cx="320" cy="320" r="314" fill="#ffffff"/></svg>`);
  const base = await sharp(src).rotate().resize(size, size, { fit: 'cover' }).ensureAlpha().composite([{ input: circleSvg, blend: 'dest-in' }]).png().toBuffer();
  await sharp(base).resize(512, 512).webp({ quality: 92, alphaQuality: 95, effort: 6 }).toFile(path.join(OUT_IMAGES, 'logo-512.webp'));
  await sharp(base).resize(256, 256).webp({ quality: 92, alphaQuality: 95, effort: 6 }).toFile(path.join(OUT_IMAGES, 'logo-256.webp'));
  await sharp(base).resize(192, 192).png({ compressionLevel: 9 }).toFile(path.join(OUT_ICONS, 'icon-192.png'));
  await sharp(base).resize(180, 180).png({ compressionLevel: 9 }).toFile(path.join(OUT_ICONS, 'apple-touch-icon.png'));
  await sharp(base).resize(96, 96).png({ compressionLevel: 9 }).toFile(path.join(APP_DIR, 'icon.png'));
  report.push({ source: await fileMeta(src), outputs: [await fileMeta(path.join(OUT_IMAGES, 'logo-512.webp')), await fileMeta(path.join(OUT_IMAGES, 'logo-256.webp'))] });
}

async function buildPhotoAssets(report) {
  const photos = [
    { id: 'focus', maxWidth: 1800, quality: 88 },
    { id: 'hall', maxWidth: 1600, quality: 87 },
    { id: 'workshop', maxWidth: 1500, quality: 87 },
    { id: 'team', maxWidth: 1800, quality: 88 },
    { id: 'pita', maxWidth: 1400, quality: 86 },
  ];
  for (const photo of photos) {
    const source = path.join(SOURCE_DIR, `${photo.id}.jpg`);
    const target = path.join(OUT_IMAGES, `${photo.id}.webp`);
    await sharp(source).rotate().resize({ width: photo.maxWidth, withoutEnlargement: true }).webp({ quality: photo.quality, effort: 6, smartSubsample: true }).toFile(target);
    const outputMeta = await fileMeta(target);
    if (outputMeta.hasExif) {
      throw new Error(`EXIF metadata leaked into derivative ${outputMeta.file}`);
    }
    report.push({ source: await fileMeta(source), output: outputMeta });
  }
}

async function buildManifestAssets(report) {
  if (!(await exists(MANIFEST_PATH))) {
    return;
  }
  const manifest = JSON.parse(await readFile(MANIFEST_PATH, 'utf8'));
  const entries = Array.isArray(manifest.photos) ? manifest.photos : [];
  for (const entry of entries) {
    const source = path.resolve(REPO_ROOT, entry.sourcePath);
    const target = path.join(OUT_IMAGES, `${entry.id}.webp`);
    if (!(await exists(source))) {
      // Allow CI/clean clones without gitignored private-assets/ to succeed when WebP derivative exists.
      if (await exists(target)) {
        report.push({
          id: entry.id,
          skippedSourceMissing: true,
          output: await fileMeta(target),
        });
        continue;
      }
      throw new Error(`Missing manifest source ${entry.sourcePath} and derivative ${target}`);
    }
    if (/\.hei[cf]$/i.test(source)) {
      throw new Error(
        `HEIC/HEIF source ${entry.sourcePath} is unsupported by sharp@0.35.6 (missing libde265). Export JPG/PNG first or wire a fallback converter.`,
      );
    }
    const rawBuffer = await readFile(source);
    const actualSha = crypto.createHash('sha256').update(rawBuffer).digest('hex');
    if (entry.sha256 && actualSha !== entry.sha256) {
      throw new Error(`SHA-256 mismatch for ${entry.id}: expected ${entry.sha256}, got ${actualSha}`);
    }
    await sharp(rawBuffer)
      .rotate()
      .resize({ width: entry.maxWidth ?? 1600, withoutEnlargement: true })
      .webp({ quality: entry.quality ?? 82, effort: 6, smartSubsample: true })
      .toFile(target);
    const outputMeta = await fileMeta(target);
    if (outputMeta.hasExif) {
      throw new Error(`EXIF metadata leaked into derivative ${outputMeta.file}`);
    }
    report.push({
      id: entry.id,
      sha256: actualSha,
      source: await fileMeta(source),
      output: outputMeta,
    });
  }
}

async function main() {
  await ensureDirs();
  const rebuildCore = process.argv.includes('--rebuild-core');
  const report = [];
  if (rebuildCore) {
    await buildLogoAssets(report);
    await buildPhotoAssets(report);
  }
  await buildManifestAssets(report);
  await writeFile(path.join(REPORT_DIR, 'image-optimization-report.json'), `${JSON.stringify(report, null, 2)}\n`, 'utf8');
  console.log(JSON.stringify({ processed: report.length, rebuildCore, report }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
