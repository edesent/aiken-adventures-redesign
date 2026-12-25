import Image from "next/image";
import Link from "next/link";
import { getCategoryTitle, type Post } from "@/lib/content";

type PostCardProps = {
  post: Post;
  /** On a category archive, label each card with the category being browsed. */
  categorySlug?: string;
  priority?: boolean;
};

export function PostCard({ post, categorySlug, priority = false }: PostCardProps) {
  const slug = categorySlug && post.categories.includes(categorySlug) ? categorySlug : post.category;

  return (
    <article className="post-card">
      <Link href={`/${post.slug}`} className="post-card-image" tabIndex={-1} aria-hidden="true">
        <Image
          src={post.image}
          alt=""
          fill
          sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 360px"
          priority={priority}
        />
        <span className="content-kind content-kind-article"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5h7c1 0 2 1 2 2v14c0-2-1-3-3-3H4V5Zm16 0h-7v16c0-2 1-3 3-3h4V5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg> Read article</span>
      </Link>
      <div className="post-card-body">
        <p className="meta-line">
          <Link href={`/category/${slug}`}>{getCategoryTitle(slug)}</Link>
        </p>
        <h3>
          <Link href={`/${post.slug}`} aria-label={`Read article: ${post.title}`}>{post.title}</Link>
        </h3>
        <p className="post-card-excerpt">{post.excerpt}</p>
      </div>
    </article>
  );
}
