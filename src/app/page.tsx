import Image from "next/image";
import Link from "next/link";
import { categories, posts, site } from "@/lib/content";
import { PostCard } from "@/components/post-card";

const RECENT_COUNT = 12;

export default function Home() {
  const recent = posts.slice(0, RECENT_COUNT);

  return (
    <>
      <Hero />
      <Intro />
      <FeaturedCategories />

      <div className="section-wrap home-grid">
        <div>
          <div className="section-heading">
            <p className="eyebrow">Recent posts</p>
            <h2>Fresh from the road</h2>
          </div>

          <div className="card-grid card-grid-two">
            {recent.map((post, index) => (
              <PostCard key={post.slug} post={post} priority={index < 2} />
            ))}
          </div>

          <div className="center-row">
            <Link className="button" href="/blog">
              View all {posts.length} guides
            </Link>
          </div>
        </div>

        <Sidebar />
      </div>
    </>
  );
}

function Hero() {
  return (
    <section className="hero">
      <picture>
        <source media="(max-width: 640px)" srcSet={site.hero.mobileImage} width={480} height={400} />
        <img src={site.hero.desktopImage} alt={site.tagline} width={1200} height={400} fetchPriority="high" />
      </picture>
      <div className="hero-action">
        <a className="button large" href={site.hero.buttonUrl} rel="noopener noreferrer" target="_blank">
          {site.hero.buttonText}
        </a>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="intro-band">
      <div className="section-wrap intro-band-inner">
        <div className="intro-copy">
          <p className="eyebrow">{site.intro.eyebrow}</p>
          <h1>{site.intro.heading}</h1>
          <p>{site.intro.body}</p>
        </div>
        <ul className="intro-highlights">
          {site.intro.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * The tile artwork already carries its own lettering, so the link name lives in
 * aria-label rather than a caption printed on top of the words in the image.
 */
function FeaturedCategories() {
  return (
    <section className="section-wrap" aria-label="Browse by guide type">
      <div className="tile-grid">
        {site.featuredTiles.map((tile) => (
          <Link key={tile.title} href={tile.href} className="tile" aria-label={tile.title}>
            <Image src={tile.image} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 380px" />
          </Link>
        ))}
      </div>
    </section>
  );
}

function Sidebar() {
  return (
    <aside className="sidebar">
      <section className="panel">
        <Image src={site.about.image} alt="The Aiken family" width={500} height={500} className="panel-image" />
        <h2>{site.about.heading}</h2>
        <p>{site.about.body}</p>
        <Link className="button reverse" href={site.about.linkHref}>
          {site.about.linkText}
        </Link>
      </section>

      <section className="panel">
        <h2>Follow along</h2>
        <div className="social-links">
          {site.socials.map((social) => (
            <a key={social.label} href={social.href} aria-label={social.label} rel="noopener noreferrer" target="_blank">
              <Image src={social.image} alt="" width={44} height={44} />
            </a>
          ))}
        </div>
      </section>

      <section className="panel panel-links">
        <h2>Explore guides</h2>
        {categories.map((category) => (
          <Link key={category.slug} href={`/category/${category.slug}`}>
            {category.title}
            <span>{category.count}</span>
          </Link>
        ))}
      </section>
    </aside>
  );
}
