import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArticleCover } from "@/components/article-cover";
import { BlogTopicCards } from "@/components/blog-topic-cards";
import { ArticleList, newestFirst } from "@/components/blog-article-list";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { formatDate, getPost, posts, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Travel Blog & Family Guides",
  description: `Explore ${site.name} family travel articles, newest guides, destinations, theme parks and Florida travel map.`,
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <header className="archive-header">
        <div className="section-wrap archive-header-inner">
          <Breadcrumbs trail={[{ label: "Travel blog" }]} />
          <p className="eyebrow">Written guides &amp; stories</p>
          <h1 className="sticker sticker-md">Explore our articles</h1>
          <p className="archive-description">Discover our newest guides, travel tips and firsthand family adventures in Florida and beyond.</p>
          <p className="archive-count">{posts.length} articles</p>
        </div>
      </header>
      <BlogArticles />
      <section className="shows" aria-labelledby="browse-article-topics-heading">
        <div className="section-wrap">
          <div className="section-heading">
            <p className="eyebrow">Find your next adventure</p>
            <h2 id="browse-article-topics-heading">Explore by type of article</h2>
            <p>Choose a topic and discover more family-tested guides and stories.</p>
          </div>
          <BlogTopicCards anchorIds />
        </div>
      </section>
      <section className="section-wrap" aria-labelledby="focused-topics-heading">
        <div className="topic-footer">
          <h2 id="focused-topics-heading">Explore even more articles</h2>
          <p>Browse a complete topic or search our travel guide library.</p>
          <Link className="button" href="/search">Search articles</Link>
          <nav className="show-jump" aria-label="More focused travel guides">
            <Link href="/category/disneywithtoddlers">Disney with toddlers</Link>
            <Link href="/category/packing-lists">Packing lists</Link>
          </nav>
        </div>
      </section>
    </>
  );
}

function BlogArticles() {
  const newest=newestFirst(posts).slice(0,5);
  const [feature,...more]=newest;
  if(!feature)return null;
  return <>
  <section className="section-wrap blog-topic-preview" aria-labelledby="latest-articles-heading">
    <div className="section-heading split">
      <div><p className="eyebrow">Just published</p><h2 id="latest-articles-heading">Latest articles</h2><p>Our newest written guides, real family experiences and travel discoveries.</p></div>
      <Link className="text-link" href="/search">Search articles</Link>
    </div>
    <div className="videos-lead blog-latest-lead">
      <Link href={`/${feature.slug}`} className="post-card-image" aria-label={`Read article: ${feature.title}`}>
        <ArticleCover post={feature} sizes="(max-width: 900px) 100vw, 60vw" priority />
        <span className="content-kind content-kind-article">Read article</span>
      </Link>
      <div className="blog-latest-copy">
        <p className="eyebrow">Newest · {formatDate(feature.date)}</p>
        <h3><Link href={`/${feature.slug}`}>{feature.title}</Link></h3>
        <p>{feature.excerpt}</p>
        <Link className="text-link" href={`/${feature.slug}`}>Read the article →</Link>
      </div>
    </div>
  </section>
  <FloridaHubPreview />
  <section className="section-wrap blog-topic-preview" aria-labelledby="more-recent-articles-heading">
    <p className="eyebrow topic-feature-label" id="more-recent-articles-heading">More recent articles</p>
    <ArticleList posts={more} compact />
  </section>
  </>;
}

function FloridaHubPreview() {
  const cover=getPost("best-things-to-do-in-cocoa-beach-florida");
  return <section className="section-wrap recent-preview" aria-labelledby="florida-hub-heading" id="map">
    <div className="recent-preview-card" id="planning-guides">
      {cover?<Link href="/florida" className="recent-preview-thumbnail" aria-label="Explore the Florida travel hub">
        <Image src={cover.image} alt="" fill sizes="(max-width: 680px) 100vw, 360px" />
      </Link>:null}
      <div className="recent-preview-copy">
        <p className="eyebrow">The Sunshine State, explored with kids</p>
        <h2 id="florida-hub-heading">Florida Destination Guides</h2>
        <p>Read our guides before visiting Florida, discover places on the interactive article map and find family adventures across the state.</p>
        <Link className="button" href="/florida">Discover Florida <span aria-hidden="true">→</span></Link>
      </div>
    </div>
  </section>;
}
