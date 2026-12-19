import { mkdir, readdir } from 'node:fs/promises';
import { basename, extname, join, resolve } from 'node:path';
import sharp from 'sharp';

const SUPPORTED_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp']);

function toAsciiSlug(filename) {
  return filename
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

async function optimizeDirectory(inputDir, outputDir, maxWidth = 1920, quality = 82) {
  await mkdir(outputDir, { recursive: true });
  const entries = await readdir(inputDir, { withFileTypes: true });

  const results = [];

  for (const entry of entries) {
    if (!entry.isFile()) continue;

    const ext = extname(entry.name).toLowerCase();
    if (!SUPPORTED_EXTENSIONS.has(ext)) continue;

    const rawName = basename(entry.name, ext);
    const slug = toAsciiSlug(rawName);
    const inputPath = join(inputDir, entry.name);
    const outputPath = join(outputDir, `${slug}.webp`);

    await sharp(inputPath)
      .resize({ width: maxWidth, withoutEnlargement: true })
      .webp({ quality })
      .toFile(outputPath);

    results.push({ source: entry.name, output: `${slug}.webp` });
  }

  return results;
}

async function main() {
  const [, , rawInput, rawOutput, rawWidth] = process.argv;
  if (!rawInput || !rawOutput) {
    console.error('Usage: node scripts/optimize-images.mjs <input-dir> <output-dir> [max-width]');
    process.exit(1);
  }

  const inputDir = resolve(rawInput);
  const outputDir = resolve(rawOutput);
  const maxWidth = rawWidth ? Number(rawWidth) : 1920;

  if (!Number.isFinite(maxWidth) || maxWidth <= 0) {
    console.error('max-width must be a positive number.');
    process.exit(1);
  }

  const converted = await optimizeDirectory(inputDir, outputDir, maxWidth);
  for (const item of converted) {
    console.log(`Optimized ${item.source} -> ${item.output}`);
  }
  console.log(`Total optimized images: ${converted.length}`);
}

main().catch((error) => {
  console.error('Image optimization failed:', error);
  process.exit(1);
});
