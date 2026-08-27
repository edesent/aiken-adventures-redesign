import { mkdir, readFile, writeFile } from "node:fs/promises";

const baseUrl = "https://aikenadventures.com";
const apiUrl = `${baseUrl}/wp-json/wp/v2`;
const contentDir = new URL("../content/", import.meta.url);

const entities = {
  amp: "&",
  apos: "'",
  hellip: "...",
  ldquo: "\"",
  lsquo: "'",
  mdash: "-",
  ndash: "-",
  nbsp: " ",
  quot: "\"",
  rdquo: "\"",
  rsquo: "'",
};

function decodeHtml(value = "") {
  return value
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/&([a-z]+);/gi, (match, name) => entities[name] ?? match)
    .trim();
}

function stripHtml(value = "") {
  return decodeHtml(
    value
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<style[\s\S]*?<\/style>/gi, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " "),
  );
}

function localizeLinks(html = "") {
  return html
    .replaceAll(`${baseUrl}/wp-content/uploads/`, "/wp-content/uploads/")
    .replace(/href=(["'])https:\/\/aikenadventures\.com\/category\/([^"']+)\/?\1/g, "href=$1/category/$2$1")
    .replace(/href=(["'])https:\/\/aikenadventures\.com\/tag\/([^"']+)\/?\1/g, "href=$1/tag/$2$1")
    .replace(/href=(["'])https:\/\/aikenadventures\.com\/([^"']+)\/?\1/g, "href=$1/$2$1")
    .replaceAll("/wp-content/uploads/", `${baseUrl}/wp-content/uploads/`);
}

async function fetchAll(type, params = {}) {
  const output = [];
  let page = 1;

  while (true) {
    const url = new URL(`${apiUrl}/${type}`);
    url.searchParams.set("per_page", "100");
    url.searchParams.set("page", String(page));

    for (const [key, value] of Object.entries(params)) {
      url.searchParams.set(key, value);
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`);
    }

    const items = await response.json();
    output.push(...items);

    if (page >= Number(response.headers.get("x-wp-totalpages") ?? 1)) {
      break;
    }

    page += 1;
  }

  return output;
}

function categoryImage(category, existingCategory) {
  if (existingCategory?.image) {
    return existingCategory.image;
  }

  const match = category.description?.match(/src="([^"]+)"/);
  return match?.[1] ?? "/images/category-florida-guides.png";
}

function embeddedImage(item) {
  return (
    item._embedded?.["wp:featuredmedia"]?.[0]?.source_url ??
    item._embedded?.["wp:featuredmedia"]?.[0]?.media_details?.sizes?.medium?.source_url ??
    "/images/category-florida-guides.png"
  );
}

await mkdir(contentDir, { recursive: true });

const existingCategories = JSON.parse(
  await readFile(new URL("categories.json", contentDir), "utf8").catch(() => "[]"),
);
const categoryImages = new Map(existingCategories.map((category) => [category.slug, category]));

const [rawCategories, rawTags, rawPosts, rawPages] = await Promise.all([
  fetchAll("categories", { _fields: "id,name,slug,link,count,description" }),
  fetchAll("tags", { _fields: "id,name,slug,link,count,description" }),
  fetchAll("posts", { _embed: "1" }),
  fetchAll("pages", { _embed: "1" }),
]);

const categoryById = new Map(rawCategories.map((category) => [category.id, category]));
const tagById = new Map(rawTags.map((tag) => [tag.id, tag]));

const categories = rawCategories.map((category) => ({
  id: category.id,
  title: decodeHtml(category.name),
  slug: category.slug,
  image: categoryImage(category, categoryImages.get(category.slug)),
  sourceUrl: category.link,
  count: category.count,
  description: stripHtml(category.description),
}));

const tags = rawTags.map((tag) => ({
  id: tag.id,
  title: decodeHtml(tag.name),
  slug: tag.slug,
  sourceUrl: tag.link,
  count: tag.count,
  description: stripHtml(tag.description),
}));

const posts = rawPosts.map((post) => {
  const primaryCategory = categoryById.get(post.categories?.[0]);

  return {
    id: post.id,
    title: decodeHtml(post.title?.rendered),
    slug: post.slug,
    date: post.date?.slice(0, 10),
    modified: post.modified?.slice(0, 10),
    category: primaryCategory?.slug ?? "uncategorized",
    categories: (post.categories ?? [])
      .map((id) => categoryById.get(id)?.slug)
      .filter(Boolean),
    tags: (post.tags ?? []).map((id) => tagById.get(id)?.slug).filter(Boolean),
    image: embeddedImage(post),
    sourceUrl: post.link,
    excerpt: stripHtml(post.excerpt?.rendered),
    contentHtml: localizeLinks(post.content?.rendered ?? ""),
  };
});

const pages = rawPages.map((page) => ({
  id: page.id,
  title: decodeHtml(page.title?.rendered),
  slug: page.slug,
  date: page.date?.slice(0, 10),
  modified: page.modified?.slice(0, 10),
  image: embeddedImage(page),
  sourceUrl: page.link,
  excerpt: stripHtml(page.excerpt?.rendered),
  contentHtml: localizeLinks(page.content?.rendered ?? ""),
}));

await Promise.all([
  writeFile(new URL("categories.json", contentDir), `${JSON.stringify(categories, null, 2)}\n`),
  writeFile(new URL("tags.json", contentDir), `${JSON.stringify(tags, null, 2)}\n`),
  writeFile(new URL("posts.json", contentDir), `${JSON.stringify(posts, null, 2)}\n`),
  writeFile(new URL("pages.json", contentDir), `${JSON.stringify(pages, null, 2)}\n`),
]);

console.log(
  `Imported ${posts.length} posts, ${pages.length} pages, ${categories.length} categories, and ${tags.length} tags.`,
);
