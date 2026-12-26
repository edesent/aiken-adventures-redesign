import snapshot from "../../content/florida-region-videos.json";
import { REGIONS, places, type RegionKey } from "@/lib/places";
import { getPost, type Post } from "@/lib/content";
import { newestFirst } from "@/components/blog-article-list";
import { getOwnedPlaylistFeed } from "@/lib/youtube";
import playlistMemberships from "../../content/playlist-memberships.json";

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
/** The committed, verified full playlists protect older videos; recent additions
 * are merged from YouTube's own public feed every hour. */
export async function getLiveFloridaRegions() {
  const ids=[...new Set([...saved.flatMap(region=>[...(region.playlistIds||[]),...region.cities.flatMap(city=>city.playlistIds||[])]),"PLM-9HV1TlCTE"])];
  const feeds=new Map(await Promise.all(ids.map(async id=>[id,await getOwnedPlaylistFeed(id)] as const)));
  const excluded=(pid:string,videoId:string)=>(playlistMemberships as {playlistId:string;excludedVideoIds?:string[]}[]).find(p=>p.playlistId===pid)?.excludedVideoIds?.includes(videoId);
  const entries=(pid:string)=>(feeds.get(pid)||[]).filter(v=>!excluded(pid,v.id)).map(v=>({id:v.id,title:v.title}));
  const merge=(existing:RegionVideo[], recent:RegionVideo[])=>[...new Map([...existing,...recent].map(video=>[video.id,video])).values()];
  const broad=entries("PLM-9HV1TlCTE");
  const norm=(s:string)=>s.toLowerCase().replace(/\bst\.?\s/g,"saint ").replace(/[^a-z0-9]+/g," ").trim();
  function matchCity(title:string,cities:VideoCity[]){
    const normalized=" "+norm(title)+" ";
    return [...cities].sort((a,b)=>b.name.length-a.name.length).find(c=>normalized.includes(" "+norm(c.name)+" "));
  }
  return floridaRegions.map(region=>{
    const regional=region.playlistIds.flatMap(entries);
    let additional=merge(region.videos,regional);
    const cities=region.cities.map(city=>{
      const direct=(city.playlistIds||[]).flatMap(entries);
      const identified=[...regional,...broad].filter(v=>matchCity(v.title,region.cities)?.name===city.name);
      const videos=merge(city.videos,[...direct,...identified]);
      additional=merge(additional,videos);
      return {...city,videos};
    });
    return {...region,cities,videos:additional};
  });
}

export function getFloridaRegion(key:string) {return floridaRegions.find(region=>region.key===key);}
export function getFloridaRegionArticles(key:string) {
  const guides=places.filter(place=>place.region===key).flatMap(place=>place.guides).map(guide=>getPost(guide.slug)).filter((post):post is Post=>Boolean(post));
  return newestFirst([...new Map(guides.map(post=>[post.slug,post])).values()]);
}
