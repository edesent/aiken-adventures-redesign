import { PostCard } from "@/components/post-card";
import { ArticleCover } from "@/components/article-cover";
import Link from "next/link";
import { ArticleList, newestFirst } from "@/components/blog-article-list";
import { formatDate, type Post } from "@/lib/content";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";

type ArchiveProps = {
  eyebrow: string;
  title: string;
  description?: string;
  trail: Crumb[];
  posts: Post[];
  categorySlug?: string;
  layout?: "grid" | "list" | "hub";
  emptyMessage?: string;
  /** Rendered between the header and the grid, e.g. the Florida map. */
  children?: React.ReactNode;
  videoCollection?: React.ReactNode;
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
  videoCollection,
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
        {posts.length ? (layout === "hub" ? <HubArticles posts={posts} videoCollection={videoCollection} /> : layout === "list" ? <ArticleList posts={newestFirst(posts)} /> : (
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

function HubArticles({posts,videoCollection}:{posts:Post[];videoCollection?:React.ReactNode}) {
  const [feature,...more]=newestFirst(posts);
  if(!feature)return null;
  return <>
    <div className="section-heading"><p className="eyebrow">Just published</p><h2>Latest article</h2></div>
    <div className="videos-lead blog-latest-lead">
      <Link href={`/${feature.slug}`} className="post-card-image" aria-label={`Read article: ${feature.title}`}>
        <ArticleCover post={feature} sizes="(max-width: 900px) 100vw, 60vw" priority />
        <span className="content-kind content-kind-article">Read article</span>
      </Link>
      <div className="blog-latest-copy">
        <p className="eyebrow">{formatDate(feature.date)}</p>
        <h3><Link href={`/${feature.slug}`}>{feature.title}</Link></h3>
        <p>{feature.excerpt}</p>
        <Link className="text-link" href={`/${feature.slug}`}>Read the article →</Link>
      </div>
    </div>
    {videoCollection}
    {more.length?<><div className="section-heading"><h2>More articles in this topic</h2><p>Browse every article in this collection, newest first.</p></div><ArticleList posts={more}/></>:null}
  </>;
}
