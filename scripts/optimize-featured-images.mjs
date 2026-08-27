// Re-encodes everything in public/images/posts as WebP, capped at 1600px wide,
// and repoints content/posts.json + content/pages.json at the new filenames.
// WordPress serves multi-megabyte PNGs; this keeps the repo checkout sane.
import { readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("sharp");

const root = new URL("../", import.meta.url);
const dir = new URL("public/images/posts/", root);
const MAX_WIDTH = 1600;

const files = (await readdir(dir)).filter((name) => /\.(png|jpe?g)$/i.test(name));
const renames = new Map();
let before = 0;
let after = 0;

for (const name of files) {
  const source = new URL(name, dir);
  before += (await stat(source)).size;

  const target = name.replace(/\.(png|jpe?g)$/i, ".webp");
  const image = sharp(await readFile(source));
  const { width } = await image.metadata();

  await image
    .resize({ width: Math.min(width ?? MAX_WIDTH, MAX_WIDTH), withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(new URL(target, dir).pathname);

  await rm(source);
  after += (await stat(new URL(target, dir))).size;
  renames.set(`/images/posts/${name}`, `/images/posts/${target}`);
}

for (const file of ["posts.json", "pages.json"]) {
  const path = new URL(`content/${file}`, root);
  const entries = JSON.parse(await readFile(path, "utf8"));

  for (const entry of entries) {
    const next = renames.get(entry.image);

    if (next) {
      entry.image = next;
    }
  }

  await writeFile(path, `${JSON.stringify(entries, null, 2)}\n`);
}

const mb = (bytes) => `${(bytes / 1024 / 1024).toFixed(1)}MB`;
console.log(`Optimized ${files.length} images: ${mb(before)} -> ${mb(after)}`);
