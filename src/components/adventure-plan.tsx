"use client";
import {useState} from "react";
import {AdventureFinder,type AdventureFilters,type Area} from "@/components/adventure-finder";
import type {AdventureItem} from "@/lib/adventure-index";
import type {RegionKey} from "@/lib/places";
import type {ExternalRecommendation} from "@/lib/external-adventures";
import {destinationsForStay} from "@/lib/stay22";
import {Stay22HotelMap} from "@/components/stay22-hotel-map";
import {CityDealWidget} from "@/components/city-deal-widget";
import type {CityDealGroup} from "@/lib/city-deals";
import {ParkDayPlanner,type PlannerPark} from "@/components/park-day-planner";
import {floridaPlannerCities,beyondPlannerCities,normalizeAdventureCities} from "@/lib/adventure-destinations";

type Region={key:RegionKey;label:string;x?:number;y?:number;count:number};
type Props={entries:AdventureItem[];regions:Region[];recommendations:ExternalRecommendation[];resources:Record<RegionKey|"any",{title:string;url:string}>;initial:AdventureFilters;parks:PlannerPark[];cityDeals:CityDealGroup[]};
function startingCities(region:Area,recs:ExternalRecommendation[]){
 if(region==="beyond-florida")return beyondPlannerCities;
 if(region==="disney-world")return ["Walt Disney World"];
 if(region==="any")return floridaPlannerCities;
 const subset=recs.filter(r=>region==="theme-parks"?r.interests.includes("theme")||r.interests.includes("waterpark"):r.region===region);
 const cities=normalizeAdventureCities(subset.map(r=>r.city)).slice(0,15);
 return cities.length?cities:floridaPlannerCities;
}
export function AdventurePlan({entries,regions,recommendations,resources,initial,parks,cityDeals}:Props){
 const [area,setArea]=useState<Area>(initial.region);
 const [cities,setCities]=useState(()=>startingCities(initial.region,recommendations));
 const [selected,setSelected]=useState("");
 const locations=destinationsForStay("plan-your-adventure",cities,"floridaguides");
 const city=locations.find(d=>d.name===selected)?.name??locations[0]?.name??"";
 const localGroups=locations.flatMap(d=>{const group=cityDeals.find(g=>g.city===d.name);return group?[group]:[]});
 const changeArea=(next:Area)=>{
   setArea(next);
   const nextCities=startingCities(next,recommendations);
   setCities(nextCities);setSelected(nextCities[0]??"");
 };
 const updateCities=(next:string[],region:Area)=>{
   const normal=normalizeAdventureCities(next);
   const nextCities=normal.length?normal:startingCities(region,recommendations);
   setArea(region);setCities(nextCities);setSelected(nextCities[0]??"");
 };
 const parkMode=area==="disney-world"||area==="theme-parks";
 return <div className="home-editorial adventure-plan-page">
   <h1 className="sr-only">Plan your adventure</h1>
   <AdventureFinder entries={entries} regions={regions} recommendations={recommendations} resources={resources} variant="planner" initial={initial} onDestinationsChange={updateCities} onRegionChange={changeArea}/>
   <section className="section-wrap" aria-label="Find accommodation near your selected destinations">
      <Stay22HotelMap destinations={locations} campaign="plan-your-adventure" selectedCity={city} onCityChange={setSelected}/>
   </section>
   {parkMode?<ParkDayPlanner key={area} parks={area==="disney-world"?parks.filter(p=>p.group==="Walt Disney World"):parks}/>:<section className="section-wrap" aria-label="Compare attraction pricing in your selected area"><CityDealWidget groups={localGroups} selectedCity={city} onCityChange={setSelected}/></section>}
 </div>;
}
