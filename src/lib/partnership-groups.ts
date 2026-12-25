import { caseStudies } from "@/lib/case-studies";

export function classifyPartnership(type:string){
  if(/destination marketing/i.test(type))return "destinations";
  if(/vacation|lodging|accommodation|travel service|marketplace|travel planner/i.test(type))return "travel";
  if(/product|lifestyle|consumer|retail/i.test(type))return "products";
  return "attractions";
}

export const partnershipGroups=[
  {id:"destinations",label:"Destinations & tourism boards",description:"Family itineraries, destination campaigns and experiences that help travelers discover a place."},
  {id:"attractions",label:"Theme parks & attractions",description:"Authentic family adventures at parks, museums, wildlife attractions and local experiences."},
  {id:"travel",label:"Accommodations & travel services",description:"Resort stays, vacation rentals and planning services that make family travel easier."},
  {id:"products",label:"Consumer products & lifestyle",description:"Real-world product storytelling for family travel, outdoor activities, home and everyday life."}
].map(group=>({...group,entries:caseStudies.filter(entry=>classifyPartnership(entry.type)===group.id)}));
