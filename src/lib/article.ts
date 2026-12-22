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
