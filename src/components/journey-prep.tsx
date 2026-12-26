"use client";
import {useState,type ReactNode} from "react";
import "./journey-prep.css";
import Link from "next/link";
import type {AdventureFilters} from "@/components/adventure-finder";

type Context=AdventureFilters&{park?:string;attraction?:string;city?:string;childAges?:number[]};
type Resource={id:string;title:string;description:string;href:string;image?:string;kind:"Guide"|"Video"|"Official guidance";action:string;products?:{label:string;href:string}[]};
const disney="/surviving-disney-essentials-kit";
const beach="/surviving-the-beach-family-essentials-kit";
const florida="/must-have-items-for-a-visit-to-florida-with-small-children";
const items={
 disney:{id:"disney",title:"Surviving Disney: our park-day essentials",description:"Pack less, walk comfortably, keep devices charged and be ready for changing weather. Our family’s actual product list.",href:disney,image:"/images/posts/surviving-disney-essentials-1.webp",kind:"Guide",action:"Explore our Disney essentials",products:[{label:"Ponchos",href:disney+"#ponchos-2"},{label:"Walking shoes",href:disney+"#great-walking-shoes-6"},{label:"Portable charger",href:disney+"#portable-phone-charger-7"},{label:"Stroller rain cover",href:disney+"#stroller-rain-cover-3"},{label:"Water bottle",href:disney+"#collapsible-water-bottle-11"}]},
 beach:{id:"beach",title:"Surviving the beach: family essentials kit",description:"A lightweight beach-day setup: shade, a bag, spare clothes and things to keep little ones comfortable.",href:beach,image:"/images/posts/2022-06-19-17.11.48.webp",kind:"Guide",action:"Explore our beach essentials",products:[{label:"Beach bag",href:beach+"#beach-bag-3"},{label:"Shade",href:beach+"#beach-umbrella-5"},{label:"Beach blanket",href:beach+"#beach-blanket-7"},{label:"Sun protection",href:beach+"#sunscreen-8"},{label:"Kids' accessories",href:beach+"#children-s-accessories-9"}]},
 florida:{id:"florida",title:"Must-have items for Florida with small children",description:"From the ride there to the day out, use our practical checklist for family outings, parks and restaurants.",href:florida,image:"/images/posts/copy-of-typhoon-lagoon-with-a-toddler-or-preschooler.webp",kind:"Guide",action:"Read our family checklist",products:[{label:"Travel-day supplies",href:florida+"#1-the-trip-1"},{label:"State park essentials",href:florida+"#3-at-the-state-parks-3"},{label:"Restaurant supplies",href:florida+"#4-restaurant-hopping-4"},{label:"Park-day essentials",href:florida+"#5-a-day-at-the-theme-parks-5"}]},
 road:{id:"road",title:"Genius tips for road trips with toddlers",description:"Watch how our family makes long car journeys more manageable, with ideas for organizing the trip and keeping children occupied.",href:"https://www.youtube.com/watch?v=aQA6JeEmQpk",image:"https://i.ytimg.com/vi/aQA6JeEmQpk/hqdefault.jpg",kind:"Video",action:"Watch our road-trip tips"},
 roadDollar:{id:"road-dollar",title:"Our $20 Dollar Tree road trip haul",description:"Ideas for inexpensive travel-day activities and supplies, based on our original family video. Current prices may differ.",href:"https://www.youtube.com/watch?v=Bz9H7_s0ZT8",image:"https://i.ytimg.com/vi/Bz9H7_s0ZT8/hqdefault.jpg",kind:"Video",action:"See our budget road-trip ideas"},
 suitcase:{id:"suitcase",title:"How we pack one suitcase for three people",description:"Alaina shares her real system for packing clothes for herself and two children, with a separate travel-day bag.",href:"/how-to-pack-one-suitcase-for-three-people",image:"https://i.ytimg.com/vi/UuWR7z7zzSU/hqdefault.jpg",kind:"Guide",action:"See our packing method"},
 dad:{id:"dad",title:"Packing guide for the forgetful dad",description:"A practical system for outfits, chargers, toiletries and those easy-to-forget morning-of-departure items.",href:"/packing-guide-for-the-forgetful-dad",image:"https://i.ytimg.com/vi/iaMGAg4lEKI/hqdefault.jpg",kind:"Guide",action:"Get our checklist"},
 cruise:{id:"cruise",title:"Cruising with a toddler: 8 things we wish we knew",description:"Plan boarding, naps, meal times and ship routines with young children before you set sail.",href:"/simple-tips-for-cruising-with-a-toddler",image:"https://i.ytimg.com/vi/buln5cDQYko/hqdefault.jpg",kind:"Guide",action:"Read our cruise advice"},
 cruisePack:{id:"cruise-pack",title:"10 cruising essentials for toddlers",description:"Alaina’s child-specific checklist includes familiar toys, documents, stroller, sun protection and travel supplies.",href:"/cruising-essentials-for-toddlers",image:"https://i.ytimg.com/vi/fQ1ze--v2u0/hqdefault.jpg",kind:"Guide",action:"Get our cruise packing list"},
 cruiseDollar:{id:"cruise-dollar",title:"Dollar Tree cruise essentials",description:"Our family’s budget packing challenge: useful low-cost ideas for your sailing, with updated guidance.",href:"/dollar-tree-cruise-essentials-family-packing",image:"https://i.ytimg.com/vi/zDgDXKAUfFY/hqdefault.jpg",kind:"Guide",action:"See the budget essentials"},
 flying:{id:"flying",title:"Flying with children: your preflight checklist",description:"Confirm your airline’s seat, luggage and child-restraint rules; keep travel documents, a change of clothes and quiet activities in an accessible bag.",href:"https://www.faa.gov/travelers/fly_children/about-child-restraint-systems",kind:"Official guidance",action:"Check child restraint guidance"},
 beachVideo:{id:"beach-video",title:"Best advice for taking toddlers to the beach",description:"See our actual low-stress beach routine: a ready-to-go bag, convenient parking, restrooms and nearby playgrounds.",href:"https://www.youtube.com/watch?v=QkXIN-oe2AA",image:"https://i.ytimg.com/vi/QkXIN-oe2AA/hqdefault.jpg",kind:"Video",action:"Watch our beach-day tips"},
 hotel:{id:"hotel",title:"8 things to look for when booking a hotel",description:"Our family’s checklist for choosing a hotel that suits your location, budget and actual needs.",href:"/eight-things-to-look-for-when-booking-a-hotel",image:"/images/posts/francesca-saraco-_ds27xggryq-unsplash.webp",kind:"Guide",action:"Compare hotel considerations"},
 budget:{id:"budget",title:"How to actually afford your next Florida vacation",description:"Plan the trip you can enjoy without stretching your budget: compare expenses and look for family value.",href:"/how-to-actually-afford-your-next-florida-vacation",image:"/images/posts/truck-that-beach-e9jalorh0f8-unsplash.webp",kind:"Guide",action:"Read our budget advice"},
} satisfies Record<string,Resource>;
const isDisney=(s?:string)=>!!s&&/disney|magic-kingdom|epcot|hollywood-studios|animal-kingdom|typhoon-lagoon|blizzard-beach/.test(s);
const isWater=(s?:string)=>!!s&&/aquatica|volcano-bay|water-park|waterpark|rapids|typhoon-lagoon|blizzard-beach|adventure-island/.test(s);
const young=(c:Context)=>c.age==="little"||!!c.childAges?.some(a=>a<7);
function resources(c:Context):Resource[]{
 const resources:Resource[]=[];
 const add=(...rs:Resource[])=>rs.forEach(r=>{if(!resources.some(x=>x.id===r.id))resources.push(r)});
 const water=isWater(c.park)||isWater(c.attraction)||["beach","water","waterpark","springs"].includes(c.interest);
 const park=isDisney(c.park)||c.region==="disney-world"||c.region==="theme-parks"||c.interest==="theme"||!!c.park;
 if(water)add(items.beach, ...(young(c)?[items.beachVideo]:[]));
 if(isDisney(c.park)||c.region==="disney-world"||c.attraction==="disney")add(items.disney);
 else if(park&&!water){add(items.florida);if(c.setting!=="indoor")add(items.disney);}
 if(c.interest==="nature"||c.interest==="gardens"||c.interest==="zoos"||c.interest==="food"||young(c))add(items.florida);
 if(c.transport==="car"){add(...(young(c)?[items.road]:[]),items.suitcase);if(c.budget==="low"||c.budget==="value")add(items.roadDollar);}
 if(c.transport==="plane")add(items.flying,items.suitcase,items.florida);
 if(c.transport==="ship")add(...(young(c)?[items.cruisePack,items.cruise]:[items.cruiseDollar]),items.cruiseDollar);
 if(c.transport==="local")add(items.florida);
 if(c.budget==="low"||c.budget==="value")add(items.budget);
 add(items.dad,items.suitcase,items.hotel);
 return resources;
}
export function prepHero(c:Context){const first=resources(c).find(r=>r.image);return first?.image??items.dad.image;}
function ResourceLink({href,children,className}:{href:string;children:ReactNode;className?:string}){return href.startsWith("/")?<Link className={className} href={href}>{children}</Link>:<a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;}
export function JourneyPrep({context}:{context:Context}){
 const [more,setMore]=useState(false);
 const cards=resources(context);
 const transport=context.transport==="car"?"Driving":context.transport==="plane"?"Flying":context.transport==="ship"?"Cruising":context.transport==="local"?"Day trip":"Travel preparation";
 const relevantStroller=young(context)&&(context.region==="disney-world"||isDisney(context.park)||context.city==="Orlando"&&context.interest==="theme");
 return <section className="journey-prep" aria-label="Travel and packing recommendations">
  <p className="eyebrow">Tailored to your adventure</p><h3>Make getting there part of the fun</h3><p>These guides match the kind of trip you are planning{context.city?" near "+context.city:""}. Choose what is useful, and leave the rest at home.</p>
  <p className="journey-prep-note">{transport}{young(context)?" · Young children":""}{context.setting==="indoor"?" · Indoor activities":""}<a className="text-link" style={{marginLeft:8}} href="#planner-discover">Edit trip choices ↑</a></p>
  <div className="journey-prep-grid">{cards.slice(0,more?undefined:4).map(r=><article className="journey-prep-card" key={r.id}>
  {r.image?<ResourceLink href={r.href}><img className="journey-prep-card-image" src={r.image} alt="" loading="lazy"/></ResourceLink>:null}
  <div className="journey-prep-card-copy"><span className="journey-prep-label">{r.kind}</span><h4>{r.title}</h4><p>{r.description}</p>
  {r.products?<div className="journey-prep-items" aria-label="Essentials in this guide">{r.products.map(item=><Link key={item.href} href={item.href}>{item.label}</Link>)}</div>:null}
  <ResourceLink className="button reverse" href={r.href}>{r.action} →</ResourceLink></div></article>)}</div>
  {cards.length>4?<button className="button reverse adventure-more-button" type="button" onClick={()=>setMore(x=>!x)}>{more?"Show fewer guides ↑":"Show "+(cards.length-4)+" more travel guides →"}</button>:null}
  {relevantStroller?<div className="journey-mini"><p className="eyebrow">Helpful when visiting Orlando</p><h4>Travel light: rent a stroller at your destination</h4><p>Compare delivery to eligible Orlando-area hotels or resorts. Confirm the size, delivery location and rental terms.</p><a className="button reverse" href="https://www.kingdomstrollers.com/?ref=mwuynmf" target="_blank" rel="sponsored noopener noreferrer">Compare stroller rentals →</a><p className="journey-prep-note">Affiliate link; we may earn a commission.</p></div>:null}
  <p className="journey-prep-note">Some linked guides include product recommendations and affiliate links. We may earn a commission from qualifying purchases, at no extra cost to you. Check product suitability and current travel rules.</p><Link className="text-link" href="/videos/pack-and-prep">See all our Pack &amp; Prep videos →</Link>
 </section>
}
export function ParkPrepLinks({park,childAges=[]}:{park:string;childAges?:number[]}){
 const water=isWater(park),disneyPark=isDisney(park),little=childAges.some(a=>a<7);
 const main=water?items.beach:disneyPark?items.disney:items.florida;
 return <aside className="journey-mini" aria-label="Preparation tips for your park"><p className="eyebrow">Before you go</p><h4>Pack for a smoother {water?"water":"park"} day</h4><p>{water?"Bring your swim-day essentials and check the park’s own policies.":disneyPark?"Our own Disney essentials list will help you carry less and enjoy more.":"Our family’s park-day checklist helps you remember the things that make the outing easier."}</p><Link className="text-link" href={main.href}>{main.action} →</Link>{little&&disneyPark?<Link className="text-link" href="/do-you-need-a-stroller-at-disney-world-for-a-4-year-old">Do we need a stroller? →</Link>:null}<p className="journey-prep-note">Some guides contain affiliate product links.</p></aside>
}
