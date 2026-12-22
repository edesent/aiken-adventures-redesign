import { getPage } from "@/lib/content";

/**
 * The ticket deals are read out of the "Best Deals & Attraction Tickets" page
 * exactly as the family wrote it, so their affiliate links are never retyped.
 * Each H2 is a park; the photo WordPress placed just above a heading belongs
 * to that park.
 */

export type DealLink = { vendor: string; href: string };

export type ParkDeal = {
  id: string;
  name: string;
  image: string | null;
  /** The family's own notes for this park, links intact. */
  html: string;
  /** One button per ticket seller, in the order they mention them. */
  links: DealLink[];
};

export const DEALS_PATH = "/best-deals-attraction-tickets";

const VENDORS: [RegExp, string][] = [
  [/undercovertourist/i, "Undercover Tourist"],
  [/groupon/i, "Groupon"],
  [/seaworld\.com/i, "SeaWorld"],
  [/discoverycove/i, "Discovery Cove"],
  [/aquatica/i, "Aquatica"],
  [/buschgardens/i, "Busch Gardens"],
  [/adventureisland/i, "Adventure Island"],
  [/entertainment\.com/i, "Entertainment.com"],
  [/ripley/i, "Ripley’s"],
];

const ENTITIES: Record<string, string> = { amp: "&", "#8217": "’", "#8211": "–", "#215": "×", nbsp: " ", "#038": "&" };

function text(html: string) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&(#?\w+);/g, (match, name) => ENTITIES[name] ?? match)
    .replace(/\s+/g, " ")
    .trim();
}

function vendorFor(href: string, label: string) {
  let target = href;
  const wrapped = href.match(/[?&]url=([^&"]+)/)?.[1];

  if (wrapped) {
    try {
      target = decodeURIComponent(wrapped);
    } catch {
      /* keep the raw link */
    }
  }

  return VENDORS.find(([pattern]) => pattern.test(target) || pattern.test(label))?.[1] ?? null;
}

function isAffiliate(href: string) {
  return /^https?:\/\//.test(href) && !/aikenadventures\.com/.test(href);
}

/** Affiliate links must say so to search engines, and should open in a new tab. */
function markSponsored(html: string) {
  return html.replace(/<a\s([^>]*href="(https?:\/\/[^"]+)"[^>]*)>/gi, (anchor, attributes: string, href: string) => {
    if (!isAffiliate(href)) return anchor;
    const cleaned = attributes.replace(/\s(?:rel|target)="[^"]*"/gi, "");
    return `<a ${cleaned} target="_blank" rel="sponsored noopener noreferrer">`;
  });
}

function tidy(html: string) {
  return markSponsored(
    html
      .replace(/<figure[\s\S]*?<\/figure>/gi, "")
      .replace(/<div[^>]*wp-block-spacer[^>]*><\/div>/gi, "")
      .replace(/<p[^>]*>\s*<\/p>/gi, "")
      /* Text-less anchors are leftover tracking pixels and image links. */
      .replace(/<a\s[^>]*>\s*(?:<img[^>]*>)?\s*<\/a>/gi, "")
      .trim(),
  );
}

function fullSize(src: string) {
  return src.replace(/-\d+x\d+(\.\w+)$/, "$1");
}

function parse() {
  const page = getPage("best-deals-attraction-tickets");

  if (!page) {
    return { intro: "", parks: [] as ParkDeal[], outro: "" };
  }

  const parts = page.contentHtml.split(/(?=<h2)/i);
  const lastFigure = (html: string) => {
    const figures = [...html.matchAll(/<figure[\s\S]*?<\/figure>/gi)];
    const src = figures.at(-1)?.[0].match(/src="([^"]+)"/)?.[1];
    return src ? fullSize(src) : null;
  };

  const parks: ParkDeal[] = [];
  let outro = "";

  parts.slice(1).forEach((part, index) => {
    const heading = part.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
    let body = part.replace(/<h2[^>]*>[\s\S]*?<\/h2>/i, "");

    /* The closing note about multi-attraction passes trails the last park. */
    const closing = body.match(/<h4[\s\S]*$/i);
    if (closing) {
      outro = tidy(closing[0].replace(/<\/?h4[^>]*>/gi, (tag) => (tag.startsWith("</") ? "</p>" : "<p>")));
      body = body.slice(0, closing.index);
    }

    const name = text(heading?.[1] ?? "");
    const seen = new Set<string>();
    const links: DealLink[] = [];

    for (const [, href, label] of body.matchAll(/<a\s[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)) {
      const clean = href.replace(/&amp;/g, "&");
      if (!isAffiliate(clean)) continue;
      const vendor = vendorFor(clean, text(label));
      if (!vendor || seen.has(vendor)) continue;
      seen.add(vendor);
      links.push({ vendor, href: clean });
    }

    parks.push({
      id: name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, ""),
      name: /^icon park$/i.test(name) ? "ICON Park" : name,
      image: lastFigure(parts[index]),
      html: tidy(body),
      links,
    });
  });

  return { intro: tidy(parts[0]), parks, outro };
}

export const deals = parse();

/** The park a given article is about, if it has a deals entry. */
export function dealForTitle(title: string): ParkDeal | undefined {
  const rules: [RegExp, string][] = [
    [/typhoon|disney/i, "walt-disney-world"],
    [/universal/i, "universal-orlando"],
    [/legoland|peppa/i, "legoland"],
    [/discovery cove/i, "discovery-cove"],
    [/aquatica/i, "aquatica"],
    [/seaworld/i, "seaworld-orlando"],
    [/busch gardens/i, "busch-gardens-tampa-bay"],
    [/kennedy space/i, "kennedy-space-center"],
    [/wild florida/i, "wild-florida"],
    [/icon park/i, "icon-park"],
  ];
  const id = rules.find(([pattern]) => pattern.test(title))?.[1];
  return id ? deals.parks.find((park) => park.id === id) : undefined;
}
