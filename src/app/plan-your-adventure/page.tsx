import type {Metadata} from "next";
import {AdventurePlan} from "@/components/adventure-plan";
import type {AdventureFilters,Area} from "@/components/adventure-finder";
import type {AdventureInterest} from "@/lib/adventure-index";
import {getAdventureIndex} from "@/lib/adventure-index";
import {getExternalRecommendations,regionResources} from "@/lib/external-adventures";
import {ParkDayPlanner} from "@/components/park-day-planner";
import {plannerParks} from "@/lib/park-planner";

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
 const initial:AdventureFilters={region:(areas.includes(one(q.region))?one(q.region):"beyond-florida") as Area,interest:allowed(one(q.interest),interests) as "any"|AdventureInterest,age:allowed(one(q.age),ages),budget:allowed(one(q.budget),budgets),run:one(q.run)==="1",surprise:one(q.surprise)==="1"};
 return <AdventurePlan entries={index.entries} regions={index.regions} recommendations={getExternalRecommendations(index.entries)} resources={regionResources} initial={initial} ticketSection={<ParkDayPlanner parks={plannerParks()}/>}/>;
}
