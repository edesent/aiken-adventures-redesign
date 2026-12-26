import type {Metadata} from "next";
import {AdventurePlan} from "@/components/adventure-plan";
import type {AdventureFilters,Area} from "@/components/adventure-finder";
import type {AdventureInterest} from "@/lib/adventure-index";
import {getAdventureIndex} from "@/lib/adventure-index";
import {getExternalRecommendations,regionResources} from "@/lib/external-adventures";
import {cityDealsForCities} from "@/lib/city-deals";
import {floridaPlannerCities,beyondPlannerCities,normalizeAdventureCities} from "@/lib/adventure-destinations";
import {plannerParks} from "@/lib/park-planner";
import {floridaMatchParks} from "@/lib/florida-park-match";
import type {DisneyPlanSelection} from "@/components/disney-park-matcher";

export const metadata:Metadata={title:"Plan Your Family Adventure",description:"Find Florida adventures for your region, ages, interests and budget, then compare attraction ticket prices and nearby hotels.",alternates:{canonical:"/plan-your-adventure"}};
type Query=Record<string,string|string[]|undefined>;
const one=(v:string|string[]|undefined)=>typeof v==="string"?v:"";
export default async function PlanYourAdventurePage({searchParams}:{searchParams:Promise<Query>}){
 const q=await searchParams;
 const index=getAdventureIndex();
 const areas=["beyond-florida","any","disney-world","theme-parks",...index.regions.map(r=>r.key)];
 const interests=["any","city","theme","water","beach","waterpark","springs","nature","gardens","zoos","history","food"];
 const ages=["any","little","older","senior"],budgets=["any","low","ticketed"];
 const allowed=(value:string,values:string[])=>values.includes(value)?value:"any";
 const initial:AdventureFilters={region:(areas.includes(one(q.region))?one(q.region):"any") as Area,interest:allowed(one(q.interest),interests) as "any"|AdventureInterest,age:allowed(one(q.age),ages),budget:allowed(one(q.budget),budgets),run:one(q.run)==="1",surprise:one(q.surprise)==="1"};
 const parks=plannerParks();
 const match=initial.region==="theme-parks"?floridaMatchParks.find(p=>p.pricingSlug===one(q.park)&&parks.some(park=>park.slug===p.pricingSlug)):undefined;
 const childAges=one(q.ages).split(",").filter(a=>/^\d{1,2}$/.test(a)&&Number(a)<=17).slice(0,8).map(Number);
 const initialParkSelection:DisneyPlanSelection|undefined=match?{slug:match.pricingSlug,parkLabel:match.name,destination:match.region==="Lake Buena Vista"?"Walt Disney World":match.region,childAges}:undefined;
 const recommendations=getExternalRecommendations(index.entries);
 const cities=normalizeAdventureCities([...floridaPlannerCities,...beyondPlannerCities,"Walt Disney World",...index.entries.map(e=>e.city),...recommendations.map(r=>r.city)]);
 const cityDeals=cityDealsForCities(cities,"plan-your-adventure");
 return <AdventurePlan entries={index.entries} regions={index.regions} recommendations={recommendations} resources={regionResources} initial={initial} parks={parks} cityDeals={cityDeals} initialParkSelection={initialParkSelection}/>;
}
