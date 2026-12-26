import {getPost, type Post} from "@/lib/content";
import {REGIONS, places, type RegionKey} from "@/lib/places";
import {floridaRegions} from "@/lib/florida-video-regions";
import {thumbnail} from "@/lib/youtube";

export type AdventureInterest="city"|"theme"|"water"|"nature"|"history"|"food";
export type AdventureItem={key:string;kind:"article"|"video";title:string;city:string;region:RegionKey;image:string;href:string;videoId?:string;interests:AdventureInterest[];little:boolean;older:boolean;lowCost:boolean;ticketed:boolean;};
function signals(title:string,tags:string="",categories:string=""){
  const t=(title+" "+tags+" "+categories).toLowerCase();
  const interests:AdventureInterest[]=[];
  if(/city tour|destination guide|floridaguides|best things to do|explor|things to do|day trip|family day/.test(t)) interests.push("city");
  if(/theme park|themepark|disney|sea\s?world|busch gardens|legoland|peppa pig|universal|epcot|magic kingdom|fun spot/.test(t)) interests.push("theme");
  if(/beach|water park|waterpark|aquatica|volcano bay|typhoon lagoon|blizzard beach|adventure island|springs|lagoon/.test(t)) interests.push("water");
  if(/zoo|aquarium|safari|wildlife|animal|garden|nature|springs|alligator|gator|manatee|bird|dolphin|airboat/.test(t)) interests.push("nature");
  if(/museum|history|historic|science|space center|lighthouse|fort |estate|railroad|art gallery/.test(t)) interests.push("history");
  if(/food|restaurant|dining|places to eat|breakfast|lunch|dinner|buffet|foodie/.test(t)) interests.push("food");
  if(!interests.length) interests.push("city");
  return {interests,little:/toddler|preschool|baby|little kids|small child|peppa pig|family with kids/.test(t),older:/thrill|roller coaster|science|space center|museum|history|hiking|zipline|water\s?park/.test(t),lowCost:/\bfree\b|no[- /]?cost|low[- /]?cost|budget[- ]friendly|inexpensive/.test(title.toLowerCase()),ticketed:/theme park|themepark|disney world|epcot|magic kingdom|sea\s?world|aquatica|busch gardens|legoland|peppa pig|universal studios|epic universe|volcano bay|kennedy space center|icon park|fun spot|wild florida|ripley|gatorland|water park|waterpark/.test(title.toLowerCase())};
}
export function getAdventureIndex(){
  const entries:AdventureItem[]=[];
  const mapped=new Set<string>();
  const regionVideoIds=new Set(floridaRegions.flatMap(r=>r.videos.map(v=>v.id)));
  for(const place of places) for(const guide of place.guides){
    const post=getPost(guide.slug);if(!post||!post.image)continue;
    const key=place.region+":"+post.slug;
    if(mapped.has(key))continue;mapped.add(key);
    const videoId=post.videoId&&regionVideoIds.has(post.videoId)?post.videoId:undefined;
    entries.push({key,kind:"article",title:post.title,city:place.name,region:place.region,image:post.image,href:"/"+post.slug,videoId,...signals(post.title,post.tags.join(" "),[post.category,...post.categories].join(" "))});
  }
  const used=new Set(entries.flatMap(e=>e.videoId?[e.videoId]:[]));
  for(const region of floridaRegions) for(const city of region.cities) for(const v of city.videos){
    if(used.has(v.id))continue;used.add(v.id);
    entries.push({key:"video:"+v.id,kind:"video",city:city.name,region:region.key,title:v.title,image:thumbnail(v.id),href:"https://www.youtube.com/watch?v="+v.id,videoId:v.id,...signals(v.title)});
  }
  for(const region of floridaRegions) for(const v of region.videos){
    if(used.has(v.id))continue;used.add(v.id);
    entries.push({key:"video:"+v.id,kind:"video",city:region.label,region:region.key,title:v.title,image:thumbnail(v.id),href:"https://www.youtube.com/watch?v="+v.id,videoId:v.id,...signals(v.title)});
  }
  const anchorNames:Record<RegionKey,string>={panhandle:"Pensacola",northeast:"Saint Augustine",central:"Orlando",space:"Cocoa Beach",treasure:"Fort Pierce",south:"Miami",keys:"Key West",gulf:"Sarasota"};
  const regions=REGIONS.map(r=>{const anchor=places.find(p=>p.name===anchorNames[r.key])??places.find(p=>p.region===r.key);return{...r,x:anchor?.x,y:anchor?.y,count:entries.filter(e=>e.region===r.key).length}});
  return {entries,regions};
}
