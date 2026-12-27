import type {Metadata} from "next";
import {AdventurePlan} from "@/components/adventure-plan";
import type {AdventureFilters,Area,Transport} from "@/components/adventure-finder";
import type {AdventureInterest} from "@/lib/adventure-index";
import {getAdventureIndex} from "@/lib/adventure-index";
import {getExternalRecommendations,regionResources} from "@/lib/external-adventures";
import {cityDealsForCities} from "@/lib/city-deals";
import {floridaPlannerCities,beyondPlannerCities,normalizeAdventureCities} from "@/lib/adventure-destinations";
import {plannerParks} from "@/lib/park-planner";

export const metadata:Metadata={title:"Plan Your Family Adventure",description:"Find Florida adventures for your region, ages, interests and budget, then compare attraction ticket prices and nearby hotels.",alternates:{canonical:"/plan-your-adventure"}};
type Query=Record<string,string|string[]|undefined>;
const one=(v:string|string[]|undefined)=>typeof v==="string"?v:"";
export default async function PlanYourAdventurePage({searchParams}:{searchParams:Promise<Query>}){
 const q=await searchParams;
 const index=getAdventureIndex();
 const areas=["beyond-florida","any","disney-world","theme-parks",...index.regions.map(r=>r.key)];
 const interests=["any","city","theme","water","beach","waterpark","springs","nature","gardens","zoos","history","food"];
 const ages=["any","little","older","senior"],budgets=["any","low","value","ticketed","under25","from25to50","from50to100","over100"];
 const allowed=(value:string,values:string[])=>values.includes(value)?value:"any";
 const initial:AdventureFilters={region:(areas.includes(one(q.region))?one(q.region):"any") as Area,interest:allowed(one(q.interest),interests) as "any"|AdventureInterest,age:allowed(one(q.age),ages),budget:allowed(one(q.budget),budgets),setting:allowed(one(q.setting),["any","indoor","outdoor"]) as "any"|"indoor"|"outdoor",payingGuests:Math.min(12,Math.max(0,Math.floor(Number(one(q.guests))||0))),transport:allowed(one(q.transport),["any","car","plane","ship","local"]) as Transport,activityDays:Math.min(8,Math.max(0,Math.floor(Number(one(q.days))||0))),run:one(q.run)==="1",surprise:one(q.surprise)==="1"};
 const recommendations=getExternalRecommendations(index.entries);
 const cities=normalizeAdventureCities([...floridaPlannerCities,...beyondPlannerCities,"Walt Disney World",...index.entries.map(e=>e.city),...recommendations.map(r=>r.city)]);
 const cityDeals=cityDealsForCities(cities,"plan-your-adventure");
 return <AdventurePlan entries={index.entries} regions={index.regions} recommendations={recommendations} resources={regionResources} initial={initial} parks={plannerParks()} cityDeals={cityDeals}/>;
}
