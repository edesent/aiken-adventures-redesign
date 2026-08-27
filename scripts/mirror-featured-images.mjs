// Downloads every remote featured image referenced by content/posts.json and
// content/pages.json into public/images/posts, then rewrites the JSON to point
// at the local copy. Body images inside contentHtml stay on the origin.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";

const root = new URL("../", import.meta.url);
const outDir = new URL("public/images/posts/", root);
await mkdir(outDir, { recursive: true });

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

function localName(url) {
  const file = decodeURIComponent(new URL(url).pathname.split("/").pop() ?? "");
  return file
    .replace(/-scaled(?=\.[a-z]+$)/i, "")
    .replace(/[^A-Za-z0-9._-]/g, "-")
    .replace(/-{2,}/g, "-")
    .toLowerCase();
}

async function mirror(url) {
  const name = localName(url);
  const dest = new URL(name, outDir);

  if (!existsSync(dest)) {
    const response = await fetch(url, { headers: { "user-agent": UA, referer: "https://aikenadventures.com/" } });

    if (!response.ok) {
      console.warn(`  skip ${response.status} ${url}`);
      return null;
    }

    await writeFile(dest, Buffer.from(await response.arrayBuffer()));
  }

  return `/images/posts/${name}`;
}

for (const file of ["posts.json", "pages.json"]) {
  const path = new URL(`content/${file}`, root);
  const entries = JSON.parse(await readFile(path, "utf8"));
  let moved = 0;

  for (const entry of entries) {
    if (!entry.image?.startsWith("http")) continue;

    const local = await mirror(entry.image);

    if (local) {
      entry.image = local;
      moved += 1;
    }
  }

  await writeFile(path, `${JSON.stringify(entries, null, 2)}\n`);
  console.log(`${file}: mirrored ${moved} featured images`);
}
