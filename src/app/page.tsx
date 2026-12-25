import Image from "next/image";
import Link from "next/link";
import { FloridaMap } from "@/components/florida-map";
import { PostCard } from "@/components/post-card";
import { TicketStrip } from "@/components/ticket-deals";
import { VideoCard } from "@/components/video-card";
import { getCategory, getPost, posts, site, type Post } from "@/lib/content";
import { places } from "@/lib/places";
import { formatViews, getLatestVideos, getShows, thumbnail, timeAgo, type Show, type Video } from "@/lib/youtube";

export default async function Home() {
  const [latest, shows] = await Promise.all([getLatestVideos(), getShows()]);
  const longForm = latest.filter((video) => !video.isShort);
  const [feature, ...rest] = longForm;

  return (
    <>
      <Hero feature={feature} />
      <Stats />
      <TicketStrip />
      <FreshVideos videos={rest.slice(0, 6)} />
      <TripTypes />
      <MapSection />
      <WorkWithUs />
      <StartHere />
      <Shows shows={shows} />
      <Family />
      <WrittenGuides />
    </>
  );
}

function Hero({ feature }: { feature?: Video }) {
  const { hero } = site;

  return (
    <section className="hero">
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

        {feature ? (
          <div className="hero-feature">
            <VideoCard
              id={feature.id}
              title={feature.title}
              meta={`${timeAgo(feature.published)} on YouTube`}
              flag="Newest video"
              variant="feature"
              eager
            />
            <Link href="/about-us" className="hero-family">
              <Image src={site.about.image} alt="The Aiken family" width={220} height={220} priority />
              <span>Hi, we&rsquo;re the Aikens!</span>
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function Stats() {
  const { channel } = site;
  const stats = [
    { value: channel.totalViews, label: "video views" },
    { value: channel.subscribers, label: "YouTube subscribers" },
    { value: channel.videoCount, label: `videos since ${channel.since}` },
    { value: String(posts.length), label: "written guides" },
  ];

  return (
    <section className="stats" aria-label="AikenAdventures in numbers">
      <dl className="section-wrap stats-inner">
        {stats.map((stat) => (
          <div key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function FreshVideos({ videos }: { videos: Video[] }) {
  if (!videos.length) {
    return null;
  }

  return (
    <section className="section-wrap">
      <div className="section-heading split">
        <div>
          <p className="eyebrow">Straight from the channel</p>
          <h2>What we&rsquo;ve been up to lately</h2>
        </div>
        <Link className="text-link" href="/videos">
          All videos and shows
        </Link>
      </div>
      <div className="video-grid">
        {videos.map((video) => (
          <VideoCard
            key={video.id}
            id={video.id}
            title={video.title}
            meta={`${timeAgo(video.published)} · ${formatViews(video.views)}`}
          />
        ))}
      </div>
    </section>
  );
}

/**
 * The tile artwork already carries its own lettering, so the link name lives in
 * aria-label rather than a caption printed on top of the words in the image.
 */
function TripTypes() {
  const topics=[
    {slug:"floridaguides",heading:"Destination guides",description:"Cities, restaurants, beaches, hidden gems and places to explore."},
    {slug:"themeparkguides",heading:"Theme parks",description:"Disney, Universal, LEGOLAND, SeaWorld and more."},
    {slug:"toddlertravel",heading:"Family travel tips",description:"Practical advice for babies and kids, budgets and packing."},
    {slug:"cruises",heading:"Cruises",description:"Ships, excursions, food and family cruise adventures."},
    {slug:"family-adventures",heading:"Family adventures",description:"Our family traditions, vlogs and stories behind the trip."},
  ];
  return (
    <section className="trip-types" aria-labelledby="trip-types-heading">
      <div className="section-wrap">
        <div className="section-heading center">
          <p className="eyebrow">Written guides &amp; stories</p>
          <h2 id="trip-types-heading">What kind of adventure are you planning?</h2>
          <p>Browse our stories by topic, or choose your destination on the map below.</p>
        </div>
        <div className="ticket-grid">
          {topics.map(topic=>{
            const category=getCategory(topic.slug);
            return category ? <article className="ticket-card" key={topic.slug}><div className="ticket-card-body">
              <p className="eyebrow">{category.count} {category.count===1?"article":"articles"}</p>
              <h3><Link href={`/category/${topic.slug}`}>{topic.heading}</Link></h3>
              <p>{topic.description}</p>
              <Link className="button deal-primary" href={`/category/${topic.slug}`}>Explore articles</Link>
            </div></article> : null;
          })}
          <article className="ticket-card"><div className="ticket-card-body">
            <p className="eyebrow">Plan and save</p><h3><Link href="/best-deals-attraction-tickets">Tickets &amp; pricing</Link></h3>
            <p>Compare current prices and options for Florida attractions.</p>
            <Link className="button deal-primary" href="/best-deals-attraction-tickets">Compare tickets</Link>
          </div></article>
        </div>
        <div className="center-row"><Link className="text-link" href="/blog">Browse every article</Link></div>
      </div>
    </section>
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
    <section className="section-wrap start-here">
      <div className="section-heading">
        <p className="eyebrow">First Florida trip?</p>
        <h2>Read these before you book anything</h2>
      </div>
      <div className="start-grid">
        <Link href={`/${first.slug}`} className="start-lead">
          <span className="start-lead-image">
            <Image src={first.image} alt="" fill sizes="(max-width: 900px) 100vw, 560px" />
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

function Shows({ shows }: { shows: Show[] }) {
  const ready = shows.filter((show) => show.videos.length >= 3);

  if (!ready.length) {
    return null;
  }

  return (
    <section className="shows">
      <div className="section-wrap">
        <div className="section-heading split">
          <div>
            <p className="eyebrow">Binge by topic</p>
            <h2>Our shows</h2>
          </div>
          <Link className="text-link" href="/videos">
            Browse every show
          </Link>
        </div>
        <div className="show-grid">
          {ready.slice(0, 6).map((show) => (
            <Link key={show.slug} href={`/videos#${show.slug}`} className="show-card">
              <span className="show-stack" aria-hidden="true">
                {show.videos.slice(0, 3).map((video) => (
                  // eslint-disable-next-line @next/next/no-img-element -- YouTube poster, already sized
                  <img key={video.id} src={thumbnail(video.id)} alt="" loading="lazy" decoding="async" />
                ))}
              </span>
              <h3>{show.title}</h3>
              <p>{show.blurb}</p>
            </Link>
          ))}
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

function WrittenGuides() {
  return (
    <section className="section-wrap">
      <div className="section-heading split">
        <div>
          <p className="eyebrow">From the blog</p>
          <h2>Guides to read on the drive down</h2>
        </div>
        <Link className="text-link" href="/blog">
          All {posts.length} guides
        </Link>
      </div>
      <div className="card-grid">
        {posts.slice(0, 6).map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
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
          <p>We&rsquo;ve filmed with</p>
          <ul>
            {workWithUs.partners.map((partner) => (
              <li key={partner}>{partner}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
