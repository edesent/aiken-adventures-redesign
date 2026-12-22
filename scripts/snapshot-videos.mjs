/**
 * Saves the current YouTube feeds to content/videos.json. The site reads the
 * live feeds; this file is only the fallback served when YouTube can't be
 * reached. Run `npm run videos:snapshot` now and then to keep it reasonably fresh.
 */
import fs from "node:fs";

const site = JSON.parse(fs.readFileSync("content/site.json", "utf8"));
const FEED = "https://www.youtube.com/feeds/videos.xml";
const ENT = { amp: "&", apos: "'", gt: ">", lt: "<", quot: '"' };
const decode = (v) =>
  v
    .replace(/&#(\d+);/g, (_, c) => String.fromCodePoint(Number(c)))
    .replace(/&([a-z]+);/gi, (m, n) => ENT[n] ?? m)
    .trim();
const tag = (e, n) => decode(e.match(new RegExp(`<${n}[^>]*>([\\s\\S]*?)</${n}>`))?.[1] ?? "");

async function read(query) {
  const response = await fetch(`${FEED}?${query}`);
  if (!response.ok) throw new Error(`${query}: HTTP ${response.status}`);
  const xml = await response.text();
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
    id: tag(e, "yt:videoId"),
    title: tag(e, "title"),
    published: tag(e, "published"),
    views: Number(e.match(/views="(\d+)"/)?.[1] ?? 0),
    isShort: /href="[^"]*\/shorts\//.test(e),
    description: tag(e, "media:description").split(/\n/)[0].slice(0, 220),
  }));
}

const out = { latest: await read(`channel_id=${site.channel.id}`), shows: {} };
for (const show of site.channel.shows) {
  out.shows[show.slug] = await read(`playlist_id=${show.playlistId}`);
  console.log(show.title, out.shows[show.slug].length);
}
fs.writeFileSync("content/videos.json", `${JSON.stringify(out, null, 2)}\n`);
console.log("latest", out.latest.length);
