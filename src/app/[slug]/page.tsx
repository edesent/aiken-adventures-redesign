import { DisneyParkMatcher } from "@/components/disney-park-matcher";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DiscoveryCarousels } from "@/components/article-hub-footer";
import { ArticleBody } from "@/components/article-body";
import { ArticleCover } from "@/components/article-cover";
import { EditorialAd } from "@/components/editorial-ad";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PostCard } from "@/components/post-card";
import { Stay22HotelMap } from "@/components/stay22-hotel-map";
import { GoodNeighborHotelDirectory } from "@/components/good-neighbor-hotel-directory";
import { CityDealWidget } from "@/components/city-deal-widget";
import { cityDealsForPost } from "@/lib/city-deals";
import { destinationsForStay, stay22HotelRecommendations } from "@/lib/stay22";
import { TicketPrompt, TicketStrip } from "@/components/ticket-deals";
import { dealForTitle } from "@/lib/deals";
import { articleToc, articleVideoIds, readingMinutes } from "@/lib/article";
import { FLORIDA_PATH, FLORIDA_VIEWBOX } from "@/lib/florida-shape";
import { getNearbyGuides, getPlaceForPost, regionLabel } from "@/lib/places";
import {
  formatDate,
  getCategoryTitle,
  getPage,
  getPost,
  getRelatedPosts,
  getTagTitle,
  pages,
  posts,
  site,
  type Page,
  type Post,
} from "@/lib/content";

type EntryPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  /* These two have their own purpose-built routes. */
  const custom = new Set(["best-deals-attraction-tickets", "work-with-us", "contact"]);
  return [...posts, ...pages].filter((entry) => !custom.has(entry.slug)).map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: EntryPageProps): Promise<Metadata> {
  const slug = (await params).slug;
  const entry = getPost(slug) ?? getPage(slug);

  if (!entry) {
    return {};
  }

  const description = entry.excerpt || site.tagline;
  const post = getPost(slug);
  const originalAuthor = post?.originalAuthor;
  // Use a versioned, purpose-built 1200×630 JPEG on all article share cards.
  // Changing the featured image or modifying the article refreshes its card URL.
  const coverVersion = Array.from(entry.image ?? "").reduce((hash, char) => (Math.imul(hash, 31) + char.charCodeAt(0)) | 0, 0) >>> 0;
  const imageUrl = post
    ? new URL(`/share-image/${slug}?v=${encodeURIComponent(entry.modified)}-${coverVersion.toString(36)}`, site.url).href
    : new URL(entry.image || "/og.png", site.url).href;
  const images = post
    ? [{ url: imageUrl, width: 1200, height: 630, type: "image/jpeg", alt: entry.title }]
    : [{ url: imageUrl, alt: entry.title }];

  return {
    title: entry.title,
    description,
    authors: originalAuthor ? [{ name: originalAuthor }] : undefined,
    alternates: { canonical: `/${slug}` },
    openGraph: {
      type: "article",
      authors: originalAuthor ? [originalAuthor] : undefined,
      title: entry.title,
      siteName: site.name,
      url: new URL(`/${slug}`, site.url).href,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description,
      images: [{ url: imageUrl, alt: entry.title }],
    },
  };
}

export default async function EntryPage({ params }: EntryPageProps) {
  const slug = (await params).slug;
  const post = getPost(slug);

  if (post) {
    return <PostArticle post={post} />;
  }

  const page = getPage(slug);

  if (page) {
    return <ContentPage page={page} />;
  }

  notFound();
}

function PostArticle({ post }: { post: Post }) {
  const related = getRelatedPosts(post, 2);
  const category = getCategoryTitle(post.category);
  const toc = articleToc(post.contentHtml);
  const videoCount = articleVideoIds(post.contentHtml).length;
  const place = getPlaceForPost(post.slug);
  const nearby = getNearbyGuides(post.slug);
  const park = dealForTitle(post.title);
  const cityDealGroups = cityDealsForPost(post);
  const stayDestinations = ["content-creation","packing-lists"].includes(post.category) ? [] : destinationsForStay(post.slug,post.placeNames,post.category);

  return (
    <article className="post">
      <header className="post-header">
        <div className="section-wrap post-header-inner">
          <div className="post-header-copy">
            <Breadcrumbs trail={[{ label: category, href: `/category/${post.category}` }, { label: post.title }]} />
            <Link className="chip" href={`/category/${post.category}`}>
              {category}
            </Link>
            <h1>{post.title}</h1>
            {post.originalAuthor ? (
              <p className="meta-line">
                <span>Originally written by <strong>{post.originalAuthor}</strong></span>
                {post.reviewedDate ? <span>Updated by AikenAdventures</span> : null}
              </p>
            ) : null}
            <p className="meta-line">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>{readingMinutes(post.contentHtml)} min read</span>
              {videoCount ? (
                <span>
                  {videoCount} {videoCount === 1 ? "video" : "videos"} inside
                </span>
              ) : null}
            </p>
          </div>
          <div className="post-hero">
            <ArticleCover post={post} sizes="(max-width: 1000px) 100vw, 620px" priority />
          </div>
        </div>
      </header>

      <div className="section-wrap post-layout">
        {/* The imported excerpt is the article's own opening paragraph, so it is
            deliberately not repeated here as a lead. */}
        <div className="post-body">
          {post.slug==="which-is-the-best-disney-world-park"?<DisneyParkMatcher/>:null}
          <ArticleBody html={post.contentHtml} compact={{slug:post.slug,excerpt:post.excerpt}} />
          {cityDealGroups.length ? <CityDealWidget groups={cityDealGroups}/> : null}
          {post.slug==="disney-world-good-neighbor-hotels-guide"?<GoodNeighborHotelDirectory/>:stayDestinations.length ? <Stay22HotelMap key={post.slug} destinations={stayDestinations} campaign={post.slug} hotels={stay22HotelRecommendations[post.slug]}/> : null}

          {post.tags.length ? (
            <div className="tag-row">
              <h2>Tagged</h2>
              <div>
                {post.tags.map((tag) => (
                  <Link key={tag} href={`/tag/${tag}`}>
                    {getTagTitle(tag)}
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

        </div>

        <aside className="post-aside">
          <TicketPrompt park={park} />
          {toc.length > 1 ? (
            <nav className="aside-card toc" aria-label="In this guide">
              <h2>In this guide</h2>
              <ol>
                {toc.map((entry) => (
                  <li key={entry.id}>
                    <a href={`#${entry.id}`}>{entry.label}</a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          {place ? (
            <div className="aside-card locator">
              <h2>Where this is</h2>
              <svg viewBox={`-14 -6 ${FLORIDA_VIEWBOX.width + 28} ${FLORIDA_VIEWBOX.height + 20}`} aria-hidden="true">
                <path className="fmap-land" d={FLORIDA_PATH} />
                <circle className="fmap-ring" cx={place.x} cy={place.y} r={30} />
                <circle className="fmap-dot" cx={place.x} cy={place.y} r={15} />
              </svg>
              <p>
                <strong>{place.name}</strong>
                {regionLabel(place.region)}
              </p>
              {nearby.length ? (
                <>
                  <h3>Close by</h3>
                  <ul>
                    {nearby.map(({ place: neighbour, guide }) => (
                      <li key={guide.slug}>
                        <Link href={`/${guide.slug}`}>{neighbour.name}</Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
              <Link className="text-link" href="/florida#map">
                Open the full map
              </Link>
            </div>
          ) : null}

        </aside>
      </div>

      {/* One labeled display ad on substantial travel editorials, never functional tools or pricing guides. */}
      {["floridaguides", "themeparkguides", "toddlertravel", "cruises", "family-adventures"].includes(post.category) && readingMinutes(post.contentHtml) >= 3 && !/pricing-guide|price-comparison|which-is-the-best-disney-world-park|discount-ticket|ticket-pric/.test(post.slug) ? <EditorialAd key={post.slug} /> : null}

      <div className="article-discovery-footer" aria-label="Plan and discover more adventures">
        {related.length ? (
          <section className="article-recommendations-section" aria-labelledby="related-articles-heading">
            <div className="section-wrap related">
              <div className="section-heading">
                <p className="eyebrow">Picked for your next adventure</p>
                <h2 id="related-articles-heading">You may also enjoy</h2>
                <p>Two more ideas inspired by what you just read.</p>
              </div>
              <div className="card-grid post-recommendations">
                {related.map((entry) => (
                  <PostCard key={entry.slug} post={entry} />
                ))}
              </div>
            </div>
          </section>
        ) : null}
        <TicketStrip variant="article" />
        <DiscoveryCarousels first="articles" context="post" />
      </div>
    </article>
  );
}

function ContentPage({ page }: { page: Page }) {
  return (
    <article className="post">
      <header className="archive-header">
        <div className="section-wrap archive-header-inner">
          <Breadcrumbs trail={[{ label: page.title }]} />
          <h1 className="sticker sticker-md">{page.title}</h1>
        </div>
      </header>
      {page.slug === "about-us" ? (
        <div className="section-wrap about-lead">
          <Image src={site.about.image} alt="Anthony and Alaina Aiken with their two children" width={900} height={900} sizes="(max-width: 800px) 70vw, 340px" priority />
          <dl>
            <div>
              <dt>Filming since</dt>
              <dd>{site.channel.since}</dd>
            </div>
            <div>
              <dt>Videos</dt>
              <dd>{site.channel.videoCount}</dd>
            </div>
            <div>
              <dt>Subscribers</dt>
              <dd>{site.channel.subscribers}</dd>
            </div>
          </dl>
        </div>
      ) : null}
      <div className="post-body post-body-solo">
        <ArticleBody html={page.contentHtml} storySliders={page.slug === "about-us"} />
        {page.slug === "privacy-policy" ? <section><h2>Advertising and privacy choices</h2><p>Some of our travel articles display advertising through Google AdSense. Google and participating ad technology providers may use cookies, web beacons, IP addresses and other identifiers to deliver and measure ads, prevent fraud, and, where permitted and consented to, personalize ads. Learn <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">how Google uses information from sites that use its services</a> and review <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">Google ad preferences</a>. In applicable regions, the Google privacy and cookie settings or Do Not Sell or Share My Personal Information link on pages with advertising allows visitors to manage, withdraw or opt out of the applicable data uses. Our separate analytics choice remains voluntary.</p></section> : null}
        {page.slug==="privacy-policy"?<section><h2>Optional hotel maps and booking links</h2><p>Our destination guides offer optional hotel and vacation rental maps powered by Stay22. The embedded map connects to Stay22 only when you choose to show it. Stay22 and booking providers may process technical information, destination and search details, and referral or cookie information according to their own policies. We may receive a commission on eligible bookings. You may use our guides without opening the map or following booking links. Read <a href="https://www.stay22.com/privacy" target="_blank" rel="noopener noreferrer">Stay22’s privacy policy</a> for more information.</p></section>:null}
      </div>
      {page.slug === "florida-attractions-pricing-guides" ? <DiscoveryCarousels first="videos"/> : null}
    </article>
  );
}
