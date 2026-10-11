// Re-encode oversized PNG/JPG assets in public/ to WebP at sane display sizes.
// Originals are left on disk; delete them once the output has been reviewed.
import sharp from "sharp";
import { readdir, stat } from "node:fs/promises";
import path from "node:path";

const PLAN = [
  { dir: "public/projects", width: 1600, quality: 80 },
  { dir: "public/medium", width: 1600, quality: 80 },
  { dir: "public/awards", width: 2000, quality: 82 },
  { dir: "public/certs", width: 2000, quality: 82 },
  { dir: "public/characters", width: 1200, quality: 85 },
  { dir: "public/decorations", width: 1400, quality: 85 },
  { dir: "public/dividers", width: 1600, quality: 85 },
];

const SOURCE_EXT = new Set([".png", ".jpg", ".jpeg"]);
const mb = (bytes) => (bytes / 1048576).toFixed(2);

let totalBefore = 0;
let totalAfter = 0;

for (const { dir, width, quality } of PLAN) {
  let entries;
  try {
    entries = await readdir(dir);
  } catch {
    console.log(`skip ${dir} (not found)`);
    continue;
  }

  for (const name of entries) {
    const ext = path.extname(name).toLowerCase();
    if (!SOURCE_EXT.has(ext)) continue;

    const from = path.join(dir, name);
    const to = path.join(dir, `${path.basename(name, ext)}.webp`);
    const before = (await stat(from)).size;

    await sharp(from)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toFile(to);

    const after = (await stat(to)).size;
    totalBefore += before;
    totalAfter += after;
    console.log(`${from}  ${mb(before)} MB -> ${mb(after)} MB`);
  }
}

console.log(`\ntotal: ${mb(totalBefore)} MB -> ${mb(totalAfter)} MB`);
