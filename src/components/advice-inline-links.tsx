import Link from "next/link";
import type {ReactNode} from "react";
import {getParkGuide} from "@/lib/park-guides";
import {seaWorldAffiliateHref} from "@/lib/seaworld-affiliate";

type InlineLink={phrase:string;href:string;affiliate:boolean};
const membership="https://www.anrdoezrs.net/click-100656272-15482517";
const hotels="https://www.anrdoezrs.net/click-100656272-11556282?url="+encodeURIComponent("https://www.undercovertourist.com/orlando/hotels/");
const stroller="https://www.kingdomstrollers.com/?ref=mwuynmf";
const citypass="https://www.jdoqocy.com/click-100656272-11719679";

/** Only match specific contextual phrases with existing, vetted destinations.
 * Do not infer a seller, tracking code, discount, or membership eligibility. */
export function parkAdviceLinks(slug:string):InlineLink[]{
 const park=getParkGuide(slug);
 if(!park)return [];
 const result:InlineLink[]=[];
 function add(phrase:string,href:string|undefined,affiliate=true){if(href)result.push({phrase,href,affiliate});}
 function merchant(code:string){return park?.offers.find(o=>o.affiliate&&o.href.includes(code))?.href;}
 function exact(part:string){return park?.offers.find(o=>o.affiliate&&o.label===part)?.href;}
 function official(phrase:string,href:string){const tracked=seaWorldAffiliateHref(href);add(phrase,tracked,tracked!==href);}
 const ut=merchant("11556282"),groupon=merchant("15736243");
 add("UndercoverTourist.com",ut);
 add("Undercover Tourist",ut);
 // A past or currently unverified deal is not an invitation to buy.
 if(!["crayola-experience","adventure-island"].includes(slug))add("Groupon",groupon);
 add("Entertainment.com",membership);
 add("Entertainment membership",membership);
 if(park.stroller)add("stroller rentals",stroller);
 if(slug==="disney-world"){
   add("bundle your Orlando theme park tickets with your hotel or resort stay",hotels);
   add("DVC Rental Store","https://dvcrentalstore.com/?utm_source=partner&utm_campaign=aikenadventures");
   add("DVCReservations.com","https://dvcreservations.com/",false);
   add("Disney's own packages","https://disneyworld.disney.go.com/special-offers/",false);
   add("eligible discounted Disney gift cards","/how-to-afford-disney-world",false);
 }
 if(slug==="universal-orlando"){
   add("Undercover Tourist can offer extra savings",hotels);
 }
 if(slug==="legoland"||slug==="peppa-pig"||slug==="legoland-water-park"){
   if(slug==="peppa-pig"){add("Peppa Pig's own tickets",park.offers.find(o=>!o.affiliate)?.href,false);add("LEGOLAND resort bundles",exact("Compare LEGOLAND resort tickets"));}
 }
 if(slug==="seaworld-orlando"){
   official("the park's official promotions","https://seaworld.com/orlando/tickets/");
   official("annual pass that includes parking","https://seaworld.com/orlando/annual-pass/");
   official("All-Day Dining","https://seaworld.com/orlando/dining/all-day-dining-deal/");
   official("SeaWorld's vacation packages","https://seaworld.com/orlando/vacation-packages/");
   official("hotel partners","https://seaworld.com/orlando/vacation-packages/hotel-partners/");
   official("eligible teachers","https://seaworld.com/orlando/tickets/free-florida-teacher-card/");
   official("teacher","https://seaworld.com/orlando/tickets/free-florida-teacher-card/");
   official("military discounts","https://seaworld.com/orlando/tickets/military-discount/");
 }
 if(slug==="busch-gardens-tampa"){
   add("Busch Gardens' official ticket options",exact("Busch Gardens ticket pricing"));
   add("Tampa Bay CityPASS",citypass);
 }
 if(slug==="discovery-cove"){
   add("base Day Resort admission",exact("Discovery Cove package pricing"));
   add("package that includes that experience",exact("Discovery Cove package pricing"));
 }
 if(slug==="wild-florida"){
   result.splice(0,result.length,...result.filter(x=>x.phrase!=="Groupon"));
   add("Groupon",exact("Browse current merchant offers"));
 }
 if(slug==="icon-park"){
   add("Go City",exact("Compare multi-attraction passes"));
   add("Orlando Eye",exact("Compare Orlando Eye tickets"));
 }
 if(slug==="ripleys"){
   // Location anchors are limited to the explicit location comparison sentence.
   add("Orlando, St. Augustine, or Panama City Beach","#tickets",false);
 }
 return result;
}

export function AdviceInlineText({text,links}:{text:string;links:InlineLink[]}){
 const nodes:ReactNode[]=[];
 const used=new Set<string>();
 let offset=0;
 while(offset<text.length){
  let chosen:InlineLink|undefined,pos=-1;
  for(const link of links){
    if(used.has(link.href))continue;
    const i=text.indexOf(link.phrase,offset);
    if(i>=0&&(pos<0||i<pos||(i===pos&&link.phrase.length>(chosen?.phrase.length??0)))){chosen=link;pos=i;}
  }
  if(!chosen){nodes.push(text.slice(offset));break;}
  if(pos>offset)nodes.push(text.slice(offset,pos));
  const {href,phrase,affiliate}=chosen;
  const inlineStyle={color:"#216684",fontWeight:600,textDecoration:"underline",textUnderlineOffset:"3px",overflowWrap:"anywhere" as const};
  nodes.push((href.startsWith("/")||href.startsWith("#"))?<Link key={pos} href={href} style={inlineStyle}>{phrase}</Link>:<a key={pos} href={href} style={inlineStyle} target="_blank" rel={affiliate?"sponsored noopener noreferrer":"noopener noreferrer"}>{phrase}</a>);
  used.add(href);offset=pos+phrase.length;
 }
 return <>{nodes}</>;
}
