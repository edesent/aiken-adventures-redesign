import {getPost, posts, type Post} from "@/lib/content";
import videoSnapshot from "../../content/videos.json";
import playlistMemberships from "../../content/playlist-memberships.json";
import {REGIONS, places, type RegionKey} from "@/lib/places";
import {floridaRegions} from "@/lib/florida-video-regions";
import {thumbnail} from "@/lib/youtube";
import {articleToc,youtubeId} from "@/lib/article";
import {pricingGuides,parkCoverImages} from "@/lib/park-guides";

export type AdventureInterest="city"|"theme"|"water"|"beach"|"waterpark"|"springs"|"nature"|"gardens"|"zoos"|"history"|"food";
export type AdventureItem={key:string;kind:"article"|"video"|"pricing";title:string;city:string;region:RegionKey|"statewide"|"beyond-florida";image:string;href:string;videoId?:string;parentTitle?:string;section?:boolean;detailPrice?:boolean;parkScopes?:("disney-world"|"theme-parks")[];interests:AdventureInterest[];primaryInterests:AdventureInterest[];views:number;little:boolean;older:boolean;relaxed:boolean;lowCost:boolean;budgetIdea:boolean;ticketed:boolean;};
const plain=(html:string)=>html.replace(/<[^>]*>/g," ").replace(/&(?:amp|#038);/g,"&").replace(/&(?:rsquo|#8217);/g,"’").replace(/&(?:nbsp|#160);/g," ").replace(/\s+/g," ").trim();
function articleTopics(post:Post){
  const headings=[...post.contentHtml.matchAll(/<h[234][^>]*>([\s\S]*?)<\/h[234]>/gi)].map(m=>plain(m[1])).filter(heading=>!/(?:closed to visitors|historical stop|closed\))/i.test(heading));
  return [post.excerpt,...headings].join(" ");
}
const metadata=new Map([...videoSnapshot.latest,...Object.values(videoSnapshot.shows).flat()].map(v=>[v.id,v]));
const memberships=new Map<string,string[]>();
for(const list of playlistMemberships)for(const id of list.videoIds){
  if("excludedVideoIds" in list&&Array.isArray(list.excludedVideoIds)&&list.excludedVideoIds.includes(id))continue;
  memberships.set(id,[...(memberships.get(id)??[]),list.title]);
}
function signals(title:string,tags:string="",categories:string="",details:string="",body:string="",reviewed=false){
  const t=[title,tags,categories,details].join(" ").toLowerCase().replace(/[-_]/g," ");
  const text=plain(body).toLowerCase();
  const interests:AdventureInterest[]=[];
  if(/city tour|destination guide|floridaguides|best things to do|explor|things to do|day trip|family day|downtown|village|boardwalk|shopping|resort|road trip/.test(t))interests.push("city");
  if(/theme park|themepark|disney|sea\s?world|busch gardens|legoland|peppa pig|universal|epcot|magic kingdom|fun spot|amusement park|family fun park|mini golf|miniature golf|putt putt|observation wheel|skywheel|pcb wheel|wonderworks|ripley|adventure zone|roller coaster|arcade|go kart|water ?park|gulfarium|aquarium|zoo ?world|gulf breeze zoo|marine adventure park|marine animal park|wildlife park|animal attraction|family attraction|crayola experience|lion country safari/.test(t))interests.push("theme");
  if(/beach|water park|waterpark|aquatica|volcano bay|typhoon lagoon|blizzard beach|adventure island|springs|lagoon|splash pad|snorkel|paddle|kayak|waterfront|ocean|shell island|boardwalk|swimming|water slide|sailing|boat tour/.test(t))interests.push("water");
  if(/zoo|aquarium|gulfarium|safari|wildlife|animal|garden|nature|springs|alligator|gator|manatee|bird|dolphin|airboat|marine|conservation|state park|wild day|turtle|hiking|trail|butterfl/.test(t))interests.push("nature");
  if(/museum|history|historic|science|space center|lighthouse|fort\b|estate|railroad|art gallery|veterans memorial|air force|armament|heritage|wonderworks|ripley|cultural|architecture/.test(t))interests.push("history");
  if(/food|restaurant|dining|places to eat|breakfast|lunch|dinner|buffet|foodie|seafood|shanty|caf[eé]|ice cream|bakery|market|fudpucker|eatery/.test(t))interests.push("food");
  if(/\bbeach(?:es)?\b|seashore|shell island|coastline|sandcastle|oceanfront|beach access/.test(t)&&!/beach (?:hotel|resort|food|restaurants)/.test(title.toLowerCase()))interests.push("beach");
  if(/water ?park|aquatica|volcano bay|typhoon lagoon|blizzard beach|adventure island|shipwreck island|rapids water|splash harbour|sun splash/.test(t))interests.push("waterpark");
  if(/(?:natural|freshwater|florida|state park|silver glen|silver|rainbow|weeki wachee|blue|rock|juniper|ichetucknee|wakulla|de leon|wekiwa|wekiva|fanning|ginnie|alexander|manatee|troy|morrison|palm|madison blue|salt|three sisters|pennyrile) springs?\b|\bsprings? state park\b|\bspring run\b|\bglass bottom boat\b|\bbathing springs\b/.test(t.replace(/coral springs/g,"")))interests.push("springs");
  if(/botanical garden|botanic garden|sunken garden|arboretum|orchid|bromeliad|formal garden|flower garden|gardens\b/.test(t.replace(/busch gardens/g,"")))interests.push("gardens");
  if(/\bzoo\b|zooworld|zoo world|aquarium|gulfarium|marine adventure park|marine park|safari|wildlife sanctuary|animal park|animal attraction|manatee lagoon|dolphin show|animal encounter/.test(t))interests.push("zoos");
  if(!interests.length)interests.push("city");
  const lowCost=/\bfree\b|no[- /]?cost|low[- /]?cost|budget[- ]friendly|inexpensive/.test(title.toLowerCase())||/\bfree (?:admission|entry|access)\b|\badmission (?:is|and parking are generally|and parking are) free\b|\bno admission charge\b|\bfree to visit\b|\bfree of charge\b/.test(reviewed?text:"");
  const budgetIdea=lowCost||/public beach|beach access|beaches|spend time on the beach|city park|public park|splash pad|conservation park|boardwalk|downtown|playground|state park|walking trail|picnic|nature trail|historic district|harborwalk|baytowne wharf|veterans memorial/.test(t);
  return {interests,little:/toddler|preschool|baby|babies|little kids|little ones|small child|young child|peppa pig|family with kids|children’s museum|children's museum|kid friendly|family friendly|playground|splash pad|crayola experience|lion country safari/.test(t)||reviewed&&/\b(?:toddler|preschool|young children|small children|little ones)\b/.test(text),older:/thrill|roller coaster|science|space center|museum|history|hiking|zipline|water\s?park|mini golf|miniature golf|putt putt|observation wheel|gulfarium|arcade|go kart|wildlife|aquarium|zoo|wonderworks|ripley|paddling|snorkel|lighthouse|fort\b/.test(t),relaxed:/museum|historic|history|botanic|garden|beach|springs|aquarium|gulfarium|zoo|wildlife|boardwalk|waterfront|scenic|lighthouse|art gallery|estate|riverwalk|picnic|cruise|boat tour/.test(t)&&!/roller coaster|zipline|thrill ride/.test(title.toLowerCase()),lowCost,budgetIdea,ticketed:/theme park|themepark|disney world|epcot|magic kingdom|sea\s?world|aquatica|busch gardens|legoland|peppa pig|universal studios|epic universe|volcano bay|kennedy space center|icon park|fun spot|wild florida|ripley|gatorland|water park|waterpark|gulfarium|zooworld|zoo world|gulf breeze zoo|wonderworks|pcb wheel|skywheel|mini golf|miniature golf|putt putt|observation wheel|marine adventure park|adventure zone|crayola experience|lion country safari/.test(t)||reviewed&&/\badmission ticket\b|\bseparate paid\b|\bpark admission is listed\b|\bseparate admission\b|\bentry fee\b|\badmission fee\b/.test(text)};
}
function videoSignals(id:string,title:string){
  return signals(title,(memberships.get(id)??[]).join(" "),"",metadata.get(id)?.description??"");
}
/** Individual destinations already covered inside reviewed city guides deserve
 * their own discoverable result, linking to the exact existing article heading. */
function sectionsFor(post:Post,place:{name:string;region:RegionKey},ownedIds:Set<string>):AdventureItem[]{
  if(!post.reviewedDate||!/best things|things to do|favorite things|top \d+|explor|day trip|destination guide|no cost|low.cost|free and low.cost/i.test(post.title))return [];
  const toc=articleToc(post.contentHtml);
  const headings=[...post.contentHtml.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>([\s\S]*?)(?=<h2\b|$)/gi)];
  const items:AdventureItem[]=[];
  for(const m of headings){
    const raw=plain(m[1]);const entry=toc.find(e=>plain(e.label)===raw);if(!entry)continue;
    const title=entry.label.replace(/^\d+[.)]\s*/,"").trim();
    if(/^(?:introduction|conclusion|budget tip|planning|how we|where to stay|choose|choosing|tips|final thoughts|historical stop|getting around|before you go)/i.test(title)||/\bclosed\b/i.test(title))continue;
    const body=m[2];
    const specific=signals(title);
    if(specific.interests.every(i=>i==="city")&&!/park|village|pier|boardwalk|downtown|market|district|square|fort|beach|garden|mall/i.test(title))continue;
    const topic=signals(title,"","",plain(body).slice(0,900),body,true);
    const embedded=[...body.matchAll(/href="([^"]+)"/gi)].map(x=>youtubeId(x[1])).find(id=>id&&ownedIds.has(id));
    const photo=body.match(/<img[^>]*\bsrc="(\/[^"]+)"[^>]*>/i)?.[1];
    // These verified, original photographs show the exact attraction.
    const override=/pcb wheel|formerly skywheel/i.test(title)?"/images/portfolio/pcb-skywheel-editorial.jpg":undefined;
    const image=override??photo??(embedded?thumbnail(embedded):post.image);
    items.push({key:place.region+":"+post.slug+"#"+entry.id,kind:"article",title,city:place.name,region:place.region,image,href:"/"+post.slug+"#"+entry.id,parentTitle:post.title,section:true,detailPrice:/\$\d/.test(plain(body))&&/ticket|admission|entry fee|per person/i.test(plain(body)),videoId:embedded,views:0,primaryInterests:specific.interests,...topic});
  }
  return items;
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
    entries.push({key,kind:"article",title:post.title,city:place.name,region:place.region,image:post.image,href:"/"+post.slug,videoId,primaryInterests:signals(post.title).interests,views:0,...signals(post.title,post.tags.join(" "),[post.category,...post.categories].join(" "),articleTopics(post),post.contentHtml,!!post.reviewedDate)});
    entries.push(...sectionsFor(post,place,regionVideoIds));
  }
  // A corresponding article and video are different experiences. Keep both searchable.
  const used=new Set<string>();
  for(const region of floridaRegions) for(const city of region.cities) for(const v of city.videos){
    if(used.has(v.id))continue;used.add(v.id);
    entries.push({key:"video:"+v.id,kind:"video",city:city.name,region:region.key,title:v.title,image:thumbnail(v.id),href:"https://www.youtube.com/watch?v="+v.id,videoId:v.id,primaryInterests:signals(v.title).interests,views:metadata.get(v.id)?.views??0,...videoSignals(v.id,v.title)});
  }
  for(const region of floridaRegions) for(const v of region.videos){
    if(used.has(v.id))continue;used.add(v.id);
    entries.push({key:"video:"+v.id,kind:"video",city:region.label,region:region.key,title:v.title,image:thumbnail(v.id),href:"https://www.youtube.com/watch?v="+v.id,videoId:v.id,primaryInterests:signals(v.title).interests,views:metadata.get(v.id)?.views??0,...videoSignals(v.id,v.title)});
  }
  // Statewide compilations are valuable for travelers still choosing a region.
  const stateVideos=[
    {id:"FGpQjKaYBxw",title:"Florida’s 9 BEST Botanical Gardens"},
    {id:"RqcLnutBbXQ",title:"Best Florida Beaches for Families"},
    {id:"tSkwCwYsp5Y",title:"Top 7 Best things to do in the ENTIRE state of Florida"},
    {id:"DOxN1m6N6MU",title:"Florida’s 11 Most Unbelievable Restaurants"}
  ];
  for(const v of stateVideos)if(!used.has(v.id)){
    used.add(v.id);
    entries.push({key:"state-video:"+v.id,kind:"video",title:v.title,city:"Across Florida",region:"statewide",image:thumbnail(v.id),href:"https://www.youtube.com/watch?v="+v.id,videoId:v.id,primaryInterests:signals(v.title).interests,views:metadata.get(v.id)?.views??0,...videoSignals(v.id,v.title)});
  }
  for(const slug of ["best-childrens-museums-in-florida","best-florida-springs","best-florida-beach-towns","best-zoos-in-florida","best-florida-botanical-gardens","floridas-top-4-natural-springs","which-florida-beaches-allow-dogs"]){
    const post=getPost(slug);if(!post||!post.image)continue;
    entries.push({key:"state-article:"+slug,kind:"article",title:post.title,city:"Across Florida",region:"statewide",image:post.image,href:"/"+slug,primaryInterests:signals(post.title).interests,views:0,...signals(post.title,post.tags.join(" "),[post.category,...post.categories].join(" "),articleTopics(post),post.contentHtml,!!post.reviewedDate)});
  }
  // These are the actual site pricing pages, mapped to the park's location.
  // Ripley's has several Florida locations and one shared guide.
  const locations:Record<string,{city:string;region:RegionKey}[]> = {
    "disney-world":[{city:"Walt Disney World",region:"central"}],
    "universal-orlando":[{city:"Orlando",region:"central"}],
    "volcano-bay":[{city:"Orlando",region:"central"}],
    "peppa-pig":[{city:"Winter Haven",region:"central"}],
    "legoland":[{city:"Winter Haven",region:"central"}],
    "seaworld-orlando":[{city:"Orlando",region:"central"}],
    "aquatica-orlando":[{city:"Orlando",region:"central"}],
    "discovery-cove":[{city:"Orlando",region:"central"}],
    "busch-gardens-tampa":[{city:"Tampa",region:"gulf"}],
    "adventure-island":[{city:"Tampa",region:"gulf"}],
    "typhoon-lagoon":[{city:"Walt Disney World",region:"central"}],
    "blizzard-beach":[{city:"Walt Disney World",region:"central"}],
    "kennedy-space-center":[{city:"Kennedy Space Center",region:"space"}],
    "wild-florida":[{city:"Kenansville",region:"central"}],
    "fun-spot":[{city:"Orlando & Kissimmee",region:"central"}],
    "icon-park":[{city:"Orlando",region:"central"}],
    "crayola-experience":[{city:"Orlando",region:"central"}],
    "lion-country-safari":[{city:"Loxahatchee",region:"south"}],
    "ripleys":[{city:"Orlando",region:"central"},{city:"Saint Augustine",region:"northeast"},{city:"Panama City Beach",region:"panhandle"}]
  };
  const photos:Record<string,string>={"busch-gardens-tampa":"/images/portfolio/busch-gardens-colorful-tower.webp","peppa-pig":"/images/portfolio/peppa-rainbow-entrance.jpg","seaworld-orlando":"/images/portfolio/seaworld-festival-orca.jpg"};
  for(const park of pricingGuides)for(const location of locations[park.slug]??[]){
    const topic=signals(park.name);
    entries.push({key:"price:"+location.region+":"+park.slug,kind:"pricing",title:park.name+" Pricing Guide",city:location.city,region:location.region,image:photos[park.slug]??parkCoverImages[park.slug]??(park.featured?thumbnail(park.featured.id):"/images/category-pricing-guides.png"),href:"/parks/"+park.slug,primaryInterests:topic.interests,views:0,...topic,interests:[...new Set<AdventureInterest>([...topic.interests,"theme"])],ticketed:true});
  }
  // A destination scope is independent from a geographic region and the
  // selected activity. Disney food, resorts and advice stay searchable.
  const disneyNamed=/\b(?:walt disney world|disney world|magic kingdom|epcot|animal kingdom|hollywood studios|disney springs|blizzard beach|typhoon lagoon|disney resorts?|disney food|disney hotels?|kidcot|fantasmic)\b/i;
  const themeCollection=/florida theme parks|walt disney world|disney world with a toddler|our best disney world tips|disney food challenge|legoland|peppa pig theme park|seaworld|busch gardens|universal orlando|florida water parks/i;
  const disneyPlaylist=(title:string)=>!/^Florida Theme Parks and Disney World$/i.test(title)&&/walt disney world|disney world with a toddler|our best disney world tips|disney food challenge/i.test(title);
  // Keep the verified theme-park playlists discoverable, even when a video
  // has no geographic city assignment yet. Do not invent its city.
  for(const [id,lists] of memberships){
    if(used.has(id)||!lists.some(title=>themeCollection.test(title)))continue;
    const v=metadata.get(id);if(!v?.title)continue;
    const disney=disneyNamed.test(v.title)||lists.some(disneyPlaylist);
    used.add(id);
    entries.push({key:"park-video:"+id,kind:"video",title:v.title,city:disney?"Walt Disney World":"Florida theme parks & attractions",region:disney?"central":"statewide",image:thumbnail(id),href:"https://www.youtube.com/watch?v="+id,videoId:id,primaryInterests:signals(v.title).interests,views:v.views??0,...videoSignals(id,v.title)});
  }
  for(const e of entries){
    const lists=e.videoId?memberships.get(e.videoId)??[]:[];
    const disney=e.city==="Walt Disney World"||lists.some(disneyPlaylist)||(disneyNamed.test(e.title)&&!/\b(?:besides|other than|without)\s+(?:visiting\s+)?disney(?: world)?\b/i.test(e.title));
    const theme=disney||e.primaryInterests.includes("theme")||e.interests.includes("waterpark")||lists.some(title=>themeCollection.test(title))||e.kind==="pricing"&&e.interests.includes("theme");
    e.parkScopes=disney?["disney-world","theme-parks"]:theme?["theme-parks"]:[];
  }
  const anchorNames:Record<RegionKey,string>={panhandle:"Pensacola",northeast:"Saint Augustine",central:"Orlando",space:"Cocoa Beach",treasure:"Fort Pierce",south:"Miami",keys:"Key West",gulf:"Sarasota"};
  const regions=REGIONS.map(r=>{const anchor=places.find(p=>p.name===anchorNames[r.key])??places.find(p=>p.region===r.key);return{...r,x:anchor?.x,y:anchor?.y,count:entries.filter(e=>e.region===r.key).length}});
  // Beyond Florida is deliberately owned editorial content only. Use the
  // channel's actual geographic playlist memberships, not external discovery.
  const beyondPlaylists=new Set(["playlist-beyond-florida","playlist-bahamas-vacation","playlist-the-carolinas","playlist-so-this-is-savannah"]);
  const beyondIds=new Set(playlistMemberships.filter(p=>beyondPlaylists.has(p.slug)).flatMap(p=>p.videoIds));
  for(const v of videoSnapshot.shows["beyond-florida"]??[]) beyondIds.add(v.id);
  const beyondCityById:Record<string,string>={"wqaYgUP4as4":"Freeport, Bahamas","jJSrd3cbguY":"Savannah, Georgia","FO8NBtyGZSw":"Foley, Alabama","ZMhW5GXkR6k":"Mount Airy, North Carolina","YLjwnTF6gBI":"Labadee, Haiti","Hi9JTT45huU":"Ocho Rios, Jamaica","mDwIxVtDFhk":"Freeport, Bahamas","bQCjKaRd2Vk":"Freeport, Bahamas","sypQOHUZ7qo":"Martinsville, Virginia","2Ex44QZVSA4":"Greenville, South Carolina","KQq_b586r6Q":"Grand Cayman, Cayman Islands","M0VPokUqKcM":"Greenville, South Carolina","1zxtPOvGPZQ":"Savannah, Georgia","9ZhEHmufAzY":"Savannah, Georgia","dknNi2rEHzs":"Virginia","5pXSHyd5Uhg":"Charlotte, North Carolina","obgKq_jPmGI":"Savannah, Georgia","X_S3w67S0UY":"Freeport, Bahamas","3udBJM2OYmY":"Asheville, North Carolina","Un8xgJphioM":"Easley, South Carolina"};
  const explicit=new Set(["best-things-to-do-in-savannah-georgia","best-things-to-do-in-foley-alabama","best-things-to-do-in-freeport-bahamas-with-kids","cruise-reviews-dining-on-carnivals-mardi-gras"]);
  const beyondArticles=posts.filter(p=>explicit.has(p.slug)||p.tags.some(t=>beyondPlaylists.has(t)||t==="beyond-florida")||p.categories.includes("beyond-florida")||!!p.videoId&&beyondIds.has(p.videoId));
  const articlePlaces:Record<string,string>={"best-things-to-do-in-savannah-georgia":"Savannah, Georgia","best-things-to-do-in-foley-alabama":"Foley, Alabama","best-things-to-do-in-freeport-bahamas-with-kids":"Freeport, Bahamas"};
  for(const p of beyondArticles)entries.push({key:"beyond-article:"+p.slug,kind:"article",title:p.title,city:articlePlaces[p.slug]??(p.videoId?beyondCityById[p.videoId]:undefined)??"Beyond Florida",region:"beyond-florida",image:p.image||"/images/category-florida-guides.png",href:"/"+p.slug,views:0,primaryInterests:signals(p.title).interests,...signals(p.title,p.tags.join(" "),p.category,articleTopics(p),p.contentHtml,!!p.reviewedDate)});
  for(const id of beyondIds){const v=metadata.get(id);if(!v?.title)continue;entries.push({key:"beyond-video:"+id,kind:"video",title:v.title,city:beyondCityById[id]??"Beyond Florida",region:"beyond-florida",image:thumbnail(id),href:"https://www.youtube.com/watch?v="+id,videoId:id,views:v.views??0,primaryInterests:signals(v.title).interests,...videoSignals(id,v.title)});}
  return {entries,regions};
}
