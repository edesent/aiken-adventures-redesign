import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { categories, posts, site, type Category } from "@/lib/content";

export const metadata: Metadata = {
  title: "Article Categories",
  description: `Browse ${site.name} family travel guides and stories by topic.`,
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
          <p className="archive-description">Find inspiration and practical advice for your next family adventure. Choose a topic below to find the guides and stories that interest you.</p>
          <p className="archive-count">{posts.length} articles</p>
        </div>
      </header>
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
          <Link className="text-link" href="/#map">Explore destinations on the map</Link>
          {" · "}
          <Link className="text-link" href="/search">Search for an article</Link>
        </div>
      </section>
    </>
  );
}
