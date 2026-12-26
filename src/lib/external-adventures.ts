import catalog from "../../content/external-adventures.json";
import type {AdventureInterest,AdventureItem} from "@/lib/adventure-index";
import type {RegionKey} from "@/lib/places";
import {ticketPrices} from "@/lib/ticket-prices";
import {getPost} from "@/lib/content";
export type FamilyFit={young:"excellent"|"good"|"conditional";setting:"indoor"|"outdoor"|"mixed";why:string;affordable:boolean;source?:string};
export type ExternalAdventure={id:string;title:string;city:string;region:RegionKey;interests:AdventureInterest[];budget:"low"|"ticketed"|"unknown";relaxed:boolean;summary:string;sourceUrl:string;aliases:string[];checked:string;fit?:FamilyFit;guideSlug?:string;editorialHref?:string;};
export type CoverageLink={kind:"article"|"video"|"pricing";title:string;href:string};
export type ExternalRecommendation=ExternalAdventure & {coverage:CoverageLink[];nearby:CoverageLink[];admission?:{min:number;max:number;description:string};};
const norm=(s:string)=>" "+s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/['’]/g,"").replace(/[^a-z0-9]+/g," ").trim()+" ";
const includes=(a:string,b:string)=>norm(a).includes(norm(b));
const citySame=(a:string,b:string)=>norm(a)===norm(b)||includes(a,b)||includes(b,a);
const toLink=(e:AdventureItem):CoverageLink=>({kind:e.kind,title:e.title,href:e.href});
export function getExternalRecommendations(entries:AdventureItem[]):ExternalRecommendation[]{
 return (catalog as ExternalAdventure[]).map(item=>{
  const candidates=entries.filter(e=>e.region===item.region);
  const overlaps=(e:AdventureItem)=>e.interests.some(i=>item.interests.includes(i));
  const aliasMatch=(e:AdventureItem)=>item.aliases.some(alias=>includes(e.title,alias));
  const broadCityAliases=new Set(["panama city beach","fort lauderdale","vero beach","stuart","marathon","florida keys","tampa riverwalk","st. augustine","saint augustine"]);
  const direct=candidates.filter(e=>overlaps(e)&&item.aliases.some(alias=>includes(e.title,alias)&&(!broadCityAliases.has(alias.toLowerCase())||e.primaryInterests.some(t=>item.interests.includes(t)))));
  // A directly named section offers much better discovery than a generic city roundup.
  const sorted=[...direct].sort((a,b)=>Number(b.section??false)-Number(a.section??false)||b.views-a.views);
  const coverage:CoverageLink[]=[];
  for(const kind of ["pricing","video","article"] as const){
    const choice=sorted.find(e=>e.kind===kind);
    if(choice)coverage.push(toLink(choice));
  }
  const article=sorted.find(e=>e.kind==="article"&&e.videoId);
  if(!coverage.some(x=>x.kind==="video")&&article?.videoId)coverage.push({kind:"video",title:"Watch our related video",href:"https://www.youtube.com/watch?v="+article.videoId});
  if(item.editorialHref&&!coverage.some(c=>c.kind==="article")){const post=getPost(item.editorialHref.replace(/^\//,""));if(post)coverage.push({kind:"article",title:post.title,href:item.editorialHref});}
  const covered=new Set(coverage.map(x=>x.href));
  const nearby=(!coverage.length?candidates.filter(e=>citySame(e.city,item.city)&&overlaps(e)&&!aliasMatch(e)):[]).sort((a,b)=>Number(b.kind==="video")-Number(a.kind==="video")||b.views-a.views).filter(e=>!covered.has(e.href));
  const prices=item.guideSlug?ticketPrices.filter(q=>q.park===item.guideSlug&&q.unit==="per person"&&Date.parse(q.expiresAt)>Date.now()):[];
  const amounts=prices.map(q=>q.amount);
  const admission=amounts.length?{min:Math.min(...amounts),max:Math.max(...amounts),description:item.id==="crayola-experience"?"Ages 3+; one-day offers; some tax/fees may differ. Ages 2 & under free.":"Varies by age and weekday; plus tax. Ages 2 & under free."}:undefined;
  return {...item,coverage,nearby:nearby.slice(0,2).map(toLink),admission};
 });
}
export const regionResources:Record<RegionKey|"any",{title:string;url:string}>={
 any:{title:"Explore Visit Florida",url:"https://www.visitflorida.com/"},
 panhandle:{title:"Explore Northwest Florida",url:"https://www.visitflorida.com/places-to-go/northwest/"},
 northeast:{title:"Explore Northeast Florida",url:"https://www.visitflorida.com/places-to-go/northeast/"},
 central:{title:"Explore Central Florida",url:"https://www.visitorlando.com/things-to-do/"},
 space:{title:"Explore the Space Coast",url:"https://www.visitspacecoast.com/"},
 treasure:{title:"Explore the Treasure Coast",url:"https://discovermartin.com/"},
 south:{title:"Explore South Florida",url:"https://www.miamiandbeaches.com/things-to-do"},
 keys:{title:"Explore the Florida Keys",url:"https://visitfloridakeys.com/"},
 gulf:{title:"Explore the Gulf Coast",url:"https://www.visittampabay.com/"}
};