import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PostCard } from "@/components/post-card";
import { RollingArticles } from "@/components/rolling-articles";
import { FloridaMap } from "@/components/florida-map";
import { VideoCard } from "@/components/video-card";
import { places } from "@/lib/places";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { categories, getPost, posts, site, type Category, type Post } from "@/lib/content";

export const metadata: Metadata = {
  title: "Travel Blog & Family Guides",
  description: `Explore ${site.name} family travel articles, newest guides, destinations, theme parks, and Florida travel map.`,
  alternates: { canonical: "/blog" },
};

const mainTopics = ["floridaguides", "themeparkguides", "toddlertravel", "cruises", "family-adventures", "content-creation"];
const topicDescriptions: Record<string,string> = {
  floridaguides: "City guides, beaches, attractions, restaurants and hidden gems in Florida and beyond.",
  themeparkguides: "Family-tested guides to Disney, Universal, LEGOLAND, SeaWorld and more.",
  toddlertravel: "Make adventures with babies and little ones easier: packing, park days, road trips and more.",
  cruises: "Ships, excursions, dining and family cruise adventures.",
  "family-adventures": "Family stories, traditions, shopping, hair, clothes and everyday life.",
  "content-creation": "What we have learned about filming, editing, storytelling and the business of YouTube.",
  disneywithtoddlers: "Our Disney World advice for families with toddlers, preschoolers and small children.",
  "packing-lists": "Family-tested packing essentials for theme parks, beaches, cruises and more.",
};

function CategoryCard({ category }: { category: Category }) {
  return (
    <article className="ticket-card">
      <div className="ticket-card-body">
        <p className="eyebrow">
          {category.count === 0 ? "New articles coming soon" : `${category.count} ${category.count === 1 ? "article" : "articles"}`}
        </p>
        <h3><Link href={`/category/${category.slug}`}>{category.title}</Link></h3>
        <p>{topicDescriptions[category.slug] || category.description}</p>
        <Link className="button deal-primary" href={`/category/${category.slug}`} aria-label={`Browse ${category.title} articles`}>Explore articles <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}

export default function BlogPage() {
  const main = mainTopics.map(slug => categories.find(category => category.slug === slug)).filter((category): category is Category => Boolean(category));
  const focused = categories.filter(category => !mainTopics.includes(category.slug));

  return (
    <>
      <header className="archive-header">
        <div className="section-wrap archive-header-inner">
          <Breadcrumbs trail={[{ label: "Article categories" }]} />
          <p className="eyebrow">Written guides &amp; stories</p>
          <h1 className="sticker sticker-md">Explore our articles</h1>
          <p className="archive-description">Find inspiration and firsthand advice for your next family adventure. Discover our latest guides, explore destinations on the Florida map, or browse your favorite topic.</p>
          <p className="archive-count">{posts.length} articles</p>
          <nav className="show-jump" aria-label="Explore articles">
            <a href="#latest-articles-heading">Latest articles</a>
            <a href="#rolling-articles-heading">From the archives</a>
            <a href="#beyond-florida-heading">Beyond Florida</a>
            <a href="#theme-park-discoveries-heading">Theme parks</a>
            <a href="#map">Florida map</a>
            <a href="#article-topics-heading">Browse by topic</a>
          </nav>
        </div>
      </header>
      <BlogArticles />
      <StartHere />
      <BeyondFlorida />
      <ThemeParkDiscoveries />
      <MapSection />
      <section className="section-wrap" aria-labelledby="article-topics-heading">
        <div className="section-heading">
          <h2 id="article-topics-heading">Browse by topic</h2>
        </div>
        <div className="ticket-grid">
          {main.map(category => <CategoryCard key={category.slug} category={category} />)}
        </div>
        {focused.length ? (
          <>
            <div className="section-heading" style={{marginTop: "3rem"}}>
              <h2>More focused guides</h2>
              <p>Find specific advice within our travel topics.</p>
            </div>
            <div className="ticket-grid">
              {focused.map(category => <CategoryCard key={category.slug} category={category} />)}
            </div>
          </>
        ) : null}
        <div className="center-row">
          <Link className="text-link" href="#map">Explore destinations on the map</Link>
          {" · "}
          <Link className="text-link" href="/search">Search for an article</Link>
        </div>
      </section>
    </>
  );
}

function BeyondFlorida() {
  const guides = [
    "best-things-to-do-in-savannah-georgia",
    "cruise-reviews-dining-on-carnivals-mardi-gras",
  ].map(getPost).filter((post): post is Post => Boolean(post));

  return (
    <section className="section-wrap" aria-labelledby="beyond-florida-heading">
      <div className="section-heading split">
        <div>
          <p className="eyebrow">Adventure doesn't stop at the state line</p>
          <h2 id="beyond-florida-heading">Beyond Florida</h2>
          <p>Road trips, Southern cities, Caribbean adventures and cruising with the kids.</p>
        </div>
        <Link className="text-link" href="/category/cruises">Explore cruise guides</Link>
      </div>
      <div className="card-grid">
        {guides.map(post => <PostCard key={post.slug} post={post} />)}
        <VideoCard
          id="Hi9JTT45huU"
          title="Our family adventure in Ocho Rios, Jamaica"
          meta="Caribbean cruise excursions · Jamaica"
        />
      </div>
    </section>
  );
}

function ThemeParkDiscoveries() {
  const guides = [
    "magic-kingdom-with-a-toddler-best-rides-and-tips",
    "genius-tips-for-visiting-legoland-florida-with-kids",
    "peppa-pig-theme-park-with-a-preschooler",
  ].map(getPost).filter((post): post is Post => Boolean(post));

  return (
    <section className="section-wrap" aria-labelledby="theme-park-discoveries-heading">
      <div className="section-heading split">
        <div>
          <p className="eyebrow">Family-tested attractions and park tips</p>
          <h2 id="theme-park-discoveries-heading">Disney &amp; Florida theme parks</h2>
          <p>Plan magical park days, discover family-friendly attractions, and find the rides and experiences that work for your children.</p>
        </div>
        <Link className="text-link" href="/category/themeparkguides">Explore theme park guides</Link>
      </div>
      <div className="card-grid">
        {guides.map(post => <PostCard key={post.slug} post={post} />)}
      </div>
      <div className="center-row"><Link className="button" href="/best-deals-attraction-tickets">Compare park tickets &amp; pricing</Link></div>
    </section>
  );
}

function BlogArticles() {
  // Date means publication date, not the date an older guide was corrected.
  // Resolve same-day publications by the newest article ID.
  const newest = [...posts]
    .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)
    .slice(0, 3);
  const newestSlugs = new Set(newest.map(post => post.slug));
  // Promote articles already reviewed or built from verified video transcripts.
  // As the editorial audit advances, the rotating archive grows automatically.
  const older = posts.filter(post =>
    !newestSlugs.has(post.slug) && Boolean(post.reviewedDate || post.videoId)
  );

  if (!newest.length) return null;

  return (
    <>
      <section className="section-wrap" aria-labelledby="latest-articles-heading">
        <div className="section-heading split">
          <div>
            <p className="eyebrow">Just published</p>
            <h2 id="latest-articles-heading">Latest articles</h2>
            <p>Our newest written guides, family experiences and travel discoveries.</p>
          </div>
          <Link className="text-link" href="/search">Search articles</Link>
        </div>
        <div className="card-grid">
          {newest.map(post => <PostCard key={post.slug} post={post} />)}
        </div>
      </section>
      <RollingArticles candidates={older.map(post => ({
        slug: post.slug,
        card: <PostCard post={post} />,
      }))} />
    </>
  );
}

function MapSection() {
  return (
    <section className="map-section" id="map">
      <div className="section-wrap">
        <div className="section-heading on-dark">
          <p className="eyebrow">Florida, pin by pin</p>
          <h2 className="sticker sticker-md">Pick a spot on the map</h2>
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
        <h2>Read these before you book anything</h2>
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

