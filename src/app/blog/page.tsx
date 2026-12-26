import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PostCard } from "@/components/post-card";
import { ArticleCover } from "@/components/article-cover";
import { BlogTopicCards } from "@/components/blog-topic-cards";
import { ArticleList, BlogTopicLinks, blogTopicSlugs, newestFirst, topicSectionId } from "@/components/blog-article-list";
import { FloridaMap } from "@/components/florida-map";
import { places } from "@/lib/places";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { categories, formatDate, getPost, getPostsByCategory, posts, site, type Category, type Post } from "@/lib/content";

export const metadata: Metadata = {
  title: "Travel Blog & Family Guides",
  description: `Explore ${site.name} family travel articles, newest guides, destinations, theme parks and Florida travel map.`,
  alternates: { canonical: "/blog" },
};

const topicDescriptions: Record<string,string> = {
  floridaguides: "City guides, beaches, attractions, restaurants and hidden gems in Florida and beyond.",
  themeparkguides: "Family-tested guides to Disney, Universal, LEGOLAND, SeaWorld and more.",
  toddlertravel: "Make adventures with babies and little ones easier: packing, park days, road trips and more.",
  cruises: "Ships, excursions, dining and family cruise adventures.",
  "family-adventures": "Family stories, traditions, shopping, hair, clothes and everyday life.",
  "content-creation": "What we have learned about filming, editing, storytelling and the business of YouTube.",
};

function TopicPreview({category}:{category:Category}) {
  const [feature,...more] = newestFirst(getPostsByCategory(category.slug)).slice(0,5);
  const theme=category.slug==="themeparkguides";
  return <section className="section-wrap blog-topic-preview" id={topicSectionId(category.slug)} aria-labelledby={theme?"theme-park-discoveries-heading":topicSectionId(category.slug)+"-heading"}>
    <div className="section-heading split">
      <div>
        <p className="eyebrow">{category.count} {category.count===1?"article":"articles"}</p>
        <h2 id={theme?"theme-park-discoveries-heading":topicSectionId(category.slug)+"-heading"}>{theme?"Disney & theme parks":category.title}</h2>
        <p>{topicDescriptions[category.slug] || category.description}</p>
      </div>
    </div>
    {feature?<div className="blog-topic-grid">
      <div><p className="eyebrow topic-feature-label">Latest in this topic</p><PostCard post={feature} categorySlug={category.slug}/></div>
      <div><p className="eyebrow topic-feature-label">More articles</p>
        {more.length?<ArticleList posts={more} compact/>:<p className="empty-state">More stories are on the way. Explore the full topic for our family&rsquo;s experience.</p>}
        {theme?<div className="center-row"><Link className="text-link" href="/best-deals-attraction-tickets">Compare park tickets &amp; pricing</Link></div>:null}
      </div>
    </div>:<p className="empty-state">New articles are on the way.</p>}
    <div className="center-row"><Link className="button" href={`/category/${category.slug}`}>Browse all {category.title} <span aria-hidden="true">→</span></Link></div>
  </section>;
}

export default function BlogPage() {
  const main = blogTopicSlugs.map(slug => categories.find(category => category.slug === slug)).filter((category): category is Category => Boolean(category));
  const theme=main.find(category=>category.slug==="themeparkguides");
  const other=main.filter(category=>category.slug!=="themeparkguides");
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
          <BlogTopicCards />
        </div>
      </section>
      {theme?<TopicPreview category={theme}/>:null}
      <StartHere />
      <MapSection />
      {other.map(category=><TopicPreview key={category.slug} category={category}/>)}
      <BeyondFlorida />
      <section className="section-wrap" aria-labelledby="focused-topics-heading">
        <div className="topic-footer">
          <h2 id="focused-topics-heading">Explore even more articles</h2>
          <p>Browse a complete topic or search our travel guide library.</p>
          <Link className="button" href="/search">Search articles</Link>
          <BlogTopicLinks mode="categories" includeFocused/>
        </div>
      </section>
    </>
  );
}

function BeyondFlorida() {
  const guides = ["best-things-to-do-in-savannah-georgia","best-things-to-do-in-foley-alabama","cruise-reviews-dining-on-carnivals-mardi-gras"]
    .map(getPost).filter((post):post is Post=>Boolean(post && (post.slug!=="best-things-to-do-in-foley-alabama" || post.reviewedDate)));
  const [feature,...more]=guides;
  if(!feature)return null;
  return <section className="section-wrap blog-topic-preview" aria-labelledby="beyond-florida-heading">
    <div className="section-heading split">
      <div><p className="eyebrow">Adventure doesn&rsquo;t stop at the state line</p><h2 id="beyond-florida-heading">Beyond Florida</h2><p>Road trips, Southern cities, Caribbean adventures and cruising with the kids.</p></div>
      <Link className="button" href="/videos#beyond-florida">See our Beyond Florida videos</Link>
    </div>
    <div className="blog-topic-grid">
      <div><p className="eyebrow topic-feature-label">Featured adventure</p><PostCard post={feature}/></div>
      <div><p className="eyebrow topic-feature-label">Explore more</p><ArticleList posts={more} compact/><div className="center-row"><Link className="text-link" href="/category/cruises">Browse cruise articles</Link></div></div>
    </div>
  </section>;
}

function BlogArticles() {
  const newest=newestFirst(posts).slice(0,5);
  const [feature,...more]=newest;
  if(!feature)return null;
  return <section className="section-wrap blog-topic-preview" aria-labelledby="latest-articles-heading">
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
    <p className="eyebrow topic-feature-label">More recent articles</p>
    <ArticleList posts={more} compact />
  </section>;
}

function MapSection() {
  return (
    <section className="map-section" id="map">
      <div className="section-wrap">
        <div className="section-heading on-dark">
          <p className="eyebrow">Florida, pin by pin</p>
          <h2 className="sticker sticker-md">Explore Florida articles by map</h2>
          <p>
            Every dot is somewhere we&rsquo;ve written up, from Pensacola to Key West. Tap one to see what to do there
            with kids.
          </p>
        </div>
        <FloridaMap places={places} />
      </div>
    </section>
  );
}

function StartHere() {
  const steps = (site.startHere as string[]).map((slug) => getPost(slug)).filter((post): post is Post => Boolean(post));

  if (!steps.length) {
    return null;
  }

  const [first, ...others] = steps;

  return (
    <section className="section-wrap start-here" id="planning-guides">
      <div className="section-heading">
        <p className="eyebrow">First Florida trip?</p>
        <h2>Read before visiting Florida</h2>
      </div>
      <div className="start-grid">
        <Link href={`/${first.slug}`} className="start-lead">
          <span className="start-lead-image">
            <Image src={first.image} alt="" fill sizes="(max-width: 900px) 100vw, 560px" />
            <span className="content-kind content-kind-article">Read article</span>
          </span>
          <span className="start-number">1</span>
          <h3>{first.title}</h3>
          <p>{first.excerpt}</p>
        </Link>
        <ol className="start-list" start={2}>
          {others.map((post, index) => (
            <li key={post.slug}>
              <Link href={`/${post.slug}`}>
                <span className="start-number">{index + 2}</span>
                <span>
                  <strong>{post.title}</strong>
                  <span>{post.excerpt}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

