import type {Metadata} from "next";
import Link from "next/link";
import {Breadcrumbs} from "@/components/breadcrumbs";
import {DiscoveryCarousels} from "@/components/article-hub-footer";
import {PriceButton} from "@/components/price-button";
import {getParkGuide} from "@/lib/park-guides";
import {priceForOffer} from "@/lib/ticket-prices";
import {FloridaMultiParkSection} from "@/components/florida-multipark";
import styles from "../[slug]/park-guide.module.css";
export const metadata:Metadata={title:"Florida Water Park Pricing Comparison",description:"Compare Florida water park admission, discounts, passes and multi-park options in one guide.",alternates:{canonical:"/parks/water-parks"}};
const parks=[
{slug:"aquatica-orlando",region:"Orlando"},
{slug:"adventure-island",region:"Tampa"},
{slug:"typhoon-lagoon",name:"Disney’s Typhoon Lagoon & Blizzard Beach",region:"Walt Disney World",note:"Same water park ticket is valid at whichever of the two parks is open. Check dates and blockouts."},
{slug:"volcano-bay",region:"Universal Orlando",note:"Check the reopening calendar before buying; the available quote may be a multi-day, multi-park package, not water-park-only admission."},
{slug:"legoland-water-park",region:"Winter Haven",note:"Compare resort combinations that explicitly include the water park; a pass or resort combo is not a standalone day ticket."}
];
const regional=[
{name:"Island H2O Water Park",region:"Kissimmee",href:"https://islandh2owaterpark.com/daily-tickets/",note:"2027 day-ticket details pending."},
{name:"Daytona Lagoon",region:"Daytona Beach",href:"https://daytonalagoon.com/tickets-and-passes/day-tickets/",note:"Water park day tickets and adventure park combinations."},
{name:"Rapids Water Park",region:"Riviera Beach",href:"https://rapidswaterpark.com/tickets-cabanas/daily-tickets/",note:"Compare date validity, day tickets and 2027 season passes."},
{name:"Sun Splash Family Waterpark",region:"Cape Coral",href:"https://sunsplashwaterpark.com/",note:"Compare 2027 season passes and day tickets when available."},
{name:"Splash Harbour Water Park",region:"Indian Rocks Beach",href:"https://www.splashharbourwaterpark.com/tickets/",note:"Compare weekday, weekend and eligible Florida-resident rates."},
{name:"Big Kahuna’s Water & Adventure Park",region:"Destin",href:"https://bigkahunas.com/destin/tickets-and-deals/",note:"Seasonal reopening; compare date-specific and flexible tickets."},
{name:"Shipwreck Island Waterpark",region:"Panama City Beach",href:"https://shipwreckisland.com/tickets-and-deals/",note:"Seasonal reopening; compare day tickets and season passes."},
{name:"Buccaneer Bay at Weeki Wachee Springs",region:"Weeki Wachee",href:"https://www.floridastateparks.org/WeekiWachee",note:"State park admission; confirm swim area, slides and operating conditions."}
];
export default function WaterParkComparison(){return <>
<div className={styles.shell}><Breadcrumbs trail={[{label:"Pricing Guides",href:"/best-deals-attraction-tickets"},{label:"Florida Water Parks"}]}/>
<header className={styles.header}><p className="eyebrow">Compare before you dive in</p><h1 className="sticker sticker-md">Florida water park pricing guide</h1><p>Compare water park tickets, multi-park packages and seasonal passes side by side. Check opening dates, age requirements, parking and the final price for your family before booking.</p></header>
<img src="/images/parks/aquatica-waterpark.webp" alt="The Aiken family’s Aquatica water park adventure" style={{width:"100%",aspectRatio:"16/9",objectFit:"cover",borderRadius:18,marginBottom:24}}/>
<p className={styles.notice}>Starting prices are shown only when verified and current. Some tickets include additional parks or passes; compare equivalent products. Some links are affiliate links, and we may earn a commission at no extra cost to you.</p>
<section className={styles.block}><h2>Major Florida water parks</h2>{parks.map(item=>{const park=getParkGuide(item.slug);if(!park)return null;return <article key={park.slug} className={styles.offer} style={{marginBottom:18}}><p className="eyebrow">{item.region}</p><h3>{item.name??park.name}</h3>{item.note?<p>{item.note}</p>:null}<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(215px,100%),1fr))",gap:12}}>{park.offers.map(offer=><div key={offer.label} style={{borderTop:"1px solid #d1e0e8",paddingTop:10}}><h4>{offer.label}</h4><PriceButton offer={offer} quote={priceForOffer(park.slug,offer)} merchantLabel={offer.label.includes("Groupon")?"Groupon":offer.label.includes("Undercover Tourist")||offer.label.includes("Compare LEGOLAND")||offer.label==="Compare Universal tickets"?"Undercover Tourist":"Official pricing"}/></div>)}</div><div style={{marginTop:16}}><Link className="text-link" href={"/parks/"+park.slug}>Full pricing guide →</Link>{park.slug==="typhoon-lagoon"?<><span> · </span><Link href="/parks/blizzard-beach">Blizzard Beach guide →</Link></>:null}</div></article>})}</section>
<section className={styles.block}><h2>More water parks around Florida</h2><p>Explore regional water parks, too. Check their own ticket calendars for live pricing and season dates.</p>{regional.map(item=><article className={styles.offer} key={item.name} style={{marginBottom:12}}><p className="eyebrow">{item.region}</p><h3>{item.name}</h3><p>{item.note}</p><PriceButton offer={{label:item.name+" tickets",href:item.href,note:item.note,affiliate:false}} quote={priceForOffer("water-parks", {label:item.name+" tickets",href:item.href})} merchantLabel="Official tickets"/></article>)}</section>
<FloridaMultiParkSection showWaterLink={false}/>
<section className={styles.block}><p className="eyebrow">See the parks in action</p><h2>Watch our Florida water park adventures</h2><Link href="/videos/theme-parks#video-park-water-parks"><img src="/images/parks/aquatica-waterpark.webp" alt="Aquatica water park" loading="lazy" style={{width:"100%",aspectRatio:"16/9",objectFit:"cover",borderRadius:16}}/></Link><Link className="button reverse" href="/videos/theme-parks#video-park-water-parks" style={{marginTop:12}}>Watch water park videos →</Link></section>
</div><DiscoveryCarousels first="videos"/></>}
