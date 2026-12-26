import {PriceButton} from "@/components/price-button";
import {priceForOffer} from "@/lib/ticket-prices";
import type {ParkOffer} from "@/lib/park-guides";
import Link from "next/link";
const offers:ParkOffer[]=[
  {
    "label": "Official two-park ticket",
    "href": "https://www.anrdoezrs.net/click-100656272-13031468?url=https%3A%2F%2Fseaworld.com%2Forlando%2Ftickets%2F",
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
    "href": "https://www.anrdoezrs.net/click-100656272-13031468?url=https%3A%2F%2Fseaworld.com%2Forlando%2Ftickets%2F",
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
    "href": "https://www.anrdoezrs.net/click-100656272-13031468?url=https%3A%2F%2Fseaworld.com%2Forlando%2Ftickets%2F",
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
    "href": "https://www.anrdoezrs.net/click-100656272-13031468?url=https%3A%2F%2Fseaworld.com%2Forlando%2Fannual-pass%2F",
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
    "href": "https://www.anrdoezrs.net/click-100656272-13031468?url=https%3A%2F%2Fseaworld.com%2Forlando%2Fannual-pass%2F",
    "note": "",
    "affiliate": true
  },
  {
    "label": "Platinum pass",
    "href": "https://www.anrdoezrs.net/click-100656272-13031468?url=https%3A%2F%2Fseaworld.com%2Forlando%2Fannual-pass%2F",
    "note": "",
    "affiliate": true
  }
];
const groups=[{title:"Two park visits",description:"Two separate single-park days within 14 days. Compare ticket-only and meal-voucher bundles.",indices:[0,1,2]},{title:"Three park visits",description:"Three separate single-park days within 14 days. Meal bundles include one voucher per visit.",indices:[3,4,5]},{title:"Four parks, unlimited visits",description:"Visit SeaWorld Orlando, Aquatica, Busch Gardens Tampa and Adventure Island for 14 consecutive days; general parking included.",indices:[6,7]},{title:"Annual passes for repeat visits",description:"Annual pass tiers and benefits differ. Bronze has blockout dates and generally does not include free parking. Prices are annual totals, not monthly installments.",indices:[8,9,10,11]}];
export function FloridaMultiParkSection({showWaterLink=true}:{showWaterLink?:boolean}){
return <section id="multi-park-tickets" className="recent-preview-card" style={{padding:"clamp(16px,3vw,32px)",margin:"32px 0",display:"block"}}>
<p className="eyebrow">More than one park?</p><h2>Compare multi-park tickets &amp; annual passes</h2>
<p>Save by combining SeaWorld Orlando, Busch Gardens Tampa, Aquatica and Adventure Island. Two- and three-visit tickets are not same-day park-hoppers; compare the unlimited option if you want flexibility. Water parks have seasonal hours. Discovery Cove requires separate admission; some packages include access to other parks.</p>
{groups.map(group=><div key={group.title} style={{borderTop:"1px solid #d1e0e8",padding:"18px 0"}}><h3>{group.title}</h3><p>{group.description}</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(220px,100%),1fr))",gap:12}}>{group.indices.map(i=>{const offer=offers[i];return <div key={offer.label} style={{border:"1px solid #d1e0e8",borderRadius:12,padding:12}}><h4>{offer.label}</h4><PriceButton offer={offer} quote={priceForOffer("florida-multi-park",offer)} merchantLabel={i===1||i===4?"Groupon":i===2||i===5||i===7?"Undercover Tourist":"Official pricing"}/></div>})}</div></div>)}
<p>Compare actual checkout totals, ages, dates, parking, meal inclusions and pass renewal terms. Some links are affiliate links.</p>{showWaterLink?<Link href="/parks/water-parks" className="text-link">Compare Florida water park prices →</Link>:null}
</section>;}
