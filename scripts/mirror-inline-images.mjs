// Mirrors images embedded in imported WordPress article HTML so the redesign
// remains self-contained after aikenadventures.com stops pointing at WordPress.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const sharp = require("sharp");
const root = new URL("../", import.meta.url);
const outDir = new URL("public/images/content/", root);
const files = ["posts.json", "pages.json"];
const sourcePrefix = "https://aikenadventures.com/wp-content/uploads/";

await mkdir(outDir, { recursive: true });

const documents = new Map();
const imageUrls = new Set();

for (const file of files) {
  const fileUrl = new URL(`content/${file}`, root);
  const entries = JSON.parse(await readFile(fileUrl, "utf8"));
  documents.set(fileUrl, entries);

  for (const entry of entries) {
    for (const match of entry.contentHtml.matchAll(/<img[^>]+src="([^"]+)"/gi)) {
      if (match[1].startsWith(sourcePrefix)) imageUrls.add(match[1]);
    }

    for (const match of entry.contentHtml.matchAll(/href="([^"]+)"/gi)) {
      if (match[1].startsWith(sourcePrefix)) imageUrls.add(match[1]);
    }
  }
}

const urls = [...imageUrls];
const replacements = new Map();
let nextIndex = 0;
let totalBytes = 0;

function targetFor(source) {
  const parsed = new URL(source);
  const originalName = path.basename(parsed.pathname).replace(/-\d+x\d+(?=\.[^.]+$)/, "");
  const stem = originalName.replace(/\.[^.]+$/, "").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").slice(0, 72);
  const hash = createHash("sha1").update(source).digest("hex").slice(0, 10);
  return `${stem || "image"}-${hash}.webp`;
}

async function mirror(source) {
  const original = source.replace(/-\d+x\d+(?=\.[^.]+(?:\?.*)?$)/i, "");
  const candidates = original === source ? [source] : [source, original];
  let response;

  for (const candidate of candidates) {
    const attempt = await fetch(candidate);
    if (attempt.ok) {
      response = attempt;
      break;
    }
  }

  if (!response) {
    console.warn(`Skipping missing image: ${source}`);
    replacements.set(source, "");
    return;
  }

  const input = Buffer.from(await response.arrayBuffer());
  const target = targetFor(source);
  const output = await sharp(input, { animated: false })
    .rotate()
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toBuffer();

  await writeFile(new URL(target, outDir), output);
  replacements.set(source, `/images/content/${target}`);
  totalBytes += output.length;
}

async function worker() {
  while (nextIndex < urls.length) {
    const source = urls[nextIndex++];
    await mirror(source);
  }
}

await Promise.all(Array.from({ length: 8 }, () => worker()));

for (const [fileUrl, entries] of documents) {
  for (const entry of entries) {
    entry.contentHtml = entry.contentHtml.replace(/<img\b[^>]*>/gi, (tag) => {
      const source = tag.match(/\bsrc="([^"]+)"/i)?.[1];
      const local = source ? replacements.get(source) : undefined;
      if (local === undefined) return tag;
      if (!local) return "";

      return tag
        .replace(/\ssrcset="[^"]*"/gi, "")
        .replace(/\ssizes="[^"]*"/gi, "")
        .replace(source, local);
    });

    for (const [source, local] of replacements) {
      if (local) entry.contentHtml = entry.contentHtml.replaceAll(`href="${source}"`, `href="${local}"`);
    }
  }

  await writeFile(fileUrl, `${JSON.stringify(entries, null, 2)}\n`);
}

console.log(`Mirrored ${replacements.size} inline images (${(totalBytes / 1024 / 1024).toFixed(1)}MB).`);
