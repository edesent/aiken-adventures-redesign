import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EmailButton } from "@/components/email-button";
import { VideoCard } from "@/components/video-card";
import { posts, site } from "@/lib/content";
import { partnerData, viewerQuotes } from "@/lib/partners";
import { brandServices, photographyPortfolio, talentPortfolio, serviceHref } from "@/lib/brand-services";
import { PortfolioSlider } from "@/components/portfolio-slider";
import { audienceSnapshot, campaignViewsAsOf } from "@/lib/case-studies";
import { partnershipGroups } from "@/lib/partnership-groups";
import { CampaignCover, hasCampaignCollage } from "@/components/campaign-cover";
import { ViewerTestimonials } from "@/components/viewer-testimonials";
import { PricingDisclosure } from "@/components/pricing-disclosure";
import { RotatingCardPhoto } from "@/components/rotating-card-photo";
import { SocialIcon } from "@/components/social-icons";
import partnershipStyles from "./partnership-disclosures.module.css";

const categoryPhotos: Record<string,string> = {
  destinations:"/images/portfolio/pcb-skywheel-ig.webp",
  attractions:"/images/portfolio/seaworld-orca-ig.webp",
  travel:"/images/case-study-glamper-exterior-bright.jpg",
  products:"/images/portfolio/shibumi-beach-shade.webp",
};


// Destination-first covers selected from original campaign photos or authentic video frames.
// These are specific to the Work With Us portfolio, preserving each case study's gallery.
const portfolioCoverOverrides: Record<string, {src:string;alt:string;position?:string}> = {
  "floridas-historic-coast": {src:"/images/portfolio/historic-coast-vivian-castillo.jpg",alt:"Vivian at the Castillo de San Marcos ramparts overlooking the water during the May 17, 2023 Historic Coast campaign"},
  "panama-city-beach": {src:"/images/portfolio/pcb-skywheel-ig.webp",alt:"The SkyWheel Panama City Beach entrance beneath a dramatic Florida sky from the March 10, 2025 hosted campaign",position:"50% 25%"},
  "peppa-pig-legoland": {src:"/images/portfolio/peppa-rainbow-entrance.jpg",alt:"Anthony walking beneath the colorful Peppa Pig Theme Park rainbow entrance with a stroller during the March 11, 2022 hosted visit"},
  "weeki-wachee": {src:"/images/portfolio/weeki-entrance-fountain-wide.jpg",alt:"Sunlit mermaid fountain and palms at the Weeki Wachee Springs entrance, from the March 25, 2024 visit"},
  "united-parks-seaworld": {src:"/images/portfolio/seaworld-orca-ig.webp",alt:"An orca leaping during the March 2026 SeaWorld Orlando hosted Seven Seas Food Festival visit"},
  "rapids-waterpark": {src:"/images/portfolio/rapids-mega-mayhem-slide.jpg",alt:"Mega Mayhem dueling water coaster and yellow rafts during the April 4, 2024 Rapids Waterpark launch campaign"},
  "kanapaha-botanical-gardens": {src:"/images/portfolio/kanapaha-gazebo-ig.webp",alt:"The white gazebo surrounded by flowers and tropical foliage at Kanapaha Botanical Gardens during the original August 2022 hosted visit",position:"50% 48%"},
  "imag-history-science-center": {src:"/images/portfolio/imag-exterior.webp",alt:"Original sharp photograph of the IMAG History & Science Center entrance and blue water towers beneath a bright Florida sky on August 4, 2022",position:"50% 44%"},
  "kekes-breakfast-cafe": {src:"/images/portfolio/kekes-breakfast-plate.webp",alt:"Colorful breakfast entrée and branded Keke’s drink from the July 20, 2026 hosted Sarasota visit",position:"50% 58%"},
  "dvc-reservations": {src:"/images/portfolio/dvc-reservations-boardwalk-entrance.webp",alt:"Disney's BoardWalk Inn entrance with vivid red flowers from the October 5, 2023 DVCReservations resort collaboration",position:"50% 56%"},
};

const portfolioCoverLabels: Record<string,{title?:string;subtitle:string}> = {
  "floridas-historic-coast": {title:"Florida’s Historic Coast",subtitle:"St. Augustine · Destination storytelling"},
  "panama-city-beach": {title:"Visit Panama City Beach",subtitle:"Family attractions · Destination campaign"},
  "peppa-pig-legoland": {title:"Peppa Pig Theme Park",subtitle:"LEGOLAND Florida · Family travel"},
  "weeki-wachee": {title:"Weeki Wachee Springs",subtitle:"Florida’s historic mermaids · Hosted visit"},
  "united-parks-seaworld": {title:"SeaWorld Orlando",subtitle:"Seven Seas Food Festival · Seasonal campaign"},
  "rapids-waterpark": {title:"Rapids Waterpark",subtitle:"Mega Mayhem · New water coaster launch"},
  "kanapaha-botanical-gardens": {title:"Kanapaha Botanical Gardens",subtitle:"Gainesville · Botanical destination"},
  "imag-history-science-center": {title:"IMAG History & Science Center",subtitle:"Fort Myers · Hands-on family science"},
  "bulk-n-natural": {title:"Bulk N Natural",subtitle:"Pinecraft · Community retail storytelling"},
  "kekes-breakfast-cafe": {title:"Keke’s Breakfast Cafe",subtitle:"Sarasota · Family dining experience"},
  "dvc-reservations": {title:"DVCReservations.com",subtitle:"Disney resort stays · Multi-year partnership"},
  "dvc-rental-store": {title:"DVC Rental Store",subtitle:"Animal Kingdom Lodge · Hosted resort stay"},
  "this-magic-moment-travel-planners": {title:"This Magic Moment",subtitle:"Original mid-roll ad · Disney travel planning"},
  "daytona-beach": {title:"Visit Daytona Beach",subtitle:"Destination storytelling · Family attractions"},
  "cayman-islands-turtle-centre": {title:"Cayman Turtle Centre",subtitle:"Grand Cayman · Wildlife encounter"},
  "sample-mcdougald-house": {title:"Sample-McDougald House",subtitle:"Historic house · Original cinematography"},
  "edison-ford": {title:"Edison and Ford Winter Estates",subtitle:"Fort Myers · Historic attraction"},
};
function PortfolioPhotoCover({src,alt,title,subtitle,position}:{src?:string;alt:string;title:string;subtitle:string;position?:string}){
  return <div style={{width:"100%",aspectRatio:"16 / 9",background:"#153f55",position:"relative",isolation:"isolate",overflow:"hidden",borderRadius:14}}>
    {src?<img src={src} alt={alt} loading="lazy" width={480} height={270} style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:position??"center"}}/>:null}
    <div style={{position:"absolute",inset:"auto 0 0",padding:"clamp(10px, 2vw, 18px)",color:"#fff",background:"linear-gradient(transparent,rgba(10,40,53,.96))",textShadow:"0 1px 4px #133143",pointerEvents:"none"}}>
      <div style={{fontSize:"clamp(1.2rem, 2.6vw, 2rem)",fontWeight:800,lineHeight:1.08,overflowWrap:"anywhere"}}>{title}</div>
      <div style={{fontSize:"clamp(.68rem, 1.2vw, .85rem)",fontWeight:600,marginTop:3}}>{subtitle}</div>
    </div>
  </div>;
}

const recentViewerQuotes = [
  {
    "quote": "This is my go to channel for planning our vacations",
    "by": "YouTube viewer · Universal’s Islands of Adventure with a Preschooler, Toddler, or Small Child"
  },
  {
    "quote": "Great video to get us excited for our trip!",
    "by": "YouTube viewer · SeaWorld Christmas 2026 · December 2026"
  },
  {
    "quote": "That was really helpful! Thank you :)",
    "by": "YouTube viewer · Genius Tips for Road Trips with Toddlers · December 2026"
  },
  {
    "quote": "Thanks! Floridian here this channel is very helpful 🎉",
    "by": "YouTube viewer · Genius Tips for Visiting SeaWorld Orlando, Florida · 2026"
  },
  {
    "quote": "You both are awesome! Super helpful and not a long watch.",
    "by": "YouTube viewer · Best Things to do with a Toddler at Animal Kingdom · 2026"
  },
  {
    "quote": "Ive been planning my first disney trip with my soon to be 2 yr old with your videos . Tysm please keep uploading you have beautiful family",
    "by": "YouTube viewer · What it's REALLY like to take your children to Disney World"
  },
  {
    "quote": "Thank you for making this video, I now have some insight on planning a vacation with my family to Boca Raton.",
    "by": "YouTube viewer · Boca Raton, Florida | Top 5 Best Things to Do"
  },
  {
    "quote": "You guys are great! Not annoying - realistic recommendations soothing voices and great parenting tips",
    "by": "YouTube viewer · Genius tips for taking toddlers to Disney World"
  },
  {
    "quote": "You guys have been so helpful the past year as I’ve fallen down the Disney rabbit hole, but honestly, I don’t need help with Disney anymore so I’m excited to follow along with some of your other explorations.",
    "by": "YouTube viewer · Here’s Why"
  }
];

export const metadata: Metadata = {
  title: "Work With Us",
  description:
    "Partner with AikenAdventures: a Florida family travel channel with millions of views, past campaigns for destinations and attractions, and what those partners said.",
  alternates: { canonical: "/work-with-us" },
};

const EMAIL = { user: "anthony", domain: "aikenadventures.com" };


const metricPaths:Record<string,string>={
  play:"M3 6h18v12H3z M10 9l5 3-5 3z",
  people:"M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2 21v-2a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v2 M17 8a3 3 0 1 0 0-6 M18 14a4 4 0 0 1 4 4v3",
  film:"M3 4h18v16H3z M7 4v16 M17 4v16 M3 9h4 M3 15h4 M17 9h4 M17 15h4",
  book:"M12 5C9 3 5 3 2 4v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-3-1-7-1-10 1z M12 5v15",
  clock:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M12 6v6l4 2",
  search:"M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M15 15l6 6",
  globe:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M2 12h20 M12 2c-6 5-6 15 0 20 6-5 6-15 0-20z M5 6h14 M5 18h14"
};
function MediaIcon({name}:{name:string}){
 return <span className={partnershipStyles.metricIcon}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={metricPaths[name]??metricPaths.play}/></svg></span>;
}
function MediaMetrics({values}:{values:{value:string;label:string;icon:string}[]}){
 return <dl className={partnershipStyles.metricGrid}>{values.map(stat=><div key={stat.label}><MediaIcon name={stat.icon}/><dd>{stat.value}</dd><dt>{stat.label}</dt></div>)}</dl>;
}
function AudienceBars({title,icon,rows}:{title:string;icon:string;rows:{value:string;label:string}[]}){
 return <div><h4><MediaIcon name={icon}/>{title}</h4><dl>{rows.map(stat=><div className={partnershipStyles.barRow} key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd><span className={partnershipStyles.barTrack} aria-hidden="true"><span style={{width:stat.value}}/></span></div>)}</dl></div>;
}

export default function WorkWithUsPage() {
  const { channel } = site;
  const { partners, mostWatched } = partnerData;
  const stats = [
    { value: channel.totalViews, label: "video views on YouTube" },
    { value: audienceSnapshot.subscribers, label: "YouTube subscribers" },
    { value: channel.videoCount, label: `videos published since ${channel.since}` },
    { value: String(posts.length), label: "written guides on this site" },
  ];
  const quoted = partners.filter((partner) => partner.quote);

  return (
    <>
      <header className="brand-hero">
        <div className="section-wrap brand-hero-inner">
          <div>
            <Breadcrumbs trail={[{ label: "Work With Us" }]} />
            <p className="hero-eyebrow">Brand partnerships</p>
            <h1 className="sticker sticker-md">Put your place or products in front of families</h1>
            <p className="brand-lead">
              Are you a destination, accommodation, attraction, product, or service that loves to make it easier for
              families to enjoy making meaningful memories together? Then let&rsquo;s do this!
            </p>
            <div className="hero-buttons">
              <EmailButton {...EMAIL} subject="Partnership with AikenAdventures">
                Email Anthony
              </EmailButton>
              <a className="button large light" href="#media-kit">
                View our media kit
              </a>
            </div>
            <p style={{ marginTop: 18, color: "inherit" }}>Business inquiries: <a href="mailto:anthony@aikenadventures.com" style={{ textDecoration: "underline", overflowWrap: "anywhere" }}>anthony@aikenadventures.com</a></p>
          </div>
          <div className="brand-photo">
            <Image src="/images/media-kit-family-portrait.jpg" alt="Anthony and Alaina Aiken with their children, Vivian and Pierce" width={1500} height={1000} sizes="(max-width: 900px) 70vw, 380px" priority />
          </div>
        </div>
      </header>

      <section className={"section-wrap "+partnershipStyles.intro}>
        <div>
          <p className="eyebrow">Who you&rsquo;d be working with</p>
          <h2>A Florida family other families plan their trips around</h2>
          <p>
            We are the Aikens, a Florida-based travel family with young children who are passionate about motivating
            families to make meaningful memories together through experiences. We do this by educating, equipping, and
            inspiring families to navigate new places with their young children.
          </p>
        </div>
          <Image src="/images/media-kit-family-walk.jpg" alt="The Aiken family making memories together" width={1500} height={1000} sizes="(max-width: 900px) 90vw, 650px" style={{width:"100%",height:"auto",borderRadius:18,marginTop:0}} />
      </section>

      <section className={"section-wrap "+partnershipStyles.socialSection} aria-label="Social media">
        <div className="section-heading"><p className="eyebrow">Connect with our community</p><h2>Follow the adventures</h2><p>Explore our videos, Reels, Stories and posts on the platforms where we share our family adventures and brand collaborations.</p></div>
        <div className={partnershipStyles.socialGrid}>
          {[
            {name:"YouTube",url:"https://www.youtube.com/@AikenAdventures",description:"Long-form videos & Shorts",handle:"@AikenAdventures"},
            {name:"Instagram",url:"https://www.instagram.com/aikenadventures/",description:"Reels, Stories & photography",handle:"@aikenadventures"},
            {name:"Facebook",url:"https://www.facebook.com/AikenAdventures",description:"Family adventures & posts",handle:"@AikenAdventures"},
            {name:"TikTok",url:"https://www.tiktok.com/@aikenadventures",description:"Short-form videos",handle:"@aikenadventures"}
          ].map(profile=><a key={profile.name} className={partnershipStyles.socialCard} href={profile.url} target="_blank" rel="noopener noreferrer"><span className={partnershipStyles.socialIcon+" "+partnershipStyles["socialIcon"+profile.name]}><SocialIcon name={profile.name} size={27}/></span><strong>{profile.name}</strong><small>{profile.description}</small><small>{profile.handle}</small><span>Explore profile ↗</span></a>)}
        </div>
      </section>

      <section className="section-wrap">
        <PricingDisclosure id="media-kit" className={partnershipStyles.kit} eyebrow="Media kit · YouTube Studio" title="Reach families while they plan their next adventure" hint="Tap to see our lifetime reach, recent audience figures and viewer demographics.">
          <p>Our audience comes for practical first-hand travel advice, inspiring adventures and recommendations that help families decide where to go.</p>
          <h3>Our lifetime reach</h3>
          <MediaMetrics values={stats.map((stat,index)=>({...stat,icon:["play","people","film","book"][index]}))}/>
          <p className={partnershipStyles.kitNote}>Lifetime channel figures: {channel.statsAsOf}. Subscriber count verified {audienceSnapshot.asOf}.</p>
          <h3>Our audience right now</h3>
          <MediaMetrics values={[
            {value:audienceSnapshot.views,label:"Views in 28 days",icon:"play"},
            {value:audienceSnapshot.monthlyAudience,label:"Monthly audience",icon:"people"},
            {value:audienceSnapshot.watchHours,label:"Watch hours in 28 days",icon:"clock"},
            {value:audienceSnapshot.search,label:"Views from YouTube search",icon:"search"},
            {value:audienceSnapshot.age25to44,label:"Ages 25–44",icon:"people"}
          ]}/>
          <h3>Who watches our videos</h3>
          <div className={partnershipStyles.demographics}>
            <AudienceBars title="Where our viewers watch" icon="globe" rows={audienceSnapshot.demographics.filter(stat=>["United States","Canada","United Kingdom"].includes(stat.label))}/>
            <AudienceBars title="Age groups" icon="people" rows={audienceSnapshot.demographics.filter(stat=>stat.label.startsWith("Age "))}/>
            <AudienceBars title="Viewer gender" icon="people" rows={audienceSnapshot.demographics.filter(stat=>["Female","Male"].includes(stat.label))}/>
          </div>
          <p className={partnershipStyles.kitNote}>Source: AikenAdventures YouTube Studio, rolling 28-day report accessed {audienceSnapshot.asOf}. Demographics are shares of YouTube views based on available viewer data. The displayed geographic and age groups are selected reported categories, not all viewers.</p>
        </PricingDisclosure>
      </section>

      <section className="section-wrap">
        <div className="service-list">
          <h3>What we can make for you</h3>
          <ul>
            {brandServices.map((service) => (
              <li key={service.slug}><a href={serviceHref(service.slug)} style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,textDecoration:"none"}}><span>{service.title}</span><span aria-hidden="true">→</span></a></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-wrap">
        <PricingDisclosure id="photography-portfolio" className={partnershipStyles.creativeCard} eyebrow="Creative portfolio" title="Photography and on-camera talent" hint="See our original photography and our family’s work in front of the camera. Tap to explore both galleries." media={<RotatingCardPhoto card="creative-portfolio" photos={photographyPortfolio.slice(0,7).filter(photo=>photo.width>=photo.height).map(photo=>photo.src)} rememberAcrossVisits/>}>
        <p>Swipe or use the arrows to explore each gallery.</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,370px),1fr))",gap:24}}>
          <div><h3>Behind our lens</h3><PortfolioSlider photos={photographyPortfolio.slice(0,7)} label="Selected original AikenAdventures photography"/><p style={{marginTop:18}}><a className="text-link" href={serviceHref("photography")}>Explore photography services</a></p></div>
          <div><h3>In front of the camera</h3><PortfolioSlider photos={talentPortfolio} label="Aiken family on-camera talent portfolio"/><p style={{marginTop:18}}><a className="text-link" href={serviceHref("talent")}>Explore talent services</a></p></div>
        </div>
        </PricingDisclosure>
      </section>

      {quoted.length ? (
        <section className="brand-quotes">
          <div className="section-wrap">
            <div className="section-heading on-dark">
              <p className="eyebrow">In their words</p>
              <h2>What partners said afterwards</h2>
            </div>
            <ViewerTestimonials variant="partner" quotes={quoted.map(partner=>({quote:partner.quote!,by:partner.quoteBy}))}/>
          </div>
        </section>
      ) : null}

      <section className="section-wrap" id="partnerships">
        <div className="section-heading">
          <p className="eyebrow">Past partnership projects</p>
          <h2>Explore our work by partnership type</h2>
          <p>From tourism and attractions to vacation stays and consumer products, see how we help families discover experiences and useful products. Featured video lifetime views are verified as of {campaignViewsAsOf}; historical campaign results and social post data are labeled separately.</p>
        </div>
        <div className={partnershipStyles.cards} aria-label="Partnership categories">
          {partnershipGroups.filter(group=>group.entries.length).map(group=><PricingDisclosure key={group.id} id={`partnership-${group.id}`} level={3} className={partnershipStyles.card} photo={categoryPhotos[group.id]} title={group.label} hint={`${group.entries.length} case studies · Tap to explore`}><p>{group.description}</p><div className="video-grid">
          {group.entries.map(entry=>(
            <article key={entry.slug} className="vcard">
              <a href={`/work-with-us/case-studies/${entry.slug}`} style={{display:"block"}}>{!portfolioCoverOverrides[entry.slug] && hasCampaignCollage(entry.slug) ? <CampaignCover slug={entry.slug} /> : <PortfolioPhotoCover src={portfolioCoverOverrides[entry.slug]?.src ?? entry.campaignPhoto?.src ?? (entry.partner.videos.length ? `https://i.ytimg.com/vi/${entry.partner.videos[0].id}/hqdefault.jpg` : undefined)} alt={portfolioCoverOverrides[entry.slug]?.alt ?? entry.campaignPhoto?.alt ?? `Original campaign imagery: ${entry.partner.name}`} title={portfolioCoverLabels[entry.slug]?.title ?? entry.partner.name} subtitle={portfolioCoverLabels[entry.slug]?.subtitle ?? entry.type} position={portfolioCoverOverrides[entry.slug]?.position}/>} </a>
              <div className="vcard-body"><p className="eyebrow">{entry.type}</p><h3>{entry.partner.name}</h3><p>{entry.summary}</p><p><strong>{entry.headline}</strong><br/>{entry.scope}</p>{entry.featuredViewCount ? <p><strong>{entry.featuredViews.toLocaleString("en-US")} lifetime views</strong> on {entry.featuredViewCount} featured AikenAdventures {entry.featuredViewCount===1?"video":"videos"}</p>:null}<a className="text-link" href={`/work-with-us/case-studies/${entry.slug}`}>Read the case study</a></div>
            </article>

          ))}
        </div></PricingDisclosure>)}
        </div>
      </section>

      <section className="shows">
        <div className="section-wrap">
          <PricingDisclosure id="most-watched-videos" eyebrow="What our audience watches most" title="Our most-watched videos" hint="Parks, resorts and towns, toured with small children. Tap to watch our audience favorites.">
            <div className="video-grid">
              {mostWatched.map((video) => (
                <VideoCard key={video.id} id={video.id} title={video.title} />
              ))}
            </div>
          </PricingDisclosure>
        </div>
      </section>

      {viewerQuotes.length || recentViewerQuotes.length ? (
        <section className="section-wrap">
          <div className="section-heading">
            <p className="eyebrow">The audience</p>
            <h2>What viewers are saying</h2>
          </div>
          <p>Real comments from families using our videos to plan trips and make memories. Swipe to explore their feedback.</p>
          <ViewerTestimonials quotes={[...recentViewerQuotes, ...viewerQuotes.filter(entry => !recentViewerQuotes.some(recent => recent.quote === entry.quote))]} />
        </section>
      ) : null}

      <section className="section-wrap">
        <div className="brand-cta">
          <h2 className="sticker sticker-md">Let&rsquo;s do this</h2>
          <p>We&rsquo;re looking forward to working with you! Tell Anthony what you have in mind.</p>
          <div className="hero-buttons">
            <EmailButton {...EMAIL} subject="Partnership with AikenAdventures">
              Email Anthony
            </EmailButton>
            <a className="button large light" href="#media-kit">
              View our media kit
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
