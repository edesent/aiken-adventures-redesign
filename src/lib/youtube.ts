import snapshot from "../../content/videos.json";
import { site } from "@/lib/content";

/**
 * The blog stopped in 2023 but the channel posts every week, so the site reads
 * YouTube's public Atom feeds (no API key) and re-checks them hourly. If a feed
 * is unreachable the committed snapshot in content/videos.json is served
 * instead, so a YouTube hiccup can never blank a section.
 */

export type Video = {
  id: string;
  title: string;
  published: string;
  views: number;
  isShort: boolean;
  description: string;
};

export type Show = {
  slug: string;
  title: string;
  blurb: string;
  playlistId: string;
  videos: Video[];
};

const FEED = "https://www.youtube.com/feeds/videos.xml";
const HOUR = 60 * 60;

const ENTITIES: Record<string, string> = { amp: "&", apos: "'", gt: ">", lt: "<", quot: '"' };

function decode(value: string) {
  return value
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&([a-z]+);/gi, (match, name) => ENTITIES[name] ?? match)
    .trim();
}

function tag(entry: string, name: string) {
  return decode(entry.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1] ?? "");
}

export function parseFeed(xml: string): Video[] {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
    .map(([, entry]) => ({
      id: tag(entry, "yt:videoId"),
      title: tag(entry, "title"),
      published: tag(entry, "published"),
      views: Number(entry.match(/views="(\d+)"/)?.[1] ?? 0),
      isShort: /href="[^"]*\/shorts\//.test(entry),
      /* First line only: the rest is hashtags, gear links and chapter lists. */
      description: tag(entry, "media:description").split(/\n/)[0].slice(0, 220),
    }))
    .filter((video) => video.id && video.title);
}

/** Refresh recent public playlist entries, using only this channel's own videos. */
export async function getOwnedPlaylistFeed(playlistId:string):Promise<Video[]> {
  try {
    const response=await fetch(`${FEED}?playlist_id=${encodeURIComponent(playlistId)}`,{next:{revalidate:HOUR},signal:AbortSignal.timeout(6500)});
    if(!response.ok)return [];
    const xml=await response.text();
    const entries=[...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)];
    const owned=entries.filter(([,entry])=>tag(entry,"yt:channelId")===site.channel.id||tag(tag(entry,"author"),"name").toLowerCase().replace(/\s+/g,"")==="aikenadventures");
    return parseFeed(owned.map(([entry])=>entry).join(""));
  }catch{return [];}
}

async function readFeed(query: string): Promise<Video[] | null> {
  try {
    const response = await fetch(`${FEED}?${query}`, { next: { revalidate: HOUR } });

    if (!response.ok) {
      return null;
    }

    const videos = parseFeed(await response.text());
    return videos.length ? videos : null;
  } catch {
    return null;
  }
}

type Snapshot = { latest: Video[]; shows: Record<string, Video[]> };
const saved = snapshot as Snapshot;

export async function getLatestVideos(): Promise<Video[]> {
  const live=(await readFeed(`channel_id=${site.channel.id}`))??[];
  const seen=new Set(live.map(video=>video.id));
  return [...live,...saved.latest.filter(video=>!seen.has(video.id))];
}

export function videoMeta(video:Pick<Video,"published"|"views">) {
  const age=video.published&&Number.isFinite(new Date(video.published).getTime())?timeAgo(video.published):"";
  return [age,video.views>0?formatViews(video.views):""].filter(Boolean).join(" · ")||undefined;
}

export async function getShows(): Promise<Show[]> {
  return Promise.all(
    site.channel.shows.map(async show=>{
      const prior=saved.shows[show.slug]??[];
      const recent=await getOwnedPlaylistFeed(show.playlistId);
      const updated=new Map(recent.map(video=>[video.id,video]));
      const priorIds=new Set(prior.map(video=>video.id));
      return {...show,videos:[...recent.filter(video=>!priorIds.has(video.id)),...prior.map(video=>updated.get(video.id)??video)]};
    }),
  );
}

/** Water parks remain a first-class verified playlist inside the Theme Parks hub. */
export async function getWaterParkVideos():Promise<Video[]> {
  const prior=saved.shows["florida-water-parks"]??[];
  const recent=await getOwnedPlaylistFeed("PLEQb1SPMFOqwDiNqd2VgWL2owZUYxT9Jl");
  const updated=new Map(recent.map(video=>[video.id,video]));
  const ids=new Set(prior.map(video=>video.id));
  return [...recent.filter(video=>!ids.has(video.id)),...prior.map(video=>updated.get(video.id)??video)];
}

export function thumbnail(id: string, size: "sd" | "max" = "sd") {
  return `https://i.ytimg.com/vi/${id}/${size === "max" ? "maxresdefault" : "sddefault"}.jpg`;
}

export function watchUrl(video: Pick<Video, "id" | "isShort">) {
  return video.isShort ? `https://www.youtube.com/shorts/${video.id}` : `https://www.youtube.com/watch?v=${video.id}`;
}

/** "2 days ago", "3 weeks ago" — recomputed whenever the page revalidates. */
export function timeAgo(iso: string, now = Date.now()) {
  const days = Math.max(0, Math.floor((now - new Date(iso).getTime()) / 86_400_000));

  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 28) return `${Math.floor(days / 7)} week${days < 14 ? "" : "s"} ago`;
  if (days < 365) return `${Math.max(1, Math.floor(days / 30))} month${days < 60 ? "" : "s"} ago`;
  return `${Math.floor(days / 365)} year${days < 730 ? "" : "s"} ago`;
}

export function formatViews(views: number) {
  if (views >= 1_000_000) return `${(views / 1_000_000).toFixed(1).replace(/\.0$/, "")}M views`;
  if (views >= 1_000) return `${(views / 1_000).toFixed(views >= 10_000 ? 0 : 1).replace(/\.0$/, "")}K views`;
  return `${views} views`;
}

// Public playlist feed includes only recent additions; merge it with the verified
// full playlist snapshot so older videos remain available even if YouTube is slow.
export async function getParkPlaylistEntries(playlistId: string) {
  const { parkPlaylistSnapshot } = await import("@/lib/park-playlists");
  const prior = parkPlaylistSnapshot[playlistId] ?? [];
  try {
    const response = await fetch(`${FEED}?playlist_id=${encodeURIComponent(playlistId)}`, {next:{revalidate:HOUR}});
    if (!response.ok) return prior;
    const xml = await response.text();
    const recent = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([,entry])=>({
      id: tag(entry,"yt:videoId"),
      title: tag(entry,"title"),
      creator: tag(tag(entry,"author"),"name"),
    })).filter(v=>v.id && v.title && v.creator);
    const oldIds = new Set(prior.map(v=>v.id));
    const newEntries = recent.filter(v=>!oldIds.has(v.id));
    const latestById = new Map(recent.map(v=>[v.id,v]));
    return [...newEntries, ...prior.map(v=>latestById.get(v.id) ?? v)];
  } catch {
    return prior;
  }
}
