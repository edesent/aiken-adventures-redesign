import categories from "../../content/categories.json";
import posts from "../../content/posts.json";
import site from "../../content/site.json";

export type Category = (typeof categories)[number];
export type Post = (typeof posts)[number];

export { categories, posts, site };

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getPostsByCategory(slug: string) {
  return posts.filter((post) => post.category === slug);
}

export function getCategoryTitle(slug: string) {
  return getCategory(slug)?.title ?? "Travel Guide";
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));
}
