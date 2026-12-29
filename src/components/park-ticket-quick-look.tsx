"use client";

import Link from "next/link";
import {useEffect,useState} from "react";
import type {ParkOffer} from "@/lib/park-guides";
import type {TicketPrice} from "@/lib/ticket-prices";

type OfferRow={offer:ParkOffer;quote?:TicketPrice};
const price=(amount:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(amount);
const stamp=(d:string)=>new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}).format(new Date(d));
const extras=/annual passes?|season(al)? passes?|dining & encounters|dining and upgrades|upgrades|parking only|all.day dining|admission not included|add-on|upgrade alone/i;
const restricted=/^\s*(?:weekday\s+|regular\s+)?child\s+age|child ages?\s+\d+\s*(?:[–-]\s*\d+)?\s*;/i;
const merchant=(o:ParkOffer)=>/groupon|15736243/i.test(o.label+" "+o.href)?"Groupon":/undercover tourist|undercovertourist|11556282/i.test(o.label+" "+o.href)?"Undercover Tourist":/citypass/i.test(o.label+" "+o.href)?"CityPASS":/entertainment/i.test(o.label+" "+o.href)?"Entertainment.com":/attractiontickets\.com/i.test(o.href)?"AttractionTickets.com":/bestoforlando|visitorlando/i.test(o.href)?"Visit Orlando":/14533359/.test(o.href)?"Official park":o.affiliate?"Ticket partner":"Official site";

function current(q:TicketPrice|undefined,offer:ParkOffer,now:number):q is TicketPrice{
 return Boolean(q&&q.offerLabel===offer.label&&q.href===offer.href&&Number.isFinite(q.amount)&&q.amount>0&&Date.parse(q.checkedAt)<=now&&now<Date.parse(q.expiresAt));
}

export function ParkTicketQuickLook({slug,rows,detailTarget="#tickets"}:{slug:string;rows:OfferRow[];detailTarget?:string}){
 const [now,setNow]=useState(0);
 useEffect(()=>{const sync=()=>setNow(Date.now());sync();const timer=window.setInterval(sync,15000);window.addEventListener("focus",sync);document.addEventListener("visibilitychange",sync);return()=>{window.clearInterval(timer);window.removeEventListener("focus",sync);document.removeEventListener("visibilitychange",sync)}},[]);
 const tickets=rows.filter(({offer,quote})=>!extras.test(offer.label)&&!(quote&&extras.test(quote.description)));
 const visible=tickets.map(({offer,quote})=>({offer,quote:current(quote,offer,now)?quote:undefined}));
 const candidates=visible.flatMap(({quote})=>quote&&quote.unit==="per person"&&!/Florida ID required|residency proof required|Florida resident|membership required|child combo/i.test(quote.offerLabel+" "+quote.description)&&!restricted.test(quote.description)&&!extras.test(quote.description)?[quote]:[]);
 // Prefer ordinary adult/public admission; keep package restrictions explicit if that is the only quote.
 const singleDay=candidates.filter(q=>!/(?:[2-9]|two|three|four)[ -]day (?:package|ticket)|multi.attraction pass|per season|seasonal pass/i.test(q.description));
 const best=(singleDay.length?singleDay:candidates).sort((a,b)=>a.amount-b.amount)[0];
 const ordered=[...visible].sort((a,b)=>Number(!a.quote)-Number(!b.quote)||(a.quote?.amount??Infinity)-(b.quote?.amount??Infinity));
 return <section aria-label="Quick ticket pricing" style={{maxWidth:880,margin:"0 auto 18px",padding:"clamp(14px,3vw,22px)",border:"1px solid var(--line)",borderRadius:16,background:"var(--wash)"}}>
  <p className="eyebrow" style={{margin:"0 0 5px"}}>Ticket prices at a glance</p>
  <div aria-live="polite">
   {best?<><div style={{display:"flex",alignItems:"baseline",gap:8,flexWrap:"wrap"}}><span style={{fontSize:"1rem",fontWeight:700}}>From</span><strong style={{fontSize:"clamp(30px,6vw,42px)",lineHeight:1.1,color:"var(--blue)"}}>{price(best.amount)}</strong><span style={{color:"var(--muted)"}}>{best.unit}</span></div><p style={{margin:"7px 0 4px",fontSize:14,lineHeight:1.45}}>{best.description}. {best.tax}</p><p style={{margin:"0 0 10px",fontSize:12,color:"var(--muted)"}}>Price checked {stamp(best.checkedAt)}. Confirm your dates and checkout total.</p></>:<><strong style={{fontSize:22}}>Check current admission prices</strong><p style={{fontSize:14,margin:"6px 0 10px",color:"var(--muted)"}}>{now?"No current public starting price is verified for this exact ticket.":"Checking current ticket prices…"}</p></>}
  </div>
  <details style={{borderTop:"1px solid var(--line)",paddingTop:10}}>
   <summary style={{cursor:"pointer",fontWeight:800,color:"var(--blue)",padding:"8px 0",fontSize:17}}>Compare ticket sellers</summary>
   <p style={{fontSize:13,color:"var(--muted)",margin:"6px 0 12px"}}>Compare the same admission, dates and inclusions. These are starting prices, not a guarantee of the lowest checkout total.</p>
   {ordered.length?<ul style={{listStyle:"none",margin:0,padding:0}}>
     {ordered.map(({offer,quote})=><li key={offer.label+offer.href} style={{borderTop:"1px solid var(--line)",padding:"12px 0"}}>
      <div style={{display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"baseline",gap:"5px 12px"}}><strong style={{fontSize:16}}>{merchant(offer)} <span style={{fontWeight:400,fontSize:13,color:"var(--muted)"}}>· {offer.label}</span></strong><strong style={{fontSize:18,color:"var(--blue)"}}>{quote?price(quote.amount):"Check current price"}</strong></div>
      <p style={{fontSize:13,lineHeight:1.45,margin:"5px 0"}}>{quote?quote.description+". "+quote.unit+". "+quote.tax:offer.note}</p>
      {quote?<p style={{fontSize:12,margin:"3px 0",color:"var(--muted)"}}>Checked {stamp(quote.checkedAt)}</p>:null}
      <a className="text-link" href={offer.href} target="_blank" rel={offer.affiliate?"sponsored noopener noreferrer":"noopener noreferrer"}>{merchant(offer)==="CityPASS"?"View Orlando ticket listing":"View offer"}</a>
     </li>)}
   </ul>:<p>See the full park guide for available ticket options.</p>}
   {ordered.some(r=>r.offer.affiliate)?<p style={{fontSize:12,color:"var(--muted)",margin:"8px 0"}}>Some offers are affiliate links; we may earn a commission at no extra cost to you.</p>:null}
   <div style={{display:"flex",gap:"10px 20px",flexWrap:"wrap",marginTop:12}}><a className="text-link" href={detailTarget}>Explore full ticket options, packages &amp; passes</a><Link className="text-link" href={"/best-deals-attraction-tickets?park="+encodeURIComponent(slug)+"#park-day-planner"}>Estimate your family’s ticket cost</Link></div>
  </details>
 </section>;
}
