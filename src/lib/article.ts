import { LEGACY_SLUGS, internalPaths } from "@/lib/content";

/**
 * The WordPress export renders YouTube embeds as a lazy-load placeholder whose
 * only visible content is the raw share URL, so an imported post prints
 * "https://youtu.be/..." where a video should be. These helpers pull those
 * figures out of the HTML so the article renderer can swap in a real player.
 */

export type ArticleBlock =
  | { kind: "html"; html: string }
  | { kind: "video"; videoId: string; title: string; caption: string };

const YOUTUBE_FIGURE = /<figure[^>]*wp-block-embed-youtube[^>]*>[\s\S]*?<\/figure>/gi;

/** Hidden oEmbed previews WordPress leaves behind — clipped to 1px, never seen. */
const HIDDEN_EMBED_IFRAME = /<iframe[^>]*class="[^"]*wp-embedded-content[^"]*"[^>]*>[\s\S]*?<\/iframe>/gi;

const HTML_ENTITIES: Record<string, string> = {
  amp: "&",
  apos: "'",
  gt: ">",
  lt: "<",
  nbsp: " ",
  quot: '"',
};

function decodeEntities(value: string) {
  return value
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/&([a-z]+);/gi, (match, name) => HTML_ENTITIES[name.toLowerCase()] ?? match);
}

function attribute(html: string, name: string) {
  const match = html.match(new RegExp(`${name}="([^"]*)"`, "i"));
  return match ? decodeEntities(match[1]).trim() : "";
}

export function youtubeId(url: string) {
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{6,})/);
  return match?.[1] ?? "";
}

/**
 * Points stale in-article links at their current slug, then unwraps any internal
 * link this build cannot serve — leaving the anchor text in place as plain
 * words. Several of these are already 404s on the live WordPress site.
 */
function repairInternalLinks(html: string) {
  return html.replace(/<a\s[^>]*href="(\/[^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (anchor, href: string, text: string) => {
    const [path, hash = ""] = href.split("#");
    const clean = path.replace(/\/+$/, "") || "/";
    const redirected = LEGACY_SLUGS[clean.slice(1)];

    if (redirected) {
      return anchor.replace(href, `/${redirected}${hash ? `#${hash}` : ""}`);
    }

    if (internalPaths.has(clean)) {
      return anchor;
    }

    return text;
  });
}

const EMAIL = /([A-Za-z0-9._%+-]+)@([A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;

/**
 * Replaces every address — plain text and `mailto:` links alike — with an empty
 * span carrying the halves in data attributes, so the served HTML holds nothing
 * a scraper's address regex can match. EmailReveal reassembles them on mount.
 */
function maskEmails(html: string) {
  return html
    .replace(
      /<a[^>]*href="mailto:[^"]*"[^>]*>[\s\S]*?<\/a>/gi,
      (anchor) => {
        const match = anchor.match(/mailto:([A-Za-z0-9._%+-]+)@([A-Za-z0-9.-]+\.[A-Za-z]{2,})/);
        return match ? `<span class="eml" data-u="${match[1]}" data-d="${match[2]}"></span>` : anchor;
      },
    )
    .replace(EMAIL, (_, user, domain) => `<span class="eml" data-u="${user}" data-d="${domain}"></span>`);
}

/**
 * Native lazy loading for the body images, which stay on the origin CDN and so
 * never pass through next/image.
 */
function lazyLoadImages(html: string) {
  return html.replace(/<img\s+(?![^>]*\bloading=)/gi, '<img loading="lazy" decoding="async" ');
}

const H2 = /<h2([^>]*)>([\s\S]*?)<\/h2>/gi;

function headingText(inner: string) {
  return decodeEntities(inner.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
}

function headingSlug(text: string, index: number) {
  const base = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);

  return `${base || "section"}-${index + 1}`;
}

/** Gives every H2 an anchor so the "In this guide" list can link to it. */
function anchorHeadings(html: string) {
  let index = 0;

  return html.replace(H2, (match, attributes: string, inner: string) => {
    const id = headingSlug(headingText(inner), index++);
    return /\bid=/.test(attributes) ? match : `<h2${attributes} id="${id}">${inner}</h2>`;
  });
}

export type TocEntry = { id: string; label: string };

/**
 * The section list for a post. "Introduction" opens nearly every article and
 * tells a reader nothing, so it is left out of the list (its anchor still exists).
 */
export function articleToc(contentHtml: string): TocEntry[] {
  return [...contentHtml.matchAll(H2)]
    .map((match, index) => {
      const label = headingText(match[2]);
      const existing = match[1].match(/\bid="([^"]+)"/)?.[1];
      return { id: existing ?? headingSlug(label, index), label };
    })
    .filter((entry) => entry.label && !/^(introduction|conclusion)$/i.test(entry.label));
}

/** YouTube ids embedded in a post, in reading order. */
export function articleVideoIds(contentHtml: string) {
  const ids = [...contentHtml.matchAll(/lazy-load-youtube[^>]*href="([^"]+)"/gi)].map((match) => youtubeId(match[1]));
  return [...new Set(ids.filter(Boolean))];
}

export function toArticleBlocks(contentHtml: string): ArticleBlock[] {
  const source = maskEmails(
    repairInternalLinks(lazyLoadImages(anchorHeadings(contentHtml.replace(HIDDEN_EMBED_IFRAME, "")))),
  );
  const blocks: ArticleBlock[] = [];
  let cursor = 0;

  for (const match of source.matchAll(YOUTUBE_FIGURE)) {
    const figure = match[0];
    const anchor = figure.match(/<a[^>]*class="[^"]*lazy-load-youtube[^"]*"[^>]*>/i)?.[0] ?? "";
    const videoId = youtubeId(attribute(anchor, "href"));

    if (!videoId) {
      continue;
    }

    const before = source.slice(cursor, match.index);

    if (before.trim()) {
      blocks.push({ kind: "html", html: before });
    }

    blocks.push({
      kind: "video",
      videoId,
      title: attribute(anchor, "data-video-title"),
      caption: decodeEntities(
        figure.match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/i)?.[1].replace(/<[^>]+>/g, "").trim() ?? "",
      ),
    });

    cursor = match.index + figure.length;
  }

  const rest = source.slice(cursor);

  if (rest.trim()) {
    blocks.push({ kind: "html", html: rest });
  }

  return blocks;
}

/** Reading time for the post byline, from the text left after tags are stripped. */
export function readingMinutes(contentHtml: string) {
  const words = contentHtml.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
}

/** Split at safe, top-level headings so original section markup/media and anchor IDs are preserved. */
export type CompactArticleSection={id:string;title:string;preview:string;image?:string;html:string};
const sectionPhotographs:Record<string,Record<string,string>>={
 "free-things-to-do-at-disney-world-without-park-tickets":{
  "1. Enjoy Disney’s BoardWalk in the evening":"/images/portfolio/dvc-reservations-boardwalk-entrance.webp",
  "3. Make Disney transportation part of the adventure":"https://i.ytimg.com/vi/tV1dRojQC5U/hqdefault.jpg",
  "4. Spend some time at Disney Springs":"https://i.ytimg.com/vi/EmnsvW_x0qI/hqdefault.jpg"
 },
 "best-things-to-do-in-gainesville-florida":{
  "Carson Springs Wildlife Conservation Foundation":"/images/portfolio/carson-rhino.webp",
  "Kanapaha Botanical Gardens":"/images/portfolio/kanapaha-gazebo-ig.webp"
 },
 "best-deals-for-florida-family-travel":{
  "1. Go City Orlando Explorer Pass":"/images/posts/2020-11-12-14.09.16-1.webp",
  "2. Go City Orlando All-Inclusive Pass":"/images/portfolio/seaworld-festival-orca.jpg",
  "3. Tampa Bay CityPASS and Tampa Bay C3":"/images/posts/2021-07-05-10.15.18.webp",
  "4. Go City Miami Explorer Pass":"/images/article-sections/miami-bayside-family.webp",
  "5. Go City Miami All-Inclusive Pass":"/images/article-sections/miami-frost-aquarium.webp",
  "How to tell if a Florida attraction pass is worth buying":"/images/portfolio/busch-gardens-colorful-tower.webp"
 }
};
function compactPreview(html:string){
 const paragraphs=[...html.replace(/<figure\b[^>]*>[\s\S]*?<\/figure>/gi,"").matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)];
 for(const match of paragraphs){const text=headingText(match[1]).replace(EMAIL,"").replace(/https?:\/\/\S+/g,"").trim();if(text.length<30)continue;return text.length<=125?text:text.slice(0,122).replace(/\s+\S*$/,"")+"…"}
 return "";
}
export function compactArticleSections(contentHtml:string,slug:string):CompactArticleSection[]{
 const source=anchorHeadings(contentHtml.replace(HIDDEN_EMBED_IFRAME,""));
 const headings=[...source.matchAll(H2)];
 // Don't split through a gallery, list or other enclosing structure. Those headings
 // stay in the associated full-content card, with their original anchors intact.
 const wrappers=/<(\/?)(div|section|article|aside|blockquote|figure|table|ul|ol|li|details)\b[^>]*>/gi;
 const tokens=[...source.matchAll(wrappers)];
 let depth=0,t=0;
 const safe=headings.filter(h=>{while(t<tokens.length&&tokens[t].index!<h.index!){depth=Math.max(0,depth+(tokens[t][1]==="/" ? -1:1));t++}return depth===0});
 const sections:CompactArticleSection[]=[];
 function add(id:string,title:string,html:string){
  if(!html.trim())return;
  const photo=sectionPhotographs[slug]?.[title]??(title==="Need a stroller for your Orlando vacation?"?"/images/article-sections/florida-family-stroller.webp":undefined);
  const local=[...html.matchAll(/<img\b[^>]*>/gi)].map(m=>({src:attribute(m[0],"src"),alt:attribute(m[0],"alt")})).find(x=>/^\/images\//.test(x.src)&&!/logo|advertis|affiliate|banner|pixel/i.test(x.src+" "+x.alt))?.src;
  const vid=toArticleBlocks(html).find((block):block is Extract<ArticleBlock,{kind:"video"}>=>block.kind==="video");
  sections.push({id,title,preview:compactPreview(html),image:photo||local||(vid?"https://i.ytimg.com/vi/"+vid.videoId+"/hqdefault.jpg":undefined),html});
 }
 if(!safe.length){add("read-full-guide","Read the full guide",source);return sections;}
 const first=safe[0].index!;
 if(source.slice(0,first).trim())add("guide-intro","Start here",source.slice(0,first));
 safe.forEach((h,i)=>{const title=headingText(h[2]);const id=attribute(h[1],"id")||headingSlug(title,i);const end=safe[i+1]?.index??source.length;
  const html=source.slice(h.index!+h[0].length,end);if(html.trim())add(id,title||"Explore more",html);
 });
 return sections;
}
