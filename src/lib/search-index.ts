import { getCategoryTitle, posts } from "@/lib/content";

export type SearchEntry = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
  categoryTitle: string;
  /** Title + excerpt + tags, pre-lowercased so the browser filter stays cheap. */
  haystack: string;
};

/**
 * Built once at compile time and shipped to the search page as props, so the
 * whole site stays static instead of round-tripping a query to the server.
 */
export const searchIndex: SearchEntry[] = posts.map((post) => {
  const categoryTitle = getCategoryTitle(post.category);

  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    image: post.image,
    date: post.date,
    category: post.category,
    categoryTitle,
    haystack: [post.title, post.excerpt, categoryTitle, ...post.tags].join(" ").toLowerCase(),
  };
});
