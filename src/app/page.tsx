import Image from "next/image";
import Link from "next/link";
import { categories, formatDate, getCategoryTitle, posts, site } from "@/lib/content";

type HomeProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const query = (await searchParams).q?.trim().toLowerCase() ?? "";
  const visiblePosts = query
    ? posts.filter((post) =>
        [post.title, post.excerpt, getCategoryTitle(post.category)]
          .join(" ")
          .toLowerCase()
          .includes(query),
      )
    : posts;

  return (
    <main>
      <SiteHeader />
      <Hero />
      <IntroBand />
      <FeaturedCategories />
      <section className="page-grid section-wrap">
        <div className="content-column">
          <SectionTitle eyebrow="Recent Posts" title={query ? `Search: ${query}` : "Recent Posts"} />
          <div className="post-list">
            {visiblePosts.map((post) => (
              <PostPreview key={post.slug} post={post} />
            ))}
          </div>
        </div>
        <Sidebar />
      </section>
      <SiteFooter />
    </main>
  );
}

function IntroBand() {
  return (
    <section className="intro-band">
      <div className="intro-band-copy">
        <p>{site.intro.eyebrow}</p>
        <h1>{site.intro.heading}</h1>
        <span>{site.intro.body}</span>
      </div>
      <div className="intro-highlights" aria-label="Featured guide types">
        {site.intro.highlights.map((highlight) => (
          <span key={highlight}>{highlight}</span>
        ))}
      </div>
    </section>
  );
}

function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="menu-word" aria-label="Open menu">
          Menu
        </Link>
        <Link href="/" className="logo-link" aria-label={`${site.name} home`}>
          <Image src={site.logo} alt={site.name} width={360} height={180} priority />
        </Link>
        <form className="search-form" action="/">
          <label htmlFor="site-search">Search</label>
          <input id="site-search" name="q" type="search" placeholder="Search ..." />
        </form>
      </div>
      <nav className="main-nav" aria-label="Main navigation">
        {site.navigation.map((item) => (
          <Link key={item.label} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" aria-label="AikenAdventures featured video">
      <picture>
        <source media="(max-width: 640px)" srcSet={site.hero.mobileImage} />
        <img src={site.hero.desktopImage} alt="" />
      </picture>
      <div className="hero-action">
        <a className="button large" href={site.hero.buttonUrl}>
          {site.hero.buttonText}
        </a>
      </div>
    </section>
  );
}

function FeaturedCategories() {
  return (
    <section className="category-grid" aria-label="Featured travel categories">
      {categories.slice(0, 6).map((category) => (
        <Link key={category.slug} href={`/category/${category.slug}`} className="category-card">
          <Image src={category.image} alt="" fill sizes="(max-width: 820px) 100vw, 33vw" />
          <span>{category.title}</span>
        </Link>
      ))}
    </section>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="section-title">
      <p>{eyebrow}</p>
      <h1>{title}</h1>
    </div>
  );
}

function PostPreview({ post }: { post: (typeof posts)[number] }) {
  return (
    <article className="post-preview">
      <Link href={`/posts/${post.slug}`} className="post-image" aria-label={post.title}>
        <Image src={post.image} alt="" fill sizes="(max-width: 720px) 100vw, 220px" />
      </Link>
      <div className="post-copy">
        <div className="post-meta">
          <span>{formatDate(post.date)}</span>
          <span>{getCategoryTitle(post.category)}</span>
        </div>
        <h2>
          <Link href={`/posts/${post.slug}`}>{post.title}</Link>
        </h2>
        <p>{post.excerpt}</p>
        <Link className="button reverse" href={`/posts/${post.slug}`}>
          View Post
        </Link>
      </div>
    </article>
  );
}

function Sidebar() {
  return (
    <aside id="about" className="sidebar">
      <section className="about-panel">
        <Image src={site.about.image} alt="The Aiken family" width={500} height={500} />
        <h2>{site.about.heading}</h2>
        <p>{site.about.body}</p>
      </section>
      <section className="follow-panel">
        <h2>Follow along</h2>
        <div className="social-links">
          {site.socials.map((social) => (
            <a key={social.label} href={social.href} aria-label={social.label}>
              <Image src={social.image} alt="" width={50} height={50} />
            </a>
          ))}
        </div>
      </section>
      <section className="guide-panel">
        <h2>Explore guides</h2>
        {categories.map((category) => (
          <Link key={category.slug} href={`/category/${category.slug}`}>
            {category.title}
          </Link>
        ))}
      </section>
    </aside>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <Image src={site.logo} alt={site.name} width={240} height={120} />
      <p>{site.tagline}</p>
      <nav aria-label="Footer navigation">
        {site.footerLinks.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
