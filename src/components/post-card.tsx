import Image from "next/image";
import Link from "next/link";
import { formatDate, getCategoryTitle, type Post } from "@/lib/content";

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
      </Link>
      <div className="post-card-body">
        <p className="meta-line">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <Link href={`/category/${slug}`}>{getCategoryTitle(slug)}</Link>
        </p>
        <h3>
          <Link href={`/${post.slug}`}>{post.title}</Link>
        </h3>
        <p className="post-card-excerpt">{post.excerpt}</p>
      </div>
    </article>
  );
}
