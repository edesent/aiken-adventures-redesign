import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { FloridaMap } from "@/components/florida-map";
import { HubVideoCollections } from "@/components/hub-video-collections";
import { places } from "@/lib/places";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ArticleList, TopicFooter, newestFirst } from "@/components/blog-article-list";
import { getPost, getPostsByCategory, site, type Post } from "@/lib/content";

export const metadata: Metadata = {
  title: "Florida Travel Hub | Family Travel Guides",
  description: "Plan your next Florida family vacation with firsthand guides, city-by-city discoveries, theme park tips and an interactive Florida article map.",
  alternates: { canonical: "/florida" },
};

const beyondFlorida = new Set(["best-things-to-do-in-savannah-georgia","best-things-to-do-in-foley-alabama","cruise-reviews-dining-on-carnivals-mardi-gras"]);

export default function FloridaHub() {
  const mapped=places.flatMap(place=>place.guides.map(guide=>getPost(guide.slug))).filter((post):post is Post=>Boolean(post));
  const planning=(site.startHere as string[]).map(getPost).filter((post):post is Post=>Boolean(post));
  const guides=newestFirst([...new Map([...getPostsByCategory("floridaguides"),...getPostsByCategory("themeparkguides"),...mapped,...planning].filter(post=>!beyondFlorida.has(post.slug)).map(post=>[post.slug,post])).values()]);
  return <>
    <header className="archive-header">
      <div className="section-wrap archive-header-inner">
        <Breadcrumbs trail={[{label:"Travel blog",href:"/blog"},{label:"Florida travel hub"}]} />
        <p className="eyebrow">Our home state, explored with kids</p>
        <h1 className="sticker sticker-md">Florida Destination Guides</h1>
        <p className="archive-description">Plan a family vacation, discover a new city or find an adventure on our Florida map.</p>
        <p className="archive-count">{guides.length} Florida travel guides</p>
        <nav className="show-jump" aria-label="Explore Florida">
          <a href="#planning-guides">Read before visiting Florida</a>
          <a href="#map">Florida article map</a>
          <a href="#florida-articles">All Florida articles</a>
        </nav>
      </div>
    </header>
    <StartHere />
    <MapSection />
    <section className="section-wrap"><HubVideoCollections topic="florida"/></section>
    <section className="section-wrap" id="florida-articles">
      <div className="section-heading">
        <p className="eyebrow">Find your next family adventure</p>
        <h2>All Florida articles</h2>
        <p>From theme parks and beaches to small towns, resorts and attractions.</p>
      </div>
      <ArticleList posts={guides} />
    </section>
    <TopicFooter currentSlug="florida" />
  </>;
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

