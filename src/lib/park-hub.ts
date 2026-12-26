import { floridaMatchParks } from "@/lib/florida-park-match";
import { parkGuides, getParkGuide } from "@/lib/park-guides";
import { parkPlaylistSnapshot } from "@/lib/park-playlists";
import { posts, getPost, type Post } from "@/lib/content";
import videoSnapshot from "../../content/videos.json";

type Media = {id:string;title:string};
const patterns:Record<string,RegExp>={
 "magic-kingdom":/magic kingdom/i, epcot:/epcot/i, "hollywood-studios":/hollywood studios/i,
 "animal-kingdom":/animal kingdom/i, "disney-world":/disney world|magic kingdom|epcot|hollywood studios|animal kingdom|typhoon lagoon|blizzard beach/i,
 "universal-orlando":/universal (?:orlando|studios)|islands of adventure|epic universe|volcano bay/i,
 "universal-studios-florida":/universal studios/i, "islands-of-adventure":/islands of adventure/i,
 "epic-universe":/epic universe/i, "volcano-bay":/volcano bay/i,
 "seaworld-orlando":/sea\s?world/i, "busch-gardens-tampa":/busch gardens/i,
 "aquatica-orlando":/aquatica/i, "discovery-cove":/discovery cove/i, "adventure-island":/adventure island/i,
 legoland:/legoland/i, "legoland-water-park":/legoland.*water\s?park|water\s?park.*legoland/i, "peppa-pig":/peppa pig/i,
 "fun-spot":/fun spot/i, "fun-spot-orlando":/fun spot/i, "fun-spot-kissimmee":/fun spot/i,
 "typhoon-lagoon":/typhoon lagoon/i, "blizzard-beach":/blizzard beach/i,
 "kennedy-space-center":/kennedy space center/i, "wild-florida":/wild florida/i, "icon-park":/icon park|orlando eye/i,
 ripleys:/ripley.s/i, "crayola-experience":/crayola experience/i, "lion-country-safari":/lion country safari/i
};
export const parkHubSlugs=[...new Set([...floridaMatchParks.map(p=>p.slug),...parkGuides.map(p=>p.slug)])];
const allVideos:Media[]=[...videoSnapshot.latest,...Object.values(videoSnapshot.shows).flat(),...Object.values(parkPlaylistSnapshot).flat().filter(v=>v.creator.toLowerCase().replace(/\s+/g,"")==="aikenadventures")];
const uniqueVideos=(videos:Media[])=>[...new Map(videos.map(v=>[v.id,v])).values()];
const uniquePosts=(articles:Post[])=>[...new Map(articles.map(a=>[a.slug,a])).values()];
function exact(slug:string,title:string){
 if(!patterns[slug]?.test(title))return false;
 if(slug==="animal-kingdom"&&/animal kingdom lodge|kidani village|jumbo house|jambo house/i.test(title))return false;
 if(slug==="universal-studios-florida"&&/disabilities|islands of adventure|epic universe|volcano bay/i.test(title))return false;
 if(slug==="fun-spot-orlando"&&/kissimmee|old town/i.test(title))return false;
 if(slug==="fun-spot-kissimmee"&&!/kissimmee|old town/i.test(title))return false;
 if(slug==="seaworld-orlando"&&/san diego|san antonio/i.test(title))return false;
 if(slug==="legoland"&&/water\s?park/i.test(title))return false;
 return true;
}
export function getParkHub(slug:string){
 if(!parkHubSlugs.includes(slug))return null;
 const match=floridaMatchParks.find(p=>p.slug===slug);
 const guide=getParkGuide(match?.pricingSlug??slug);
 if(!guide)return null;
 const name=match?.name??guide.name;
 const pool=uniqueVideos([...(match?.videos??[]),...(guide.featured?[guide.featured]:[]),...allVideos]);
 const directVideos=pool.filter(v=>exact(slug,v.title)||(slug==="fun-spot-orlando"&&match?.videos.some(x=>x.id===v.id)&&!/kissimmee|old town/i.test(v.title)));
 const directArticles=posts.filter(p=>exact(slug,p.title)||exact(slug,p.slug.replaceAll("-"," ")));
 const curatedArticles=(match?.articles??[]).map(a=>getPost(a.slug)).filter((a):a is Post=>Boolean(a));
 const groupParks=floridaMatchParks.filter(p=>p.slug!==slug&&getParkGuide(p.pricingSlug)?.group===guide.group);
 const siblingMedia=guide.group==="Other Florida attractions"?[]:groupParks.flatMap(p=>p.videos.slice(0,1));
 const siblingArticles=guide.group==="Other Florida attractions"?[]:groupParks.flatMap(p=>p.articles.slice(0,1)).map(a=>getPost(a.slug)).filter((a):a is Post=>Boolean(a));
 const videos=uniqueVideos(directVideos);
 const articles=uniquePosts(directArticles);
 const relatedVideos=uniqueVideos([...(match?.videos??[]),...siblingMedia]).filter(v=>!videos.some(x=>x.id===v.id)).slice(0,4);
 const relatedArticles=uniquePosts([...curatedArticles,...siblingArticles]).filter(a=>!articles.some(x=>x.slug===a.slug)).slice(0,4);
 return {slug,name,guide,pricingHref:"/parks/"+guide.slug,blurb:match?.blurb??guide.tips[0]??"Explore family travel ideas and compare admission options.",videos,articles,relatedVideos,relatedArticles};
}
