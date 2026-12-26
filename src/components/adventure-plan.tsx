"use client";
import {useState,type ReactNode} from "react";
import {AdventureFinder,type AdventureFilters,type Area} from "@/components/adventure-finder";
import type {AdventureItem} from "@/lib/adventure-index";
import type {RegionKey} from "@/lib/places";
import type {ExternalRecommendation} from "@/lib/external-adventures";
import {destinationsForStay} from "@/lib/stay22";
import {Stay22HotelMap} from "@/components/stay22-hotel-map";

type Region={key:RegionKey;label:string;x?:number;y?:number;count:number};
type Props={entries:AdventureItem[];regions:Region[];recommendations:ExternalRecommendation[];resources:Record<RegionKey|"any",{title:string;url:string}>;initial:AdventureFilters;ticketSection:ReactNode};
const defaults=["Orlando","Tampa","Miami","Saint Augustine","Destin","Sarasota","Key West"];
function startingCities(region:Area,recs:ExternalRecommendation[]){
 if(region==="beyond-florida")return ["Savannah, Georgia","Foley, Alabama","Freeport, Bahamas","Mount Airy, North Carolina","Greenville, South Carolina","Martinsville, Virginia","Asheville, North Carolina","Charlotte, North Carolina"];
 if(region==="disney-world")return ["Walt Disney World"];
 if(region==="any")return defaults;
 const subset=recs.filter(r=>region==="theme-parks"?r.interests.includes("theme")||r.interests.includes("waterpark"):r.region===region);
 return [...new Set(subset.map(r=>r.city))].slice(0,15);
}
export function AdventurePlan({entries,regions,recommendations,resources,initial,ticketSection}:Props){
 const [cities,setCities]=useState(()=>startingCities(initial.region,recommendations));
 const locations=destinationsForStay("plan-your-adventure",cities.length?cities:defaults,"floridaguides");
 const updateCities=(next:string[],area:Area)=>{
  const normal=next.flatMap(c=>c==="Orlando & Kissimmee"?["Orlando","Kissimmee"]:c==="Marathon & Islamorada"?["Marathon","Islamorada"]:[c]);
  setCities(normal.length?[...new Set(normal)]:startingCities(area,recommendations));
 };
 return <div className="home-editorial adventure-plan-page">
   <h1 className="sr-only">Plan your adventure</h1>
   <AdventureFinder entries={entries} regions={regions} recommendations={recommendations} resources={resources} variant="planner" initial={initial} onDestinationsChange={updateCities} onRegionChange={area=>setCities(startingCities(area,recommendations))}/>
   <section className="section-wrap" aria-label="Find accommodation near your selected destinations">
      <Stay22HotelMap destinations={locations} campaign="plan-your-adventure"/>
   </section>
   {ticketSection}
 </div>;
}
