import Image from "next/image";
import Link from "next/link";
import { TicketStrip } from "@/components/ticket-deals";
import { ArticleCover } from "@/components/article-cover";
import { CompactArchiveRoll } from "@/components/rolling-articles";
import { posts, site } from "@/lib/content";
import { getLatestVideos, thumbnail, type Video } from "@/lib/youtube";

// Refresh current video data and the published article roll on the existing hourly cadence.
export const revalidate = 3600;

export default async function Home() {
  const latest = await getLatestVideos();
  const feature = latest.find(video => !video.isShort);
  return (
    <>
      <Hero />
      <TicketStrip />
      <FreshVideos video={feature} />
      <BlogPreview />
      <Family />
      <WorkWithUs />
    </>
  );
}

function Hero() {
  const { hero } = site;

  return (
    <section className="hero hero-home-intro">
      <picture className="hero-plate">
        <source media="(max-width: 700px)" srcSet={hero.mobileImage} />
        <img src={hero.image} alt="" fetchPriority="high" />
      </picture>

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">{hero.eyebrow}</p>
          <h1 className="sticker">{hero.heading}</h1>
          <p className="hero-body">{hero.body}</p>
          <div className="hero-buttons">
            <Link className="button large" href={hero.primaryHref}>
              {hero.primaryText}
            </Link>
            <Link className="button large light" href={hero.secondaryHref}>
              <span className="play-glyph" aria-hidden="true" />
              {hero.secondaryText}
            </Link>
          </div>
        </div>


      </div>
    </section>
  );
}

function FreshVideos({ video }: { video?: Video }) {
  if (!video) return null;

  return (
    <section className="section-wrap recent-preview" aria-labelledby="recent-preview-heading">
      <div className="recent-preview-card">
        <Link href="/videos#latest" className="recent-preview-thumbnail" aria-label="Browse our latest videos">
          {/* eslint-disable-next-line @next/next/no-img-element -- YouTube poster, already sized */}
          <img src={thumbnail(video.id)} alt="" loading="lazy" decoding="async" />
          <span className="recent-preview-play" aria-hidden="true"><span className="play-glyph" /></span>
          <span className="content-kind content-kind-video">▶ BROWSE VIDEOS</span>
        </Link>
        <div className="recent-preview-copy">
          <p className="eyebrow">Straight from the channel</p>
          <h2 id="recent-preview-heading">What we&rsquo;ve been up to lately</h2>
          <p>Follow along with our newest family adventures, park visits and travel discoveries.</p>
          <p className="recent-preview-meta">Recently posted: <strong>{video.title}</strong></p>
          <Link className="button" href="/videos#latest">Browse recent videos <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}

function BlogPreview() {
  const [latest, ...others] = [...posts]
    .sort((a,b) => b.date.localeCompare(a.date) || b.id - a.id)
    .slice(0,3);
  if (!latest) return null;
  const recentSlugs = new Set([latest, ...others].map(post=>post.slug));
  const older = posts.filter(post=>!recentSlugs.has(post.slug) && Boolean(post.reviewedDate || post.videoId)).map(({slug,title,image})=>({slug,title,image}));

  return (
    <section className="section-wrap recent-preview" aria-labelledby="blog-preview-heading">
      <div className="section-heading split">
        <div>
          <p className="eyebrow">The AikenAdventures travel blog · {posts.length} guides</p>
          <h2 id="blog-preview-heading">Explore the travel blog</h2>
          <p>Family-tested guides, park tips and discoveries in Florida and beyond.</p>
        </div>
        <Link className="button" href="/blog">Browse all guides <span aria-hidden="true">→</span></Link>
      </div>
      <nav className="show-jump" aria-label="Jump to a travel blog section" style={{marginTop:0,marginBottom:"1.25rem"}}>
        <Link href="/blog#latest-articles-heading">Latest articles</Link>
        <Link href="/blog#rolling-articles-heading">From the archives</Link>
        <Link href="/blog#planning-guides">Plan your trip</Link>
        <Link href="/blog#beyond-florida-heading">Beyond Florida</Link>
        <Link href="/blog#theme-park-discoveries-heading">Disney &amp; theme parks</Link>
        <Link id="map" href="/blog#map">Florida map</Link>
        <Link href="/blog#article-topics-heading">Browse by topic</Link>
      </nav>
      <div className="recent-preview-card">
        <Link href={`/${latest.slug}`} className="recent-preview-thumbnail" aria-label={`Read article: ${latest.title}`}>
          <ArticleCover post={latest} sizes="(max-width: 680px) 100vw, 360px" />
          <span className="content-kind content-kind-article">Read article</span>
        </Link>
        <div className="recent-preview-copy">
          <p className="eyebrow">Just published</p>
          <h3>Latest articles</h3>
          <p className="recent-preview-meta">Just published: <Link href={`/${latest.slug}`}><strong>{latest.title}</strong></Link></p>
          <ul className="homepage-latest-links">
            {others.map(post => <li key={post.slug}><Link href={`/${post.slug}`}>{post.title}</Link></li>)}
          </ul>

        </div>
      </div>
      <CompactArchiveRoll candidates={older} />
    </section>
  );
}

function Family() {
  const { about, channel } = site;

  return (
    <section className="family">
      <div className="section-wrap family-inner">
        <div className="family-photo">
          <Image src={about.image} alt="Anthony and Alaina Aiken with their two children" width={900} height={900} sizes="(max-width: 900px) 80vw, 420px" />
        </div>
        <div className="family-copy">
          <p className="eyebrow">Meet the Aikens</p>
          <h2>{about.heading}</h2>
          <p>{about.body}</p>
          <div className="hero-buttons">
            <Link className="button" href={about.linkHref}>
              {about.linkText}
            </Link>
            <a className="text-link" href={`https://www.youtube.com/watch?v=${channel.originVideoId}`} rel="noopener noreferrer" target="_blank">
              Watch &ldquo;How YouTube Changed Our Lives&rdquo;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkWithUs() {
  const { workWithUs, channel } = site;

  return (
    <section className="section-wrap">
      <div className="partner-band">
        <div>
          <Image src="/images/palm-beach-family-ocean.webp" alt="The Aiken family looking out over the ocean together in Palm Beach, Florida" width={1500} height={1000} sizes="(max-width: 900px) 90vw, 610px" style={{width:"100%",height:"auto",display:"block",borderRadius:16,marginBottom:"1.5rem"}} />
          <p className="eyebrow">For brands and destinations</p>
          <h2>{workWithUs.heading}</h2>
          <p>{workWithUs.body}</p>
          <dl className="partner-stats">
            <div>
              <dt>video views</dt>
              <dd>{channel.totalViews}</dd>
            </div>
            <div>
              <dt>subscribers</dt>
              <dd>{channel.subscribers}</dd>
            </div>
            <div>
              <dt>videos</dt>
              <dd>{channel.videoCount}</dd>
            </div>
          </dl>
          <Link className="button large" href={workWithUs.linkHref}>
            {workWithUs.linkText}
          </Link>
        </div>
        <div className="partner-list">
          <p>Partnerships that inspire family adventures</p>
          <ul>
            {[
              {name:"Busch Gardens Tampa Bay", slug:"busch-gardens"},
              {name:"United Parks & Resorts · SeaWorld Orlando", slug:"united-parks-seaworld"},
              {name:"Shibumi Shade", slug:"shibumi-shade"},
              {name:"Daytona Beach Area CVB", slug:"daytona-beach"},
              {name:"Visit Panama City Beach", slug:"panama-city-beach"},
              {name:"Florida’s Historic Coast", slug:"floridas-historic-coast"},
              {name:"Edison & Ford Winter Estates", slug:"edison-ford"},
              {name:"Weeki Wachee Springs", slug:"weeki-wachee"},
              {name:"Walt Disney World Rentals (DVCReservations.com)", slug:"dvc-reservations"},
              {name:"DVC Rental Store", slug:"dvc-rental-store"},
            ].map((partner) => (
              <li key={partner.slug}><Link href={`/work-with-us/case-studies/${partner.slug}`} aria-label={`View ${partner.name} case study`}>{partner.name} <span aria-hidden="true">→</span></Link></li>
            ))}
          </ul>
          <Link className="text-link partner-all" href="/work-with-us">Explore all partnerships</Link>
        </div>
      </div>
    </section>
  );
}
