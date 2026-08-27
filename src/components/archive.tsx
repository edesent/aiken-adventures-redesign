import { PostCard } from "@/components/post-card";
import type { Post } from "@/lib/content";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";

type ArchiveProps = {
  eyebrow: string;
  title: string;
  description?: string;
  trail: Crumb[];
  posts: Post[];
  categorySlug?: string;
  emptyMessage?: string;
};

export function Archive({
  eyebrow,
  title,
  description,
  trail,
  posts,
  categorySlug,
  emptyMessage = "New guides are on the way.",
}: ArchiveProps) {
  return (
    <>
      <header className="archive-header">
        <div className="section-wrap archive-header-inner">
          <Breadcrumbs trail={trail} />
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          {description ? <p className="archive-description">{description}</p> : null}
          <p className="archive-count">
            {posts.length} {posts.length === 1 ? "guide" : "guides"}
          </p>
        </div>
      </header>

      <section className="section-wrap">
        {posts.length ? (
          <div className="card-grid">
            {posts.map((post, index) => (
              <PostCard key={post.slug} post={post} categorySlug={categorySlug} priority={index < 3} />
            ))}
          </div>
        ) : (
          <p className="empty-state">{emptyMessage}</p>
        )}
      </section>
    </>
  );
}
