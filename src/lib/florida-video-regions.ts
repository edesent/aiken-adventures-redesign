import snapshot from "../../content/florida-region-videos.json";
import { REGIONS, places, type RegionKey } from "@/lib/places";
import { getPost, type Post } from "@/lib/content";
import { newestFirst } from "@/components/blog-article-list";

export type RegionVideo={id:string;title:string};
export type VideoCity={name:string;videos:RegionVideo[];playlistIds?:string[];lat?:number;lng?:number};
export type FloridaVideoRegion={region:RegionKey;cities:VideoCity[];extraVideos?:RegionVideo[];playlistIds?:string[]};

const saved=snapshot as FloridaVideoRegion[];
export const floridaRegions=REGIONS.map(region=>{
  const entry=saved.find(entry=>entry.region===region.key);
  const cities=entry?.cities || [];
  const videos=[...new Map([...cities.flatMap(city=>city.videos),...(entry?.extraVideos||[])].map(video=>[video.id,video])).values()];
  return {...region,cities,videos,playlistIds:entry?.playlistIds||[]};
});
export function getFloridaRegion(key:string) {return floridaRegions.find(region=>region.key===key);}
export function getFloridaRegionArticles(key:string) {
  const guides=places.filter(place=>place.region===key).flatMap(place=>place.guides).map(guide=>getPost(guide.slug)).filter((post):post is Post=>Boolean(post));
  return newestFirst([...new Map(guides.map(post=>[post.slug,post])).values()]);
}
