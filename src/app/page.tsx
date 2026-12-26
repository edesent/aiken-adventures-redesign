import Image from "next/image";
import Link from "next/link";
import { AdventureFinder } from "@/components/adventure-finder";
import { FloridaParkMatcher } from "@/components/florida-park-matcher";
import { getAdventureIndex } from "@/lib/adventure-index";
import { getExternalRecommendations,regionResources } from "@/lib/external-adventures";
import { TicketStrip } from "@/components/ticket-deals";
import { HomeDisclosure } from "@/components/home-disclosure";
import { RotatingCardPhoto } from "@/components/rotating-card-photo";
import { VideoCard } from "@/components/video-card";
import { ArticleCover } from "@/components/article-cover";
import { ShowCards } from "@/components/show-cards";
import { BlogTopicCards } from "@/components/blog-topic-cards";
import { posts, site } from "@/lib/content";
import { getLatestVideos, getShows, timeAgo, type Video, type Show } from "@/lib/youtube";

// Refresh current video data and the published article roll on the existing hourly cadence.
export const revalidate = 3600;

export default async function Home() {
  const [latest, shows] = await Promise.all([getLatestVideos(),getShows()]);
  const [feature, recent] = latest.filter(video => !video.isShort);
  const adventureIndex=getAdventureIndex();
  const latestArticle=[...posts].sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id)[0];
  const video=recent??feature;
  return (
    <div className="home-editorial">
      <Hero feature={feature} />
      <section className="home-discovery-deck" aria-labelledby="home-discovery-heading">
        <div className="section-wrap">
          <div className="home-discovery-intro"><p className="eyebrow">The world is waiting</p><h2 id="home-discovery-heading">Make your next adventure happen</h2><p>Choose what you need today. Each card opens a tool or collection to help you get started.</p></div>
          <div className="home-expand-grid">
            <HomeDisclosure id="home-pricing" theme="pricing" eyebrow="Park tickets & pricing" title="Find your perfect park day" description="Find the park that fits your family or compare ticket prices for a park you already love." action="Choose a park & compare tickets" aliases={["park-day-planner","ticket-strip-heading","home-pricing-rail","florida-park-match","pricing-choose-park"]} media={<RotatingCardPhoto card="pricing" photos={["/images/portfolio/seaworld-orca-ig.webp","/images/portfolio/busch-gardens-colorful-tower.webp","/images/portfolio/magic-moment-disney-castle.webp","/images/portfolio/rapids-mega-mayhem-slide.jpg","/images/portfolio/peppa-splash.webp"]}/>}><TicketStrip/></HomeDisclosure>
            <HomeDisclosure id="home-adventure" theme="planner" eyebrow="Your free adventure planner" title="Plan a getaway everyone will love" description="Plan a theme park visit or a bigger Florida vacation with things to do, nearby hotels and ticket deals." action="Choose my adventure" aliases={["adventure-finder","home-visit-park","home-florida-vacation"]} media={<RotatingCardPhoto card="planner" photos={["/images/portfolio/pcb-skywheel-ig.webp","/images/portfolio/weeki-springs-editorial.jpg","/images/portfolio/shinn-family-seaside.webp","/images/portfolio/dvc-reservations-boardwalk-entrance.webp"]}/>}><div className="section-wrap">
              <div className="home-discovery-intro"><p className="eyebrow">Make memories together</p><h2>What kind of adventure are you planning?</h2><p>Choose a park day or build a getaway around the places and experiences that sound fun.</p></div>
              <div className="home-expand-grid">
                <HomeDisclosure id="home-visit-park" theme="pricing" eyebrow="Rides, shows &amp; family fun" title="Visit a theme park" description="Match your family’s ages and interests to Florida’s theme parks and water parks, then plan your visit." action="Find my perfect park" media={<img src="/images/portfolio/busch-gardens-colorful-tower.webp" alt="" loading="lazy"/>}><FloridaParkMatcher tripPlanner/></HomeDisclosure>
                <HomeDisclosure id="home-florida-vacation" theme="planner" eyebrow="Beaches, cities &amp; hidden gems" title="Plan a Florida vacation" description="Find family-friendly places to explore, hotels nearby and local attraction deals. You can also explore our adventures beyond Florida." action="Build my Florida vacation" aliases={["adventure-finder"]} media={<img src="/images/portfolio/pcb-skywheel-ig.webp" alt="" loading="lazy"/>}><AdventureFinder entries={adventureIndex.entries} regions={adventureIndex.regions} recommendations={getExternalRecommendations(adventureIndex.entries)} resources={regionResources}/></HomeDisclosure>
              </div>
            </div></HomeDisclosure>
            {video?<HomeDisclosure id="home-videos" theme="videos" eyebrow="Videos · new adventures every week" title="See the fun before you go" description="See what destinations are really like in our latest videos and curated playlists." action="Find something to watch" aliases={["recent-preview-heading","home-video-rail"]} media={<RotatingCardPhoto card="videos" photos={["/images/portfolio/peppa-rainbow-entrance.jpg","/images/portfolio/seaworld-festival-carousel.webp","/images/portfolio/rapids-couple-slide.webp","/images/portfolio/dvc-rental-lodge-kids.webp"]}/>}><FreshVideos video={video} latest={latest} shows={shows}/></HomeDisclosure>:null}
            {latestArticle?<HomeDisclosure id="home-articles" theme="articles" eyebrow={posts.length+" family-tested articles"} title="Know before you go" description="Explore honest travel tips, itineraries and answers to your real trip-planning questions." action="Find a travel guide" aliases={["blog-preview-heading","map","home-article-rail"]} media={<RotatingCardPhoto card="articles" photos={["/images/portfolio/staug-2023-historic-downtown.jpg","/images/portfolio/edison-estate.webp","/images/portfolio/historic-coast-vivian-castillo.jpg","/images/portfolio/kanapaha-gazebo-ig.webp","/images/portfolio/pcb-minigolf.webp"]}/>}><BlogPreview/></HomeDisclosure>:null}
          </div>
        </div>
      </section>
      <Family />
      <WorkWithUs />
    </div>
  );
}

function Hero({ feature }: { feature?: Video }) {
  const { hero } = site;

  return (
    <section className="hero hero-home-layout">
      <picture className="hero-plate">
        <source media="(max-width: 700px)" srcSet={hero.mobileImage} />
        <img src={hero.image} alt="" fetchPriority="high" />
      </picture>

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">{hero.eyebrow}</p>
          <h1 className="sticker">{hero.heading}</h1>
          <p className="hero-body">We’re the Aikens! Find family-tested places to go, travel guides, and smarter ways to book tickets and stays across Florida and beyond.</p>

        </div>

        {feature ? (
          <div className="hero-feature">
            <VideoCard
              id={feature.id}
              title={feature.title}
              meta={feature.published && Number.isFinite(Date.parse(feature.published)) ? `${timeAgo(feature.published)} on YouTube` : "On YouTube"}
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
          <div className="hero-buttons hero-cta">
            <Link className="button large" href="#home-adventure">Plan your adventure</Link>
            <Link className="button large light" href={hero.primaryHref}>Park tickets</Link>
            <Link className="button large light" href={hero.secondaryHref}>
              <span className="play-glyph" aria-hidden="true" />
              Watch the latest
            </Link>
          </div>
      </div>
    </section>
  );
}

function FreshVideos({ video, latest, shows }: { video?: Video; latest: Video[]; shows: Show[] }) {
  if (!video) return null;
  // The newest long-form upload is already featured in the home hero.
  const longform=latest.filter(entry=>!entry.isShort);
  const recentVideos=(longform.length>1?longform.slice(1):longform).slice(0,4);
  return (
    <section className="section-wrap recent-preview home-video-section" aria-labelledby="recent-preview-heading">
      <div className="homepage-video-panel">
        <div className="home-recent-video-heading">
          <p className="eyebrow">Straight from the channel</p>
          <h2 id="recent-preview-heading">What we&rsquo;ve been up to lately</h2>
          <p>Four recent family adventures. Pick a video to watch.</p>
        </div>
        <div className="home-recent-video-grid" aria-label="Four recent videos">
          {recentVideos.map(entry=><VideoCard key={entry.id} id={entry.id} title={entry.title} posterSrc={"https://i.ytimg.com/vi/"+entry.id+"/sddefault.jpg"} meta={entry.published&&Number.isFinite(Date.parse(entry.published))?timeAgo(entry.published):undefined}/>)}
        </div>
        <div className="homepage-video-navigation">
          <Link className="button" href="/videos#latest">Watch more videos <span aria-hidden="true">→</span></Link>
          <div className="shows homepage-showcase">
            <div className="section-heading">
              <p className="eyebrow">Find your next adventure</p>
              <h2>Binge by shows</h2>
              <p>Swipe to discover another series and watch more of the adventures you love.</p>
            </div>
            <ShowCards shows={shows} shorts={latest.filter(entry=>entry.isShort)} homepage carousel railId="home-video-rail" />
          </div>
        </div>
      </div>
    </section>
  );
}

function BlogPreview() {
  const ordered=[...posts].sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id);
  // Keep the newest guide, then vary cover art so multiple articles from the
  // same transcript don't create a shelf of identical images.
  const seen=new Set<string>();
  const recent=ordered.filter(post=>{const key=post.videoId??post.image;if(seen.has(key))return false;seen.add(key);return true;}).slice(0,4);
  if (!recent.length) return null;

  return (
    <section className="section-wrap recent-preview home-article-section" aria-labelledby="blog-preview-heading">
      <div className="homepage-article-panel">
        <div className="home-recent-video-heading">
          <p className="eyebrow">The AikenAdventures travel blog · {posts.length} guides</p>
          <h2 id="blog-preview-heading">Our latest travel reads</h2>
          <p>Practical tips and ideas for your next family adventure.</p>
        </div>
        <div className="home-recent-video-grid home-recent-article-grid" aria-label="Four recent articles">
          {recent.map(post=><Link key={post.slug} href={`/${post.slug}`} className="vcard vcard-card home-recent-article-card" aria-label={`Read article: ${post.title}`}>
            <span className="home-recent-article-image">
              {post.videoId?<img src={`https://i.ytimg.com/vi/${post.videoId}/mqdefault.jpg`} alt="" loading="lazy" decoding="async"/>:<ArticleCover post={post} sizes="(max-width: 850px) 42vw, 280px"/>}
            </span>
            <span className="vcard-body"><strong className="home-recent-article-title">{post.title}</strong><small>Read guide →</small></span>
          </Link>)}
        </div>
        <div className="homepage-article-navigation" id="map">
          <Link className="button" href="/blog">Read more articles <span aria-hidden="true">→</span></Link>
          <div className="shows homepage-showcase">
            <div className="section-heading">
              <p className="eyebrow">Find your next adventure</p>
              <h2>Explore by type of article</h2>
              <p>Swipe to discover more family-tested guides and stories by topic.</p>
            </div>
            <BlogTopicCards carousel railId="home-article-rail" />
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
          <p className="family-postcard-caption">Making memories together since 2020</p>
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
    <section className="section-wrap home-partner-section">
      <div className="partner-band">
        <div className="home-partner-main">
          <Image src="/images/palm-beach-family-ocean.webp" alt="The Aiken family looking out over the ocean together in Palm Beach, Florida" width={1500} height={1000} sizes="(max-width: 900px) 90vw, 610px" className="home-partner-photo" />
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
