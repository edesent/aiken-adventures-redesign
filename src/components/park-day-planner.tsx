"use client";
import {ToolSection} from "@/components/tool-section";
import {ParkResultArtwork} from "@/components/park-result-artwork";
import {useEffect,useState} from "react";
import Link from "next/link";
import type {DisneyPlanSelection} from "@/components/disney-park-matcher";
import type {ParkOffer} from "@/lib/park-guides";
import type {TicketPrice} from "@/lib/ticket-prices";
import {PriceButton} from "@/components/price-button";
import {ParkPrepLinks} from "@/components/journey-prep";
export type PlannerPark={slug:string;name:string;group:string;image?:string;offers:ParkOffer[];quotes:TicketPrice[];featured?:{id:string;title:string}|null;article?:{slug:string;title:string};articleHub:string;videoHub:string;};
const dollars=(n:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n);
const excludes=/annual pass|seasonal pass|all-day dining|park admission not included|merlin pass|per pass|upgrade alone/i;
const freeUnder:Record<string,number>={"seaworld-orlando":3,"crayola-experience":3,"legoland":2,"peppa-pig":2,"typhoon-lagoon":3,"blizzard-beach":3,"disney-world":3,"magic-kingdom":3,"epcot":3,"hollywood-studios":3,"animal-kingdom":3};
function familyEstimate(q:TicketPrice,slug:string,adults:number,children:number[]){
 // Ripley’s age 12+ break differs from this form’s 10+ bucket; do not fabricate a family total.
 if(slug==="ripleys")return null;
 if(q.unit!=="per person"||excludes.test(q.description))return null;
 const childPrice=q.description.match(/child(?:ren)?\s+ages?\s+3[–-]9\s+\$([\d.]+)/i);
 const ageFloor=q.description.match(/ages?\s+(2|3)\+/i);
 let subtotal=adults*q.amount;
 for(const age of children){
   if(freeUnder[slug]!==undefined&&age<freeUnder[slug])continue;
   if(childPrice&&age>=3){subtotal+=Number(childPrice[1]);continue;}
   if(ageFloor&&age>=Number(ageFloor[1])&&!childPrice){subtotal+=q.amount;continue;}
   return null;
 }
 if(!children.length&&!/adult|ages?\s+[23]\+|one.day|single.day|1.day|day resort|day ticket/i.test(q.description))return null;
 return subtotal;
}
const merchant=(o:ParkOffer)=>/groupon/i.test(o.label)||/15736243/.test(o.href)?"Groupon":/undercover tourist/i.test(o.label)||/11556282/.test(o.href)?"Undercover Tourist":o.affiliate?"Ticket seller":"Official site";
export function ParkDayPlanner({parks,disneySelection}:{parks:PlannerPark[];disneySelection?:DisneyPlanSelection|null}){
 const [slug,setSlug]=useState(disneySelection?.slug&&parks.some(p=>p.slug===disneySelection.slug)?disneySelection.slug:"");
 const [adults,setAdults]=useState(2+(disneySelection?.childAges.filter(age=>age>=10).length??0));
 const [children,setChildren]=useState<number[]>(disneySelection?disneySelection.childAges.filter(age=>age<10):[4,7]);
 useEffect(()=>{if(disneySelection){setSlug(disneySelection.slug);setAdults(2+disneySelection.childAges.filter(age=>age>=10).length);setChildren(disneySelection.childAges.filter(age=>age<10));}},[disneySelection]);
 const [now,setNow]=useState(0);
 useEffect(()=>{const sync=()=>setNow(Date.now());sync();const timer=window.setInterval(sync,15000);window.addEventListener("focus",sync);return()=>{window.clearInterval(timer);window.removeEventListener("focus",sync)}},[]);
 const park=parks.find(p=>p.slug===slug);if(!parks.length)return null;
 const quotes=(park?.quotes??[]).filter(q=>Number.isFinite(q.amount)&&q.amount>0&&Date.parse(q.checkedAt)<=now&&now<Date.parse(q.expiresAt)&&!excludes.test(q.description)&&q.unit==="per person").sort((a,b)=>a.amount-b.amount);
 const known=quotes.map(q=>({q,total:familyEstimate(q,park?.slug??"",adults,children)})).filter(x=>x.total!==null).sort((a,b)=>(a.total??Infinity)-(b.total??Infinity))[0];
 const groups=[...new Set(parks.map(p=>p.group))];
 const changeKids=(n:number)=>setChildren(prev=>Array.from({length:Math.min(8,Math.max(0,n))},(_,i)=>prev[i]??5));
 return <section className="section-wrap park-day-planner-section" id="park-day-planner" aria-labelledby="park-day-planner-title">
  <div className="park-day-planner">
   <div className="park-planner-header"><div><p className="eyebrow">Plan smarter before you book</p><h2 id="park-day-planner-title">Build your perfect Florida park day</h2><p>Pick your park and family size to compare verified ticket options and find the guides that help make the most of your visit.</p></div><span className="planner-stamp" aria-hidden="true">FAMILY<br/>DAY OUT</span></div>
   <ToolSection number={1} title="Choose your park & family" hint={park?park.name+" · "+(adults+children.length)+" guests":"Select your destination"} initialOpen><div className="park-planner-grid" style={park?undefined:{gridTemplateColumns:"minmax(0,1fr)"}}>
    <div className="park-planner-fields">
     {disneySelection&&park?.slug===disneySelection.slug?<p className="planner-note"><strong>From your park quiz:</strong> We’ve carried over {disneySelection.parkLabel||"your selected park"} and children’s ages. We assumed two adults; guests age 10 and up use adult ticket pricing. Adjust your party below.</p>:null}
     <label>Where are you headed?<select value={park?.slug??""} onChange={e=>setSlug(e.target.value)}><option value="">Select a park</option>{groups.map(group=><optgroup label={group} key={group}>{parks.filter(p=>p.group===group).map(p=><option key={p.slug} value={p.slug}>{p.name}</option>)}</optgroup>)}</select></label>
     {park?<><div className="planner-party">
      <label>Adults / guests age 10+<select value={adults} onChange={e=>setAdults(Number(e.target.value))}>{Array.from({length:12},(_,i)=>i+1).map(n=><option key={n} value={n}>{n}</option>)}</select></label>
      <label>Children under 10<select value={children.length} onChange={e=>changeKids(Number(e.target.value))}>{Array.from({length:9},(_,i)=>i).map(n=><option key={n} value={n}>{n}</option>)}</select></label>
     </div>
     {children.length>0?<fieldset className="planner-child-ages"><legend>Children’s ages on your visit</legend><div>{children.map((age,i)=><label key={i}>Child {i+1}<select value={age} onChange={e=>setChildren(prev=>prev.map((a,j)=>j===i?Number(e.target.value):a))}>{Array.from({length:10},(_,j)=>j).map(n=><option key={n} value={n}>{n===0?"Under 1":n}</option>)}</select></label>)}</div></fieldset>:null}
     <p className="planner-note">Children’s rates and free-entry rules vary by park. We only calculate a family starting estimate when a current ticket quote explicitly supports the ages selected.</p>
     <Link className="button" href={["magic-kingdom","epcot","hollywood-studios","animal-kingdom"].includes(park.slug)?"/parks/disney-world?park="+park.slug+"#tickets":["universal-studios-florida","islands-of-adventure","epic-universe","volcano-bay"].includes(park.slug)?"/parks/universal-orlando#"+(park.slug==="volcano-bay"?"water-parks":park.slug):park.slug==="legoland-water-park"?"/parks/legoland#water-parks":"/parks/"+park.slug}>Open {park.name} pricing guide <span aria-hidden="true">→</span></Link>
    </>:null}</div>
    {park?<div className="park-planner-result" aria-live="polite">
     <ParkResultArtwork slug={park.slug} name={park.name}/>
     <div className="park-planner-summary"><p className="eyebrow">Your park-day plan</p><h3>{park.name}</h3><p>{adults+children.length} guests · {adults} age 10+{children.length?" · "+children.length+" children":""}</p>
      {known?<><p className="planner-total-label">Verified starting ticket estimate</p><strong className="planner-total">{dollars(known.total!)}</strong><p className="planner-detail">{known.q.description}. {known.q.tax} This is the selected ticket offer only, not your complete trip cost. Dates, availability and fees can change.</p><p className="planner-checked">Checked {new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",month:"short",day:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}).format(new Date(known.q.checkedAt))}</p></>:quotes.length?<><p className="planner-total-label">Verified ticket option from</p><strong className="planner-total">{dollars(quotes[0].amount)}</strong><p className="planner-detail">{quotes[0].description}. {quotes[0].tax} A full family estimate requires confirmed rates for every selected age; use the seller links below. Plan other expenses separately.</p></>:<p className="planner-detail">{now?"No current price is verified for this exact attraction. Check the seller for your selected dates, ages and ticket type.":"Checking current ticket options…"}</p>}
     </div>
    </div>:null}
   </div></ToolSection>
   {park?<><ToolSection number={2} title="Compare ticket options" hint={quotes.length?quotes.length+" currently verified quotes":"See current prices from ticket sellers"}><div className="park-planner-options">
     <h3>Compare ticket options</h3><p>Offers may include different parks or visit lengths. Compare like-for-like and the checkout total.</p>
     <div className="planner-option-grid">{(quotes.length?quotes.slice(0,3).map(q=>({q,offer:park.offers.find(o=>o.label===q.offerLabel&&o.href===q.href)})).filter(x=>!!x.offer):park.offers.slice(0,3).map(offer=>({offer,q:undefined}))).map(({q,offer})=>offer?<article key={offer.label} className="planner-option"><h4>{offer.label}</h4><PriceButton offer={offer} quote={q} merchantLabel={merchant(offer)}/></article>:null)}</div>
   </div></ToolSection>
   <ToolSection number={3} title="Budget for the whole park day" hint="Parking, dining, lockers and ticket-bundle advice"><aside aria-label="Complete your park-day budget" style={{border:"1px solid #e8d4ad",borderRadius:16,padding:"15px 17px",background:"#fff6e3",margin:"18px 0",color:"#153f55"}}>
     <p className="eyebrow" style={{margin:"0 0 5px"}}>Before you book</p><h3 style={{margin:"0 0 7px"}}>Budget for the whole park day</h3>
     {park.slug==="discovery-cove"?<p>Discovery Cove includes meals, drinks, lockers and its own parking in day-resort admission. Check the terms for add-on experiences or other parks.</p>:<p>In addition to the tickets, price the meals and drinks your family will need, parking per vehicle and locker rentals (especially for rides or water parks). Check whether your ticket, package or pass already includes any of these costs.</p>}
     {park.offers.some(o=>merchant(o)==="Undercover Tourist")?<p>{park.group==="Walt Disney World"?"Undercover Tourist is our favorite source for discounted Disney World tickets.":"Undercover Tourist is one of our go-to places to look for discounted attraction tickets."} If you&rsquo;re planning a vacation, you can often save even more by bundling your tickets with your hotel stay and a rental car if you need one. Compare the total with booking each part of your trip separately.</p>:null}
     <Link className="text-link" href={"/parks/"+park.slug+"#booking-advice"}>See our park-specific buying advice</Link>
   </aside></ToolSection>
   <ToolSection title="Make the most of your park day" hint="Our videos, guides and packing advice"><div className="planner-related">
     <div><p className="eyebrow">Watch &amp; read before you go</p><h3>Make the most of your park day</h3></div>
     <div>{park.featured?<a className="text-link" href={"https://www.youtube.com/watch?v="+park.featured.id} target="_blank" rel="noopener noreferrer">Watch our park video</a>:<Link className="text-link" href={park.videoHub}>Explore related videos</Link>}<Link className="text-link" href={park.article?"/"+park.article.slug:park.articleHub}>{park.article?"Read our related guide":"Explore related articles"}</Link></div>
   </div>
   <ParkPrepLinks park={park.slug} childAges={children}/></ToolSection>
   <p className="planner-note">Ticket prices are refreshed regularly; expired or unverified quotes are hidden automatically. Some links are affiliate links.</p></>:null}
  </div>
 </section>;
}
