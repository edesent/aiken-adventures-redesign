import type {Post} from "@/lib/content";
import placesJson from "../../content/places.json";
import localQuotes from "../../content/city-deal-quotes.json";
import {parkGuides,parkCoverImages} from "@/lib/park-guides";
import {ticketPrices,type TicketPrice} from "@/lib/ticket-prices";

type LocalQuote={id:string;cities:string[];name:string;location:string;source:string;amount:number;unit:string;description:string;checkedAt:string;expiresAt:string;merchant:string};
export type CityOffer={merchant:string;href:string;affiliate:boolean;note:string;quote?:TicketPrice;local?:boolean};
export type CityAttraction={key:string;name:string;location:string;image?:string;guide?:string;offers:CityOffer[]};
export type CityDealGroup={city:string;attractions:CityAttraction[];groupon?:string;entertainment?:string;activities:string};
const knownPlaces=placesJson as {name:string;posts:string[]}[];
// Existing CJ publisher/property and active Groupon deep-link creative from the ticket registry.
const grouponAffiliate=(url:string)=>"https://www.kqzyfj.com/click-100656272-15736243?url="+encodeURIComponent(url);
const entertainmentLink="https://www.anrdoezrs.net/click-100656272-15482517"; // existing AikenAdventures Entertainment membership link
const cityParkSlugs:Record<string,string[]>={
 "Orlando":["seaworld-orlando","universal-orlando","icon-park","fun-spot","discovery-cove","aquatica-orlando","ripleys","crayola-experience"],
 "West Palm Beach":["lion-country-safari"],
 "Loxahatchee":["lion-country-safari"],
 "Walt Disney World":["disney-world","magic-kingdom","epcot","animal-kingdom","hollywood-studios","typhoon-lagoon","blizzard-beach"],
 "Kissimmee":["fun-spot","disney-world","wild-florida"],
 "Winter Haven":["legoland","peppa-pig","legoland-water-park"],
 "Kenansville":["wild-florida"],
 "Tampa":["busch-gardens-tampa","adventure-island"],
 "Kennedy Space Center":["kennedy-space-center"],
 "Titusville":["kennedy-space-center"],
 "Cocoa Beach":["kennedy-space-center"],
 "Cape Canaveral":["kennedy-space-center"],
};
const cityAliases:Record<string,string[]>={
 "best-things-to-do-in-savannah-georgia":["Savannah, Georgia"],
 "best-things-to-do-in-foley-alabama":["Foley, Alabama"],
 "best-things-to-do-in-freeport-bahamas-with-kids":["Freeport, Bahamas"],
};
const extraCities=["Clearwater","Clearwater Beach","St. Petersburg","Cape Canaveral","Savannah, Georgia","Foley, Alabama","Freeport, Bahamas"];
const normalizedName=(x:string)=>x==="St. Augustine"?"Saint Augustine":x==="Port St. Lucie"?"Port Saint Lucie":x;
const cityKey=(x:string)=>x.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const cityBrowseSlug=(city:string)=>{
 if(city.includes(",")){const [name,state]=city.split(",").map(s=>s.trim());const codes:Record<string,string>={"Alabama":"al","Georgia":"ga","North Carolina":"nc","South Carolina":"sc","Virginia":"va","Florida":"fl","Tennessee":"tn"};return codes[state]?cityKey(name)+"-"+codes[state]:"";}
 if(city==="Walt Disney World")return "orlando-fl";
 if(city==="Kennedy Space Center")return "titusville-fl";
 if(city==="Marathon & Islamorada")return "marathon-fl";
 if(city==="Sanibel Island")return "sanibel-fl";
 if(city==="Clearwater Beach")return "clearwater-fl";
 if(city==="St. Petersburg")return "saint-petersburg-fl";
 return cityKey(city)+"-fl";
};
const merchantFor=(label:string,href:string)=>/groupon/i.test(label)||href.includes("15736243")?"Groupon":/undercover tourist/i.test(label)||href.includes("11556282")?"Undercover Tourist":/entertainment/i.test(label)?"Entertainment.com":/sea.?world|busch gardens|aquatica|discovery cove|adventure island/i.test(label)&&/click-100656272/.test(href)?"Official tickets (affiliate)":/official|ticket|admission|passes/i.test(label)?"Official / ticket source":"Ticket source";
function parkRows(city:string):CityAttraction[]{
 return (cityParkSlugs[city]??[]).flatMap(slug=>{
  const park=parkGuides.find(p=>p.slug===slug);if(!park)return [];
  const offers=park.offers.map(offer=>{
    const qs=ticketPrices.filter(q=>q.park===park.slug&&q.href===offer.href&&q.offerLabel===offer.label&&!/upgrade alone|admission not included|all-day dining|annual pass|seasonal pass/i.test(q.description)).sort((a,b)=>a.amount-b.amount);
    return {merchant:merchantFor(offer.label,offer.href),href:offer.href,affiliate:offer.affiliate,note:offer.note,quote:qs[0]};
  });
  return [{key:slug,name:park.name,location:city==="Cocoa Beach"||city==="Titusville"?"Merritt Island, near "+city:city,image:parkCoverImages[slug],guide:"/parks/"+slug,offers}];
 });
}
function localRows(city:string):CityAttraction[]{
 const records=(localQuotes as LocalQuote[]).filter(q=>q.cities.includes(city));
 return records.map(q=>{
  const affiliate=q.merchant==="Groupon";
  const href=affiliate?grouponAffiliate(q.source):q.source;
  return {key:q.id,name:q.name,location:q.location,offers:[{merchant:q.merchant,href,affiliate,note:q.description,local:true,quote:{park:q.id,offerLabel:q.name,href,amount:q.amount,unit:q.unit,description:q.description,tax:"Taxes or fees may apply.",source:q.source,checkedAt:q.checkedAt,expiresAt:q.expiresAt}}]};
 });
}
export function cityDealsForPost(post:Post):CityDealGroup[]{
 if(post.category!=="floridaguides"&&!post.categories?.includes("floridaguides"))return [];
 const allCities=new Set([...knownPlaces.map(p=>p.name),...extraCities]);
 const cities=[...new Set([...(cityAliases[post.slug]??[]),...knownPlaces.filter(p=>p.posts.includes(post.slug)).map(p=>p.name),...(post.placeNames??[]).map(normalizedName).filter(name=>allCities.has(name))])];
 return cityDealsForCities(cities,post.slug);
}
export function cityDealsForCities(cities:string[],campaign:string):CityDealGroup[]{
 return [...new Set(cities)].map(city=>{
  const key=cityBrowseSlug(city);
  const address=city.includes(",")?city:city+", Florida";
  const activities="https://www.stay22.com/allez/getyourguide?"+new URLSearchParams({aid:"aikenadventures",address,campaign});
  return {city,activities,attractions:[...parkRows(city),...localRows(city)],groupon:key?grouponAffiliate("https://www.groupon.com/local/"+key+"/things-to-do"):undefined,entertainment:key?entertainmentLink:undefined};
 });
}
