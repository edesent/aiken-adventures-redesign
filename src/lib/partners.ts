import data from "../../content/partners.json";
import { getPage } from "@/lib/content";

export type PartnerVideo = { id: string; title: string };

export type Partner = {
  name: string;
  place: string;
  videos: PartnerVideo[];
  quote?: string;
  quoteBy?: string;
  caseStudyUrl?: string;
};

export const partnerData = data as {
  mediaKitUrl: string;
  services: string[];
  mostWatched: PartnerVideo[];
  partners: Partner[];
};

const ENTITIES: Record<string, string> = { amp: "&", "#8217": "’", "#8216": "‘", "#8220": "“", "#8221": "”", nbsp: " ", "#038": "&" };

function text(html: string) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&(#?\w+);/g, (match, name) => ENTITIES[name] ?? match)
    .replace(/\s+/g, " ")
    .trim();
}

const source = getPage("work-with-us")?.contentHtml ?? "";

function between(start: string, end: string) {
  const from = source.indexOf(start);
  if (from < 0) return "";
  const to = source.indexOf(end, from + start.length);
  return source.slice(from, to < 0 ? undefined : to);
}

function images(html: string) {
  return [...html.matchAll(/<img[^>]*src="([^"]+)"[^>]*>/gi)].map((match) => {
    const tag = match[0];
    return {
      src: match[1],
      width: Number(tag.match(/width="(\d+)"/)?.[1] ?? 1024),
      height: Number(tag.match(/height="(\d+)"/)?.[1] ?? 768),
    };
  });
}

/** Their own portfolio galleries, straight from the page they built. */
export const photography = images(between(">Photography<", ">Talent<"));
export const talent = images(between(">Talent<", "Past Partnership Projects"));

/** What viewers wrote to them, word for word. */
export const viewerQuotes = [...between("What Viewers Are Saying", "\u0000").matchAll(/<blockquote[\s\S]*?<\/blockquote>/gi)]
  .map(([block]) => ({
    by: text(block.match(/<cite[^>]*>([\s\S]*?)<\/cite>/i)?.[1] ?? ""),
    quote: text(block.replace(/<cite[\s\S]*?<\/cite>/i, "")),
  }))
  .filter((entry) => entry.quote);
