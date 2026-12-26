"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import type {CityDealGroup,CityOffer} from "@/lib/city-deals";
import "./city-deal-widget.css";

const dollars=(amount:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(amount);
const fresh=(offer:CityOffer,now:number)=>Boolean(offer.quote&&offer.quote.amount>0&&Date.parse(offer.quote.checkedAt)<=now&&now<Date.parse(offer.quote.expiresAt));
function OfferButton({offer,now}:{offer:CityOffer;now:number}){
 const quote=fresh(offer,now)?offer.quote:undefined;
 return <div className="city-deal-offer">
   {quote?<p><strong>{quote.unit}.</strong> {quote.description} {quote.tax}</p>:<p>{offer.note}</p>}
   <a className="city-deal-cta" href={offer.href} target="_blank" rel={offer.affiliate?"sponsored noopener noreferrer":"noopener noreferrer"} aria-label={offer.merchant+(quote?" from "+dollars(quote.amount)+", "+quote.unit:": check current pricing")}>
    <span>{offer.merchant}</span><strong>{quote?"From "+dollars(quote.amount):"Check price"} <span aria-hidden="true">↗</span></strong>
   </a>
   {quote?<small>Checked {new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",month:"short",day:"numeric"}).format(new Date(quote.checkedAt))} · confirm at checkout</small>:null}
 </div>;
}
export function CityDealWidget({groups,selectedCity,onCityChange,browseOnly=false}:{groups:CityDealGroup[];selectedCity?:string;onCityChange?:(city:string)=>void;browseOnly?:boolean}){
 const [selection,setSelection]=useState(""),[expandedFor,setExpandedFor]=useState(""),[now,setNow]=useState(0);
 useEffect(()=>{const tick=()=>setNow(Date.now());tick();const id=window.setInterval(tick,15000);window.addEventListener("focus",tick);return()=>{window.clearInterval(id);window.removeEventListener("focus",tick);};},[]);
 const group=groups.find(g=>g.city===(selectedCity??selection))??groups[0];if(!group)return null;
 const expanded=expandedFor===group.city;
 // Expired local promotions disappear from the widget. Existing permanent park
 // ticket sources remain as ordinary unpriced links until a new quote is verified.
 const attractions=group.attractions.map(a=>({...a,offers:a.offers.filter(o=>!o.local||!now||fresh(o,now))})).filter(a=>a.offers.length);
 const shown=expanded?attractions:attractions.slice(0,3);
 return <section className="city-deals" aria-label={"Attraction ticket deals near "+group.city}>
   <div className="city-deal-heading">
     <span className="city-deal-icon" aria-hidden="true"><svg width="32" height="32" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M7 10h26v7a3 3 0 0 0 0 6v7H7v-7a3 3 0 0 0 0-6Z" strokeLinejoin="round"/><path d="M25 10v4m0 4v4m0 4v4"/><path d="m15 15 1.5 4 4 .5-3 2.5 1 4-3.5-2-3.5 2 1-4-3-2.5 4-.5Z" fill="#ffd98b" strokeWidth="1.4"/></svg></span>
     <div><p className="eyebrow">Make memories for less</p><h2>{browseOnly?"Book activities and experiences":"Find attraction deals near "+group.city}</h2></div>
   </div>
   <p>{browseOnly?"Choose a booking site to browse exciting tours, museums, day trips and other activities. Check each provider for destination coverage and current availability.":"Compare current ticket sources, family outings and local experiences before you go. Prices are starting options, not guaranteed savings."}</p>
   {!browseOnly&&groups.length>1?<label className="city-deal-select">Choose an area<select value={group.city} onChange={e=>{setSelection(e.target.value);setExpandedFor("");onCityChange?.(e.target.value);}}>{groups.map(g=><option value={g.city} key={g.city}>{g.city}</option>)}</select></label>:null}
   {browseOnly?null:shown.length?<div className="city-deal-list">{shown.map(attraction=><article className="city-deal-card" key={group.city+"-"+attraction.key}>
      <div className="city-deal-name">{attraction.image?<img src={attraction.image} alt="" loading="lazy"/>:null}<div><p>{attraction.location}</p><h3>{attraction.name}</h3>{attraction.guide?<Link className="city-deal-guide" href={attraction.guide}>Our pricing guide →</Link>:null}</div></div>
      <div className="city-deal-options">{attraction.offers.slice(0,2).map((offer,i)=><OfferButton key={offer.href+"-"+i} offer={offer} now={now}/>)}
        {attraction.offers.length>2?<details><summary>See {attraction.offers.length-2} more ticket options</summary>{attraction.offers.slice(2).map((offer,i)=><OfferButton key={offer.href+"-"+i} offer={offer} now={now}/>)}</details>:null}
      </div>
   </article>)}</div>:<p className="city-deal-empty">No individual ticket price has been verified here yet. Search nearby deals below to see what is currently available.</p>}
   {!browseOnly&&attractions.length>3?<button type="button" className="city-deal-more" aria-expanded={expanded} onClick={()=>setExpandedFor(expanded?"":group.city)}>{expanded?"Show fewer offers":"Show "+(attractions.length-3)+" more attractions"} <span aria-hidden="true">{expanded?"−":"+"}</span></button>:null}
   <div className="city-deal-browse"><h3>{browseOnly?"Choose where to browse":"Find more local discounts"}</h3>
     {group.groupon?<a href={group.groupon} rel="sponsored noopener noreferrer" target="_blank"><span><strong>Groupon</strong><small>{browseOnly?"Browse local deals where available; choose your destination on Groupon.":"Browse activities around "+group.city+"; check the location and current offer."}</small></span><b>Browse ↗</b></a>:null}
     {group.entertainment?<a href={group.entertainment} rel="sponsored noopener noreferrer" target="_blank"><span><strong>Entertainment.com</strong><small>{browseOnly?"Browse participating locations and coupons; paid membership terms apply.":"Paid membership with local coupons; check participating attractions and membership terms."}</small></span><b>Explore ↗</b></a>:null}
     <a href={group.activities} rel="sponsored noopener noreferrer" target="_blank"><span><strong>GetYourGuide · via Stay22</strong><small>Find tours, excursions and experiences in {group.city}. Check live availability and prices.</small></span><b>Browse ↗</b></a>
   </div>
   <p className="city-deal-disclosure">Some links are affiliate links; we may earn a commission at no extra cost to you. Availability, fees, eligibility and dates vary. Independent listings are not necessarily places we’ve personally visited.</p>
 </section>;
}
