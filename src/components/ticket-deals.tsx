import Image from "next/image";
import Link from "next/link";
import { DEALS_PATH, deals, type ParkDeal } from "@/lib/deals";
import { parkGuides, pricingGuides, parkPath } from "@/lib/park-guides";
import { GuidePriceLink } from "@/components/guide-price-link";
import { guidePriceQuotes } from "@/lib/ticket-prices";
import { FloridaPricingTools } from "@/components/florida-pricing-tools";
import { plannerParks } from "@/lib/park-planner";

/** Buttons that go straight to the ticket seller through the family's own links. */
export function DealButtons({ park, limit = 3 }: { park: ParkDeal; limit?: number }) {
  return (
    <div className="deal-buttons">
      {park.links.slice(0, limit).map((link, index) => (
        <a
          key={link.vendor}
          className={`button${index === 0 ? " deal-primary" : " reverse"}`}
          href={link.href}
          target="_blank"
          rel={link.affiliate === false ? "noopener noreferrer" : "sponsored noopener noreferrer"}
        >
          {link.vendor}
        </a>
      ))}
    </div>
  );
}

const homeParkPhotos:Record<string,string>={
  "disney-world":"/images/portfolio/magic-moment-disney-castle.webp",
  "peppa-pig":"/images/portfolio/peppa-rainbow-entrance.jpg",
  "seaworld-orlando":"/images/portfolio/seaworld-festival-orca.jpg",
  "busch-gardens-tampa":"/images/portfolio/busch-gardens-colorful-tower.webp",
  "ripleys":"/images/parks/ripleys-park-art.jpg"
};

/** Homepage strip: the parks with a photo, each one click from the seller. */
export function TicketStrip({ variant = "home" }: { variant?: "home" | "article" } = {}) {
  const onArticle = variant === "article";
  const headingId = onArticle ? "article-ticket-strip-heading" : "ticket-strip-heading";
  const featured = ["disney-world","peppa-pig","legoland","seaworld-orlando","busch-gardens-tampa","universal-orlando","water-parks", ...pricingGuides.filter(p=>p.group==="Other Florida attractions").map(p=>p.slug)].flatMap<{id:string;name:string;image?:string|null;video:{id:string;title:string}|null;quotes:ReturnType<typeof guidePriceQuotes>}>(slug => {
    if(slug==="water-parks") return [{id:slug,name:"Florida Water Parks",image:"/images/parks/aquatica-waterpark.webp",video:null,quotes:[]}];
    const guide=parkGuides.find(p=>p.slug===slug);
    if(!guide) return [];
    return [{id:slug,name:guide.name,image:homeParkPhotos[slug]??deals.parks.find(p=>parkPath(p.id)==="/parks/"+slug)?.image,video:guide.featured,quotes:guidePriceQuotes(guide)}];
  });

  if (!featured.length) {
    return null;
  }

  return (
    <section className={`ticket-strip${onArticle ? " article-ticket-strip" : ""}`} aria-labelledby={headingId}>
      <div className="section-wrap">
        <div className="section-heading split">
          <div>
            <p className="eyebrow">Before you pay gate price</p>
            <h2 id={headingId}>{onArticle ? "Save on Florida theme park tickets" : "Theme park & attraction pricing guides"}</h2>
            <p>{onArticle?"Swipe to compare attraction tickets, passes and packages.":"Choose your park and tell us who’s coming along to compare current ticket options."}</p>
          </div>
          {onArticle?<Link className="button" href={DEALS_PATH}>
            All {pricingGuides.length+1} pricing guides
          </Link>:null}
        </div>
        {!onArticle?<div className="home-pricing-planner" style={{marginTop:"1.2rem"}}><FloridaPricingTools parks={plannerParks()} embedded/><div style={{marginTop:"1.2rem",display:"flex",justifyContent:"center"}}><Link className="button large" href={DEALS_PATH}>All {pricingGuides.length+1} pricing guides</Link></div></div>:<div id="article-pricing-rail" className="ticket-grid homepage-ticket-swipe" aria-label="Swipe horizontally to compare attraction pricing guides" tabIndex={0}>
          {featured.map((park) => (
            <article key={park.id} className="ticket-card">
              <Link href={parkPath(park.id)} className={`ticket-card-image${park.id==="water-parks"?" home-waterpark-crop":""}`} tabIndex={-1} aria-hidden="true">
                {park.image ? <Image src={park.image} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 400px" /> : park.video ? <img src={`https://i.ytimg.com/vi/${park.video.id}/${park.id==="peppa-pig"?"maxresdefault":"hqdefault"}.jpg`} alt="" loading="lazy" style={{width:"100%",height:"100%",objectFit:"cover"}} /> : null}
              </Link>
              <div className="ticket-card-body">
                <p className="eyebrow homepage-pricing-kind">Pricing guide</p>
                <h3><Link href={parkPath(park.id)}>{park.name}</Link></h3>
                <GuidePriceLink href={parkPath(park.id)} quotes={park.quotes} compact caption={park.id==="water-parks"?"Compare Florida water park ticket options.":undefined} />
              </div>
            </article>
          ))}
        </div>}
        <p className="ticket-note">
          Some of these are affiliate links. If you buy through one we may earn a commission, at no extra cost to you.
        </p>
      </div>
    </section>
  );
}

/** Sidebar / end-of-article prompt. Shows the article's own park when it has one. */
export function TicketPrompt({ park }: { park?: ParkDeal }) {
  return (
    <div className="aside-card ticket-prompt">
      <h2>{park ? `${park.name} tickets` : "Park tickets for less"}</h2>
      <p>
        {park
          ? "Compare current admission options before you book."
          : "Disney, Universal, LEGOLAND, SeaWorld and more. Compare current ticket options."}
      </p>
      {park ? <Link className="button deal-primary" href={parkPath(park.id)}>View {park.name} ticket guide</Link> : null}
      <Link className={park ? "text-link" : "button deal-primary"} href={DEALS_PATH}>
        {park ? "All ticket deals" : "See ticket deals"}
      </Link>
    </div>
  );
}
