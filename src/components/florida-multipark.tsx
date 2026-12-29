import {PricingDisclosure} from "@/components/pricing-disclosure";
import {PriceButton} from "@/components/price-button";
import {priceForOffer} from "@/lib/ticket-prices";
import type {ParkOffer} from "@/lib/park-guides";
import Link from "next/link";
const offers:ParkOffer[]=[
  {
    "label": "Official two-park ticket",
    "href": "https://www.kqzyfj.com/click-100656272-14533359",
    "note": "",
    "affiliate": true
  },
  {
    "label": "Groupon two-park ticket with meals",
    "href": "https://www.tkqlhce.com/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Fgl-seaworld-orlando-54",
    "note": "",
    "affiliate": true
  },
  {
    "label": "Undercover Tourist two-park ticket with meals",
    "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Fseaworld-orlando%2F",
    "note": "",
    "affiliate": true
  },
  {
    "label": "Official three-park ticket",
    "href": "https://www.kqzyfj.com/click-100656272-14533359",
    "note": "",
    "affiliate": true
  },
  {
    "label": "Groupon three-park ticket with meals",
    "href": "https://www.tkqlhce.com/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Fgl-seaworld-orlando-54",
    "note": "",
    "affiliate": true
  },
  {
    "label": "Undercover Tourist three-park ticket with meals",
    "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Fseaworld-orlando%2F",
    "note": "",
    "affiliate": true
  },
  {
    "label": "Official unlimited four-park ticket",
    "href": "https://www.kqzyfj.com/click-100656272-14533359",
    "note": "",
    "affiliate": true
  },
  {
    "label": "Undercover Tourist unlimited four-park ticket",
    "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Fseaworld-orlando%2F",
    "note": "",
    "affiliate": true
  },
  {
    "label": "SeaWorld + Aquatica Bronze pass",
    "href": "https://www.tkqlhce.com/click-100656272-14533359?url=https%3A%2F%2Fseaworld.com%2Forlando%2Fannual-pass%2F",
    "note": "",
    "affiliate": true
  },
  {
    "label": "Busch Gardens + Adventure Island Bronze pass",
    "href": "https://buschgardens.com/tampa/annual-pass/",
    "note": "",
    "affiliate": false
  },
  {
    "label": "Four Florida parks Bronze pass",
    "href": "https://www.tkqlhce.com/click-100656272-14533359?url=https%3A%2F%2Fseaworld.com%2Forlando%2Fannual-pass%2F",
    "note": "",
    "affiliate": true
  },
  {
    "label": "Platinum pass",
    "href": "https://www.tkqlhce.com/click-100656272-14533359?url=https%3A%2F%2Fseaworld.com%2Forlando%2Fannual-pass%2F",
    "note": "",
    "affiliate": true
  },
  {
    "label": "CityPASS — Florida 2-park ticket",
    "href": "https://www.anrdoezrs.net/click-100656272-14557052",
    "note": "Select SeaWorld Orlando’s Florida 2-Park Ticket in the Orlando CityPASS listing. No meals are advertised as included.",
    "affiliate": true
  }
];
const groups=[{title:"Two park visits",description:"Two separate single-park days within 14 days. Compare ticket-only and meal-voucher bundles.",indices:[0,1,2,12]},{title:"Three park visits",description:"Three separate single-park days within 14 days. Meal bundles include one voucher per visit.",indices:[3,4,5]},{title:"Four parks, unlimited visits",description:"Visit SeaWorld Orlando, Aquatica, Busch Gardens Tampa and Adventure Island for 14 consecutive days; general parking included.",indices:[6,7]},{title:"Annual passes for repeat visits",description:"Annual pass tiers and benefits differ. Bronze has blockout dates and generally does not include free parking. Prices are annual totals, not monthly installments.",indices:[8,9,10,11]}];
function ParkOfferGroup({group,showTitle=true}:{group:(typeof groups)[number];showTitle?:boolean}){
 return <div style={{borderTop:"1px solid #d1e0e8",padding:"18px 0"}}>
   {showTitle?<h3>{group.title}</h3>:null}<p>{group.description}</p>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(220px,100%),1fr))",gap:12}}>
     {group.indices.map(i=>{const offer=offers[i];return <div key={offer.label} style={{border:"1px solid #d1e0e8",borderRadius:12,padding:12,background:"#fff"}}><h4>{offer.label}</h4>{i===12?<p>{offer.note}</p>:i===2||i===5?<p>Undercover Tourist is worth a look if you plan to spend several days at the parks and want meals included. Compare the full package with the cost of buying tickets and meals separately.</p>:i===7?<p>If your family wants the freedom to visit all four parks, compare this Undercover Tourist package with the official unlimited ticket.</p>:null}<PriceButton offer={offer} quote={priceForOffer("florida-multi-park",offer)} merchantLabel={i===12?"CityPASS":i===1||i===4?"Groupon":i===2||i===5||i===7?"Undercover Tourist":"Official pricing"}/></div>})}
   </div>
 </div>;
}
export function FloridaMultiParkSection({showWaterLink=true,parkAnnualOffers=[]}:{showWaterLink?:boolean;parkAnnualOffers?:{parkSlug:string;offer:ParkOffer}[]}){
 return <>
  <div style={{margin:"20px 0"}}><PricingDisclosure id="multi-park-tickets" eyebrow="More than one park?" title="Compare multi-park tickets" hint="Two-park, three-park and unlimited four-park tickets, including dining options.">
    <p>Combine SeaWorld Orlando, Busch Gardens Tampa, Aquatica and Adventure Island for your vacation. Two- and three-visit tickets are not same-day park-hoppers; compare the unlimited option if you want flexibility. Water parks have seasonal hours. Discovery Cove requires separate admission; some packages include access to other parks.</p>
    {groups.slice(0,3).map(group=><ParkOfferGroup key={group.title} group={group}/>)}
    <p>Compare actual checkout totals, ages, dates, parking and meal inclusions. Some links are affiliate links.</p>
    {showWaterLink?<Link href="/parks/water-parks" className="text-link">Compare Florida water park prices</Link>:null}
  </PricingDisclosure></div>
  <div style={{margin:"20px 0"}}><PricingDisclosure id="annual-passes" eyebrow="Planning repeat visits?" title="Compare annual passes" hint="Single-park and multi-park passes, parking benefits and blockout dates.">
    <p>If you plan to visit more than once, compare the cost and benefits of an annual pass with buying individual multi-park tickets.</p>
    {parkAnnualOffers.length?<div style={{display:"grid",gap:12,gridTemplateColumns:"repeat(auto-fit,minmax(min(220px,100%),1fr))",margin:"18px 0"}}>{parkAnnualOffers.map(({parkSlug,offer})=><article key={parkSlug+offer.label} style={{border:"1px solid #d1e0e8",borderRadius:12,padding:12,background:"#fff"}}><h3>{offer.label}</h3><p>{offer.note}</p><PriceButton offer={offer} quote={priceForOffer(parkSlug,offer)}/></article>)}</div>:null}
    <h3>Compare two-park and multi-park passes</h3>
    <ParkOfferGroup group={groups[3]} showTitle={false}/>
    <p>Check the specific parks included, blockout dates, parking benefits, total annual cost and renewal terms before buying. Some links are affiliate links.</p>
  </PricingDisclosure></div>
 </>;
}
