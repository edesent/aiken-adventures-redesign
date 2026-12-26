import type {Metadata} from "next";
import Link from "next/link";
import Image from "next/image";
import {DiscoveryCarousels} from "@/components/article-hub-footer";
import {Breadcrumbs} from "@/components/breadcrumbs";
import {DEALS_PATH,deals} from "@/lib/deals";
import {pricingGuides,disneyThemeParkSlugs,universalThemeParkSlugs,legacyParkSlugs,parkPath,parkCoverImages} from "@/lib/park-guides";
import { ParkDayPlanner } from "@/components/park-day-planner";
import {plannerParks} from "@/lib/park-planner";
import { GuidePriceLink } from "@/components/guide-price-link";
import { guidePriceQuotes } from "@/lib/ticket-prices";

export const metadata:Metadata={title:"Florida Theme Park & Attraction Ticket Guides",description:"Compare Florida theme park admission, passes, and packages with AikenAdventures family videos and current ticket links.",alternates:{canonical:DEALS_PATH}};

export default function DealsPage() {
  const groups=["Walt Disney World","Universal Orlando","Winter Haven","United Parks","Other Florida attractions"];
  return <>
    <header className="archive-header"><div className="section-wrap archive-header-inner">
      <Breadcrumbs trail={[{label:"Ticket Deals"}]} />
      <p className="eyebrow">Theme parks and attractions</p>
      <h1 className="sticker sticker-md">Theme park pricing guides</h1>
      <p className="archive-description">Choose a park for a family travel video guide, admission options, passes and current pricing links. Compare the complete cost for the dates you plan to visit.</p>
      <nav className="show-jump" aria-label="Jump to a park group"><a href="#park-day-planner">Plan your park day</a>{groups.map(group=><a key={group} href={"#"+("group-"+group.toLowerCase().replaceAll(" ","-"))}>{group}</a>)}<Link href="/parks/water-parks">Water park comparison</Link></nav>
      <p className="disclosure">Some ticket links are affiliate links. We may earn a commission at no extra cost to you.</p>
    </div></header>
    <ParkDayPlanner parks={plannerParks()}/>
    <section className="section-wrap" aria-labelledby="ticket-buying-tips-title" style={{paddingBlock:"24px"}}><div className="recent-preview-card" style={{display:"block"}}><p className="eyebrow">Before you buy</p><h2 id="ticket-buying-tips-title">How we find the best value for our family</h2><p>We prioritize making memories together, and we have learned to compare the complete cost of a park day rather than buying whatever has the most impressive discount. Start with your dates, your family’s ages and the parks you really plan to visit.</p><h3>Compare the actual offer, not just the advertised savings</h3><p>Groupon promotions can be great, but the cheapest offer may include a different park, admission type, or date. Undercover Tourist is another source we’ve used for years, especially when looking at tickets, hotels and rental-car packages. Check each against the official park price for the same inclusions and dates.</p><h3>Look at local attraction passes and membership discounts</h3><p>If you’re going to several attractions in one city, compare the individual tickets with an eligible multi-attraction pass. <a href="https://www.anrdoezrs.net/click-100656272-15482517" target="_blank" rel="sponsored noopener noreferrer">Entertainment.com</a> is a paid membership service with potential local attraction, dining and hotel discounts. Verify exact eligibility and the membership cost; a promotional percentage is not a guaranteed saving.</p><h3>Budget for the extras</h3><p>Parking, meals, hotel stays, stroller or locker rentals and optional ride upgrades can change the total. If you plan to return multiple times, check whether a pass or a multi-park ticket saves you money. Our individual guides below explain how to compare these options, with current verified prices and links.</p><div style={{display:"flex",gap:"12px 20px",flexWrap:"wrap"}}><Link className="text-link" href="/best-deals-for-florida-family-travel">Our Florida attraction pass guide</Link><Link className="text-link" href="/how-to-afford-disney-world">How we afford Disney World</Link><Link className="text-link" href="/ultimate-guide-to-seaworld-pricing-aquatica">Our SeaWorld family pricing advice</Link></div></div></section>
    <div className="section-wrap pricing-directory">
      {groups.map(group=><section key={group} id={("group-"+group.toLowerCase().replaceAll(" ","-"))} style={{marginBottom:48}}>
        <div className="section-heading"><h2>{group}</h2></div>
        <div className="ticket-grid">
          {pricingGuides.filter(p=>p.group===group).sort((a,b)=>group==="United Parks" ? ["seaworld-orlando","aquatica-orlando","discovery-cove","busch-gardens-tampa","adventure-island"].indexOf(a.slug)-["seaworld-orlando","aquatica-orlando","discovery-cove","busch-gardens-tampa","adventure-island"].indexOf(b.slug) : 0).map(park=>{
            const legacy=Object.entries(legacyParkSlugs).find(([,slug])=>slug===park.slug)?.[0]??park.slug;
            const image=parkCoverImages[park.slug] ?? deals.parks.find(p=>parkPath(p.id)==="/parks/"+park.slug)?.image;
            return <article id={legacy} className="ticket-card" key={park.slug}>
              {image || park.featured ? <Link href={"/parks/"+park.slug} className="ticket-card-image" tabIndex={-1} aria-hidden="true">
                {image && park.slug!=="peppa-pig" ? <Image src={image} alt="" fill sizes="(max-width:700px) 100vw, 350px"/> : park.featured ? <img src={`https://i.ytimg.com/vi/${park.featured.id}/${park.slug==="peppa-pig"?"maxresdefault":"hqdefault"}.jpg`} alt="" loading="lazy" style={{width:"100%",height:"100%",objectFit:"cover"}} /> : null}
              </Link>:null}
              <div className="ticket-card-body">
                <h3><Link href={"/parks/"+park.slug}>{park.name} Pricing Guide</Link></h3>
                <p>{park.slug==="disney-world" ? "One ticket guide for Magic Kingdom, EPCOT, Hollywood Studios, Animal Kingdom and both Disney water parks." : park.slug==="universal-orlando" ? "One shared ticket guide for Universal Studios Florida, Islands of Adventure and Epic Universe, plus Volcano Bay water park options." : park.slug==="legoland" ? "LEGOLAND Florida theme park, water park and resort ticket combinations." : park.featured?"Family video & current ticket options":"Current ticket options & planning tips"}</p>
                {park.slug==="disney-world" ? <div style={{display:"flex",flexWrap:"wrap",gap:"6px 12px",fontSize:"0.88rem",marginBottom:10}}>{disneyThemeParkSlugs.map((slug,index)=><Link key={slug} id={slug} href={"/parks/"+slug}>{["Magic Kingdom","EPCOT","Hollywood Studios","Animal Kingdom"][index]}</Link>)}</div>:null}
                {park.slug==="universal-orlando" ? <div style={{display:"flex",flexWrap:"wrap",gap:"6px 12px",fontSize:"0.88rem",marginBottom:10}}>{universalThemeParkSlugs.map((slug,index)=><Link key={slug} id={slug} href={"/parks/"+slug}>{["Universal Studios Florida","Islands of Adventure","Epic Universe"][index]}</Link>)}</div>:null}
                {park.slug==="legoland" ? <div style={{fontSize:"0.88rem",marginBottom:10}}><Link id="legoland-water-park" href="/parks/legoland#water-parks">LEGOLAND Water Park tickets &amp; guide</Link></div>:null}
                <GuidePriceLink href={"/parks/"+park.slug} quotes={guidePriceQuotes(park)} />
              </div>
            </article>;
          })}
        </div>
        {group==="United Parks" ? <div style={{marginTop:24}}><article className="ticket-card" style={{maxWidth:600}}><Link href="/parks/water-parks" className="ticket-card-image" tabIndex={-1} aria-hidden="true"><Image src="/images/parks/aquatica-waterpark.webp" alt="" fill sizes="(max-width:700px) 100vw, 600px"/></Link><div className="ticket-card-body"><h3><Link href="/parks/water-parks">Florida Water Parks Pricing Comparison</Link></h3><p>Compare Disney, Aquatica, Adventure Island, Volcano Bay, LEGOLAND and regional water parks in one place.</p><Link className="button reverse" href="/parks/water-parks">Compare water park prices →</Link></div></article></div>:null}
      </section>)}
    </div>
    <DiscoveryCarousels first="videos"/>
  </>;
}