// Turns the AI-upscaled photos (Real-ESRGAN x4, in ../.tools/esrgan/out) into responsive WebP sizes:
// src/assets/images/<name>-w480.webp, -w960.webp and a large size up to 2000 px wide. Aspect ratio is kept.
// Run: node scripts/make-image-variants.mjs
import sharp from "sharp";
import { readdirSync } from "node:fs";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";

const SRC = fileURLToPath(new URL("../../.tools/esrgan/out/", import.meta.url));
const DEST = fileURLToPath(new URL("../src/assets/images/", import.meta.url));
const WIDTHS = [480, 960, 1440, 2000];

for (const file of readdirSync(SRC).filter((f) => f.endsWith(".png"))) {
  const name = basename(file, ".png");
  const input = sharp(join(SRC, file));
  const { width } = await input.metadata();
  const sizes = WIDTHS.filter((w) => w < width);
  sizes.push(Math.min(width, 2000));
  for (const w of [...new Set(sizes)]) {
    await sharp(join(SRC, file))
      .resize({ width: w })
      .sharpen({ sigma: 0.5 })
      .webp({ quality: 80, effort: 6 })
      .toFile(join(DEST, `${name}-w${w}.webp`));
  }
  console.log(name, [...new Set(sizes)].join(", "));
}
