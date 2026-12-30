import type {Metadata} from "next";
import Link from "next/link";
import Image from "next/image";
import {DiscoveryCarousels} from "@/components/article-hub-footer";
import {Breadcrumbs} from "@/components/breadcrumbs";
import {DEALS_PATH} from "@/lib/deals";
import {pricingGuides,disneyThemeParkSlugs,universalThemeParkSlugs,legacyParkSlugs} from "@/lib/park-guides";
import { PricingDisclosure } from "@/components/pricing-disclosure";
import { FloridaPricingTools } from "@/components/florida-pricing-tools";
import { ResidentPassOptions } from "@/components/resident-pass-options";
import { ParkResultArtwork, ParkArtworkCredit } from "@/components/park-result-artwork";
import {plannerParks} from "@/lib/park-planner";
import { GuidePriceLink } from "@/components/guide-price-link";
import { guidePriceQuotes } from "@/lib/ticket-prices";

export const metadata:Metadata={title:"Florida Theme Park & Attraction Ticket Guides",description:"Compare Florida theme park admission, passes, and packages with AikenAdventures family videos and current ticket links.",alternates:{canonical:DEALS_PATH}};

export default async function DealsPage({searchParams}:{searchParams:Promise<{park?:string|string[]}>}) {
  const query=await searchParams;
  const initialParkSlug=typeof query.park==="string"?query.park:undefined;
  const groups=["Walt Disney World","Universal Orlando","Winter Haven","United Parks","Other Florida attractions"];
  const groupLabel=(group:string)=>group==="Winter Haven"?"LEGOLAND / Peppa Pig":group==="United Parks"?"SeaWorld / Busch Gardens":group;
  return <>
    <header className="archive-header"><div className="section-wrap archive-header-inner">
      <Breadcrumbs trail={[{label:"Ticket Deals"}]} />
      <p className="eyebrow">Theme parks and attractions</p>
      <h1 className="sticker sticker-md">Theme park pricing guides</h1>
      <p className="archive-description">Choose a park for a family travel video guide, admission options, passes and current pricing links. Compare the complete cost for the dates you plan to visit.</p>
      <p className="disclosure">Some ticket links are affiliate links. We may earn a commission at no extra cost to you.</p>
    </div></header>
    <FloridaPricingTools parks={plannerParks()} initialParkSlug={initialParkSlug}/>
    <section className="section-wrap" style={{paddingBlock:"12px"}}><PricingDisclosure eyebrow="Before you buy" id="ticket-buying-tips-title" photo="/images/portfolio/busch-gardens-colorful-tower.webp" title="How we find the best value for our family" hint="Compare the full cost of tickets, bundles, passes and park-day extras."><p>We prioritize making memories together, and we have learned to compare the complete cost of a park day rather than buying whatever has the most impressive discount. Start with your dates, your family’s ages and the parks you really plan to visit.</p><h3>Compare the actual offer, not just the advertised savings</h3><p>Groupon promotions can be great, but the cheapest offer may include a different park, admission type, or date. <a className="text-link" href="https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Fhotels%2F" target="_blank" rel="sponsored noopener noreferrer">Undercover Tourist</a> is a source we’ve used for years, and its strongest potential value is often in eligible vacation bundles. Compare the same dates, room, tickets and a rental car (only if needed) as a package and as separate purchases, then compare the official resort package. Selected bundles add savings on hotels, tickets or prepaid car rentals; availability, minimum stays and booking conditions vary. Don't assume a bundle is always the least expensive.</p><h3>Look at local attraction passes and membership discounts</h3><p>If you’re going to several attractions in one city, compare the individual tickets with an eligible multi-attraction pass. <a href="https://www.anrdoezrs.net/click-100656272-15482517" target="_blank" rel="sponsored noopener noreferrer">Entertainment.com</a> is a paid membership service with potential local attraction, dining and hotel discounts. Verify exact eligibility and the membership cost; a promotional percentage is not a guaranteed saving.</p><h3>Budget for the extras</h3><p>Before committing to a park ticket, write down the whole family's expected cost: admission for every eligible guest, parking per vehicle, dining and drinks, locker rentals (especially for coaster and water park days), and optional stroller, cabana or ride upgrades. At SeaWorld, Busch Gardens, Aquatica and Adventure Island, compare ticket-plus-dining bundles with separate admission and the meals you expect to buy. At Universal, selected standard ride lockers are free while you ride, but all-day or larger lockers may cost extra. Check parking benefits from passes or packages; don’t pay twice for something included. Discovery Cove and Disney water parks have different inclusions. Our individual guides link to current official details.</p><div style={{display:"flex",gap:"12px 20px",flexWrap:"wrap"}}><Link className="text-link" href="/best-deals-for-florida-family-travel">Our Florida attraction pass guide</Link><Link className="text-link" href="/how-to-afford-disney-world">How we afford Disney World</Link><Link className="text-link" href="/ultimate-guide-to-seaworld-pricing-aquatica">Our SeaWorld family pricing advice</Link></div></PricingDisclosure></section>
    <section className="section-wrap" style={{paddingBlock:12}}><ResidentPassOptions/></section>
    <section className="section-wrap pricing-water-comparison" style={{paddingBlock:12}} aria-labelledby="water-comparison-title">
      <article className="ticket-card pricing-water-comparison-card">
        <Link href="/parks/water-parks" className="ticket-card-image" tabIndex={-1} aria-hidden="true"><Image src="/images/parks/aquatica-waterpark.webp" alt="" fill sizes="(max-width:850px) 100vw, 480px"/></Link>
        <div className="ticket-card-body"><p className="eyebrow">Compare water parks across Florida</p><h2 id="water-comparison-title"><Link href="/parks/water-parks">Florida Water Parks Pricing Comparison</Link></h2><p>Compare Disney, Aquatica, Adventure Island, Volcano Bay, LEGOLAND and regional water parks in one place.</p><Link className="button reverse" href="/parks/water-parks">Compare water park prices →</Link></div>
      </article>
    </section>
    <div className="section-wrap" style={{paddingBlock:12}}><p className="eyebrow">Browse individual pricing guides</p><nav className="show-jump" aria-label="Jump to a park group">{groups.map(group=><a key={group} href={"#"+("group-"+group.toLowerCase().replaceAll(" ","-"))}>{groupLabel(group)}</a>)}<Link href="/parks/water-parks">Water park comparison</Link></nav></div>
    <div className="section-wrap pricing-directory">
      {groups.map(group=><section key={group} id={("group-"+group.toLowerCase().replaceAll(" ","-"))} style={{marginBottom:48}}>
        <div className="section-heading"><h2>{groupLabel(group)}</h2></div>
        <div className="ticket-grid">
          {pricingGuides.filter(p=>p.group===group).sort((a,b)=>group==="United Parks" ? ["seaworld-orlando","aquatica-orlando","discovery-cove","busch-gardens-tampa","adventure-island"].indexOf(a.slug)-["seaworld-orlando","aquatica-orlando","discovery-cove","busch-gardens-tampa","adventure-island"].indexOf(b.slug) : 0).map(park=>{
            const legacy=Object.entries(legacyParkSlugs).find(([,slug])=>slug===park.slug)?.[0]??park.slug;
            return <article id={legacy} className="ticket-card" key={park.slug}>
              <Link href={"/parks/"+park.slug} className="ticket-card-image" tabIndex={-1} aria-hidden="true"><ParkResultArtwork slug={park.slug} name={park.name}/></Link>
              <div className="ticket-card-body">
                <h3><Link href={"/parks/"+park.slug}>{park.name} Pricing Guide</Link></h3>
                <p>{park.slug==="disney-world" ? "One ticket guide for Magic Kingdom, EPCOT, Hollywood Studios, Animal Kingdom and both Disney water parks." : park.slug==="universal-orlando" ? "One shared ticket guide for Universal Studios Florida, Islands of Adventure and Epic Universe, plus Volcano Bay water park options." : park.slug==="legoland" ? "LEGOLAND Florida theme park, water park and resort ticket combinations." : park.featured?"Family video & current ticket options":"Current ticket options & planning tips"}</p>
                {park.slug==="disney-world" ? <div style={{display:"flex",flexWrap:"wrap",gap:"6px 12px",fontSize:"0.88rem",marginBottom:10}}>{disneyThemeParkSlugs.map((slug,index)=><Link key={slug} id={slug} href={"/parks/"+slug}>{["Magic Kingdom","EPCOT","Hollywood Studios","Animal Kingdom"][index]}</Link>)}</div>:null}
                {park.slug==="universal-orlando" ? <div style={{display:"flex",flexWrap:"wrap",gap:"6px 12px",fontSize:"0.88rem",marginBottom:10}}>{universalThemeParkSlugs.map((slug,index)=><Link key={slug} id={slug} href={"/parks/"+slug}>{["Universal Studios Florida","Islands of Adventure","Epic Universe"][index]}</Link>)}</div>:null}
                {park.slug==="legoland" ? <div style={{fontSize:"0.88rem",marginBottom:10}}><Link id="legoland-water-park" href="/parks/legoland#water-parks">LEGOLAND Water Park tickets &amp; guide</Link></div>:null}
                <GuidePriceLink href={"/parks/"+park.slug} quotes={guidePriceQuotes(park)} />
                <ParkArtworkCredit slug={park.slug}/>
              </div>
            </article>;
          })}
        </div>
      </section>)}
    </div>
    <DiscoveryCarousels first="videos"/>
  </>;
}