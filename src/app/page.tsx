import Image from "next/image";
import Link from "next/link";
import { TicketStrip } from "@/components/ticket-deals";
import { ArticleCover } from "@/components/article-cover";
import { CompactArchiveRoll } from "@/components/rolling-articles";
import { CompactVideoArchive } from "@/components/compact-video-archive";
import { ShowCards } from "@/components/show-cards";
import { ArticleList } from "@/components/blog-article-list";
import { BlogTopicCards } from "@/components/blog-topic-cards";
import { posts, site } from "@/lib/content";
import { getLatestVideos, getShows, thumbnail, type Video, type Show } from "@/lib/youtube";

// Refresh current video data and the published article roll on the existing hourly cadence.
export const revalidate = 3600;

export default async function Home() {
  const [latest, shows] = await Promise.all([getLatestVideos(),getShows()]);
  const feature = latest.find(video => !video.isShort);
  return (
    <>
      <Hero />
      <TicketStrip />
      <FreshVideos video={feature} latest={latest} shows={shows} />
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

function FreshVideos({ video, latest, shows }: { video?: Video; latest: Video[]; shows: Show[] }) {
  if (!video) return null;
  const recentIds=new Set(latest.map(entry=>entry.id));
  const past = new Map<string,{id:string;title:string;showSlug:string;showTitle:string;thumbnail:string}>();
  for(const show of shows)for(const entry of show.videos)if(!entry.isShort && !recentIds.has(entry.id) && !past.has(entry.id)) past.set(entry.id,{id:entry.id,title:entry.title,showSlug:show.slug,showTitle:show.title,thumbnail:thumbnail(entry.id)});

  return (
    <section className="section-wrap recent-preview" aria-labelledby="recent-preview-heading">
      <div className="homepage-video-panel">
      <div className="recent-preview-card homepage-video-feature">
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
        </div>
      </div>
      <CompactVideoArchive videos={[...past.values()]} />
      <div className="homepage-video-navigation">
        <Link className="button" href="/videos#latest">Browse recent videos <span aria-hidden="true">→</span></Link>
        <div className="shows homepage-showcase">
          <div className="section-heading">
            <p className="eyebrow">Find your next adventure</p>
            <h2>Binge by shows</h2>
            <p>Choose a series to browse and watch more of the adventures you love.</p>
          </div>
          <ShowCards shows={shows} shorts={latest.filter(entry=>entry.isShort)} homepage />
        </div>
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
      <div className="homepage-article-panel">
      <div className="recent-preview-card homepage-article-feature">
        <Link href={`/${latest.slug}`} className="recent-preview-thumbnail" aria-label={`Read article: ${latest.title}`}>
          <ArticleCover post={latest} sizes="(max-width: 680px) 100vw, 360px" />
          <span className="content-kind content-kind-article">Read article</span>
        </Link>
        <div className="recent-preview-copy">
          <p className="eyebrow">The AikenAdventures travel blog · {posts.length} guides</p>
          <h2 id="blog-preview-heading">Latest articles</h2>
          <p className="recent-preview-meta">Just published: <Link href={`/${latest.slug}`}><strong>{latest.title}</strong></Link></p>
          <ArticleList posts={others} compact />

        </div>
      </div>
      <CompactArchiveRoll candidates={older} showLink={false} />
      <div className="homepage-article-navigation" id="map">
        <Link className="button" href="/blog">Browse the travel blog <span aria-hidden="true">→</span></Link>
        <div className="shows homepage-showcase">
          <div className="section-heading">
            <p className="eyebrow">Find your next adventure</p>
            <h2>Explore by type of article</h2>
            <p>Choose a topic and discover more family-tested guides and stories.</p>
          </div>
          <BlogTopicCards />
        </div>
      </div>
      </div>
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
