import { PostCard } from "@/components/post-card";
import { ArticleList, newestFirst } from "@/components/blog-article-list";
import type { Post } from "@/lib/content";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";

type ArchiveProps = {
  eyebrow: string;
  title: string;
  description?: string;
  trail: Crumb[];
  posts: Post[];
  categorySlug?: string;
  layout?: "grid" | "list";
  emptyMessage?: string;
  /** Rendered between the header and the grid, e.g. the Florida map. */
  children?: React.ReactNode;
};

export function Archive({
  eyebrow,
  title,
  description,
  trail,
  posts,
  categorySlug,
  layout = "grid",
  emptyMessage = "New guides are on the way.",
  children,
}: ArchiveProps) {
  return (
    <>
      <header className="archive-header">
        <div className="section-wrap archive-header-inner">
          <Breadcrumbs trail={trail} />
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="sticker sticker-md">{title}</h1>
          {description ? <p className="archive-description">{description}</p> : null}
          <p className="archive-count">
            {posts.length} {posts.length === 1 ? "guide" : "guides"}
          </p>
        </div>
      </header>

      {children}

      <section className="section-wrap">
        {posts.length ? (layout === "list" ? <ArticleList posts={newestFirst(posts)} /> : (
          <div className="card-grid">
            {posts.map((post, index) => (
              <PostCard key={post.slug} post={post} categorySlug={categorySlug} priority={index < 3} />
            ))}
          </div>
        )) : (
          <p className="empty-state">{emptyMessage}</p>
        )}
      </section>
    </>
  );
}
