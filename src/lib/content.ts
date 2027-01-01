import { seaWorldAffiliateHtml } from "@/lib/seaworld-affiliate";
import categoriesJson from "../../content/categories.json";
import pagesJson from "../../content/pages.json";
import postsJson from "../../content/posts.json";
import videoPostsJson from "../../content/video-posts.json";
import videoPosts002Json from "../../content/video-posts-002.json";
import videoPosts003Json from "../../content/video-posts-003.json";
import videoPosts004Json from "../../content/video-posts-004.json";
import videoPosts005Json from "../../content/video-posts-005.json";
import videoPosts006Json from "../../content/video-posts-006.json";
import editorialPostsJson from "../../content/editorial-posts.json";
import guideUpdatesJson from "../../content/guide-updates.json";
import guideUpdates002Json from "../../content/guide-updates-002.json";
import guideUpdates003Json from "../../content/guide-updates-003.json";
import originalAuthorsJson from "../../content/original-authors.json";
import coverUpdatesJson from "../../content/cover-updates.json";
import affiliateLinkUpdates from "../../content/affiliate-link-updates.json";
import { parkGuides } from "@/lib/park-guides";
import site from "../../content/site.json";
import tagsJson from "../../content/tags.json";
import playlistMembershipsJson from "../../content/playlist-memberships.json";

export type Category = {
  id: number;
  title: string;
  slug: string;
  image: string;
  sourceUrl: string;
  count: number;
  description: string;
};

export type Tag = {
  id: number;
  title: string;
  slug: string;
  sourceUrl: string;
  count: number;
  description: string;
};

export type Post = {
  id: number;
  videoId?: string;
  placeNames?: string[];
  reviewedDate?: string;
  originalAuthor?: string;
  title: string;
  slug: string;
  date: string;
  modified: string;
  category: string;
  categories: string[];
  tags: string[];
  image: string;
  sourceUrl: string;
  excerpt: string;
  contentHtml: string;
};

export type Page = {
  id: number;
  title: string;
  slug: string;
  date: string;
  modified: string;
  image: string;
  sourceUrl: string;
  excerpt: string;
  contentHtml: string;
};

/**
 * WordPress pages that exist in the export but should never be published: theme
 * demo content, an empty stub we generate ourselves, and two pages whose slugs
 * collide with real routes.
 */
const HIDDEN_PAGES = new Set([
  "blog",
  "full-width-page",
  "home",
  "project-24",
  "sample-page",
  "sitemap",
]);

/** WordPress slugs that read badly in a URL. Left column is the imported slug. */
const PAGE_SLUGS: Record<string, string> = {
  "privacy-policy-2": "privacy-policy",
};

/** Typos in imported titles that would otherwise headline a page. */
const TITLE_FIXES: Record<string, string> = {
  "Florida Them Parks & Attractions Pricing Guides": "Florida Theme Parks & Attractions Pricing Guides",
};

/**
 * The imported descriptions still carry `[caption ...]...[/caption]` shortcodes
 * around an image that WordPress rendered separately, so the raw shortcode text
 * would otherwise print on the archive pages.
 */
function stripShortcodes(value: string) {
  return value
    .replace(/\[caption[^\]]*\][\s\S]*?\[\/caption\]/gi, " ")
    .replace(/\[[^\]]+\]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Every post opens with an "Introduction" heading, which WordPress folds into
 * the auto-excerpt as a stray first word. Trim that, then cut back to a
 * sentence boundary so cards never end mid-word.
 */
function tidyExcerpt(value: string, limit = 190) {
  const text = stripShortcodes(value)
    /* Excerpts become meta descriptions, which would republish the address in
       plain text no matter how carefully the page body masks it. */
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "")
    .replace(/^Introduction\s+/i, "")
    /* Where a heading butts against the paragraph beneath it, the auto-excerpt
       runs the two together: "…your honeymoon: Saint Augustine Saint Augustine
       is a historic city". Collapse the doubled phrase. */
    .replace(
      /\b((?:[A-Z][\w'’-]*)(?:\s+(?:[A-Z][\w'’-]*|of|the|and|in|at)){0,3})\s+\1\b/g,
      "$1",
    )
    .replace(/\s*\[?…\]?\s*$/, "")
    .replace(/\s*\.\.\.$/, "")
    .trim();

  const window = text.length <= limit ? text : text.slice(0, limit);

  /* WordPress cuts its auto-excerpt mid-sentence, so end on the last full
     sentence when one survives the cut and trail off cleanly when none does. */
  if (/[.!?]$/.test(window)) {
    return window;
  }

  const sentenceEnd = Math.max(window.lastIndexOf(". "), window.lastIndexOf("! "), window.lastIndexOf("? "));

  if (sentenceEnd > window.length * 0.5) {
    return window.slice(0, sentenceEnd + 1);
  }

  return `${window.slice(0, window.lastIndexOf(" ")).trim()}…`;
}

function withTitleFix<T extends { title: string }>(entry: T): T {
  return TITLE_FIXES[entry.title] ? { ...entry, title: TITLE_FIXES[entry.title] } : entry;
}

// Refresh only exact reviewed legacy affiliate URLs. Preserve original WordPress
// records, link destinations, and approved creative identity.
function refreshAffiliateLinks(html: string) {
  for (const [oldUrl, currentUrl] of Object.entries(affiliateLinkUpdates)) {
    html = html.replaceAll(oldUrl, currentUrl);
  }
  return html;
}
const guideUpdates = {...guideUpdatesJson,...guideUpdates002Json,...guideUpdates003Json} as Record<string,Partial<Post>>;
const originalAuthors = originalAuthorsJson as Record<string,string>;
type PlaylistMembership = {title:string;slug:string;playlistId:string;videoIds:string[];excludedVideoIds?:string[]};
const playlistMemberships=playlistMembershipsJson as PlaylistMembership[];
function playlistTagsForVideo(videoId?:string) {
  if(!videoId)return [];
  return playlistMemberships.filter(playlist=>playlist.videoIds.includes(videoId)&&!playlist.excludedVideoIds?.includes(videoId)).map(playlist=>playlist.slug);
}
// Keep the approved stroller affiliate referral consistent on existing and future
// Orlando-area park articles, including Winter Haven trips based in Orlando.
// Do not duplicate an existing editorial referral or add this on unrelated trips.
const STROLLER_REFERRAL = "https://www.kingdomstrollers.com/?ref=mwuynmf";
const ORLANDO_PARK_TITLE = /\b(?:Disney World|Magic Kingdom|EPCOT|Animal Kingdom|Hollywood Studios|Typhoon Lagoon|Blizzard Beach|SeaWorld|Aquatica|Discovery Cove|Universal (?:Orlando|Studios)|Islands of Adventure|Epic Universe|Volcano Bay|LEGOLAND(?: Florida)?|Peppa Pig Theme Park|Cypress Gardens|Fun Spot(?: America)?|Gatorland|ICON Park)\b/i;
const ORLANDO_PARK_PLAYLIST = /^playlist-(?:walt-disney-world|disney-world|our-best-disney-world|seaworld|legoland|peppa-pig-theme-park|fun-spot-orlando|100-per-day-disney)/;
function withStrollerReferral(post: Post, html: string) {
  const places = post.placeNames ?? [];
  const parkCategory = [post.category, ...post.categories].some(category => ["themeparkguides", "disneywithtoddlers"].includes(category));
  const local = places.some(place => /^(?:Orlando|Walt Disney World|Winter Haven|Kissimmee)$/i.test(place));
  const playlistMatch = [...post.tags, ...playlistTagsForVideo(post.videoId)].some(tag => ORLANDO_PARK_PLAYLIST.test(tag));
  const otherDestination = /\b(?:Disneyland|SeaWorld San (?:Diego|Antonio)|Universal (?:Studios )?Hollywood|LEGOLAND (?:California|New York|Windsor)|Disney Cruise)\b/i.test(post.title);
  const relevant = !otherDestination && (ORLANDO_PARK_TITLE.test(post.title) || playlistMatch || (parkCategory && local) || ["surviving-disney-essentials-kit", "central-florida-with-toddlers-best-things-to-do"].includes(post.slug));
  if (!relevant || html.includes(STROLLER_REFERRAL)) return html;
  return html + '<h2>Need a stroller for your Orlando vacation?</h2><p>If you\u2019re staying in the Orlando area with little ones, renting a stroller can make park days easier without having to pack your own. <a href="' + STROLLER_REFERRAL + '" target="_blank" rel="sponsored noopener noreferrer">Explore stroller rentals from Kingdom Strollers</a>, including delivery options for eligible accommodations. Check availability and the park\u2019s current stroller rules before booking.</p><p><small>Affiliate disclosure: We may earn a commission if you book through this link, at no additional cost to you.</small></p>';
}

// Keep original imported WordPress content intact; publish reviewed revisions and
// transcript-derived video stories from separate editorial files.
const allPosts: Post[] = [...(postsJson as Post[]).map(post=>({...post,...(guideUpdates[post.slug]??{})})),...(videoPostsJson as Post[]), ...(videoPosts002Json as Post[]), ...(videoPosts003Json as Post[]), ...(videoPosts004Json as Post[]), ...(videoPosts005Json as Post[]), ...(videoPosts006Json as Post[]), ...(editorialPostsJson as Post[])]
  .map((post) => withTitleFix({ ...post, tags: [...new Set([...post.tags,...playlistTagsForVideo(post.videoId)])], originalAuthor: originalAuthors[post.slug] ?? post.originalAuthor, image: (coverUpdatesJson as Record<string,string>)[post.slug] ?? post.image, excerpt: tidyExcerpt(post.excerpt), contentHtml: withStrollerReferral(post, seaWorldAffiliateHtml(refreshAffiliateLinks(post.contentHtml))) }))
  .sort((a, b) => b.date.localeCompare(a.date));

const allPages: Page[] = (pagesJson as Page[])
  .filter((page) => !HIDDEN_PAGES.has(page.slug) && page.contentHtml.trim().length > 0)
  .map((page) =>
    withTitleFix({
      ...page,
      slug: PAGE_SLUGS[page.slug] ?? page.slug,
      excerpt: tidyExcerpt(page.excerpt),
    }),
  );

const postCountBySlug = new Map<string, number>();

const categoryAliases: Record<string,string[]> = {"themeparkguides":["disneywithtoddlers"],"toddlertravel":["packing-lists"]};
function postCategorySlugs(post:Post) {
  const slugs = new Set([post.category,...post.categories]);
  for (const [parent,children] of Object.entries(categoryAliases)) {
    if (children.some(child=>slugs.has(child))) slugs.add(parent);
  }
  return slugs;
}

for (const post of allPosts) {
  for (const slug of postCategorySlugs(post)) {
    postCountBySlug.set(slug, (postCountBySlug.get(slug) ?? 0) + 1);
  }
}

const allCategories: Category[] = (categoriesJson as Category[])
  .map((category) => ({
    ...category,
    count: postCountBySlug.get(category.slug) ?? 0,
    description: stripShortcodes(category.description),
  }))
  /* "Uncategorized" and "General Info" survived the import with zero posts. */
  .filter((category) => category.count > 0 || ["cruises", "family-adventures"].includes(category.slug))
  .sort((a, b) => b.count - a.count);

const tagCountBySlug = new Map<string, number>();

for (const post of allPosts) {
  for (const slug of post.tags) {
    tagCountBySlug.set(slug, (tagCountBySlug.get(slug) ?? 0) + 1);
  }
}

const allTags: Tag[] = [...(tagsJson as Tag[]), ...playlistMemberships.map((playlist,index)=>({id:100000+index,title:playlist.title,slug:playlist.slug,sourceUrl:`https://www.youtube.com/playlist?list=${playlist.playlistId}`,count:0,description:`Travel articles connected to the ${playlist.title} video playlist.`}))]
  .map((tag) => ({ ...tag, count: tagCountBySlug.get(tag.slug) ?? 0, description: stripShortcodes(tag.description) }))
  .filter((tag) => tag.count > 0)
  .sort((a, b) => a.title.localeCompare(b.title));

export { allCategories as categories, allPages as pages, allPosts as posts, site, allTags as tags };

/**
 * Slugs that changed on the live site. WordPress still 301s the old URL, but the
 * old one is what several articles link to, so the rebuild has to know both.
 */
export const LEGACY_SLUGS: Record<string, string> = {
  "our-surviving-disney-essentials-kit": "surviving-disney-essentials-kit",
};

/**
 * Every internal path this build actually serves. The imported articles link to
 * a nested category scheme (/category/theme-parks/..., /category/florida-by-region/...)
 * that 404s on the live site too; the article renderer uses this set to unwrap
 * those anchors instead of shipping the dead links forward.
 */
export const internalPaths: ReadonlySet<string> = new Set([
  "/",
  "/blog",
  "/florida",
  "/beyond-florida",
  "/search",
  "/plan-your-adventure",
  "/videos",
  ...site.channel.shows.map(show=>`/videos/${show.slug}`),
  "/videos/shorts",
  ...parkGuides.map(park=>`/parks/${park.slug}`),
  ...allPosts.map((post) => `/${post.slug}`),
  ...allPages.map((page) => `/${page.slug}`),
  ...allCategories.map((category) => `/category/${category.slug}`),
  ...allTags.map((tag) => `/tag/${tag.slug}`),
]);

export function getCategory(slug: string) {
  return allCategories.find((category) => category.slug === slug);
}

export function getPost(slug: string) {
  return allPosts.find((post) => post.slug === slug);
}

export function getPage(slug: string) {
  return allPages.find((page) => page.slug === slug);
}

export function getTag(slug: string) {
  return allTags.find((tag) => tag.slug === slug);
}

export function getPostsByCategory(slug: string) {
  return allPosts.filter((post) => postCategorySlugs(post).has(slug));
}

export function getPostsByTag(slug: string) {
  return allPosts.filter((post) => post.tags.includes(slug));
}

export function getCategoryTitle(slug: string) {
  return getCategory(slug)?.title ?? "Travel Guide";
}

export function getTagTitle(slug: string) {
  return getTag(slug)?.title ?? "Travel Tag";
}

/**
 * Sibling guides for the foot of a post: same category first, then anything
 * sharing a tag, so short categories still fill the row.
 */
export function getRelatedPosts(post: Post, limit = 3) {
  const places = new Set((post.placeNames ?? []).map(place => place.toLowerCase().trim()));
  const scored = allPosts
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => {
      const sharedPlaces = (candidate.placeNames ?? []).filter(place => places.has(place.toLowerCase().trim())).length;
      const sharedCategories = candidate.categories.filter((slug) => post.categories.includes(slug)).length;
      const sharedTags = candidate.tags.filter((slug) => post.tags.includes(slug)).length;
      return { candidate, score: sharedPlaces * 8 + sharedCategories * 3 + sharedTags };
    })
    .sort((a, b) => b.score - a.score || b.candidate.date.localeCompare(a.candidate.date));

  // When a new topic has few related guides, fill the remaining places with
  // other recent articles rather than leaving an empty recommendation section.
  return scored.slice(0, limit).map((entry) => entry.candidate);
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));
}
