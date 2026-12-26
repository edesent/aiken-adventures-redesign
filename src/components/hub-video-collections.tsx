import Link from "next/link";
import { ShowCards } from "@/components/show-cards";
import { site, type Post } from "@/lib/content";
import { getShows, thumbnail } from "@/lib/youtube";
import { parkGuides } from "@/lib/park-guides";
import { parkPlaylistSnapshot } from "@/lib/park-playlists";

const seriesByTopic:Record<string,string[]> = {
  floridaguides:["florida-city-tours"],
  florida:["florida-city-tours","theme-parks"],
  toddlertravel:["toddler-travel-tips"],
  cruises:["cruises"],
  "family-adventures":["perfect-family-days"],
  "beyond-florida":["beyond-florida"],
  disneywithtoddlers:["toddler-travel-tips","theme-parks"],
  "packing-lists":["pack-and-prep"],
};

function VideoStack({href,title,ids,description,playlist=true}:{href:string;title:string;ids:string[];description:string;playlist?:boolean}) {
  if(!ids.length)return null;
  return <Link href={href} className="show-card hub-video-stack">
    <span className="show-stack" aria-hidden="true">
      {ids.slice(0,3).map(id=><img key={id} src={thumbnail(id)} alt="" loading="lazy" decoding="async"/>)}
    </span>
    <small className="show-content-kind">▶ {playlist?"Video playlist":"Watch video"}</small>
    <h3>{title}</h3>
    <p>{description}</p>
  </Link>;
}

/** Shared real playlists, brought together with the article topic. */
export async function HubVideoCollections({topic}:{topic:string}) {
  const slugs=seriesByTopic[topic] || [];
  if(topic==="content-creation" && site.channel.originVideoId) return <div className="hub-video-collections">
    <p className="eyebrow">Watch our story</p>
    <VideoStack href={`https://www.youtube.com/watch?v=${site.channel.originVideoId}`} title="How YouTube Changed Our Lives" ids={[site.channel.originVideoId]} description="Meet the family behind AikenAdventures and our content-creation journey." playlist={false}/>
  </div>;
  if(!slugs.length)return null;
  const shows=(await getShows()).filter(show=>slugs.includes(show.slug)&&show.videos.length);
  if(!shows.length)return null;
  return <div className="hub-video-collections">
    <p className="eyebrow">Watch more from this topic</p>
    <ShowCards shows={shows} homepage />
  </div>;
}

const parkSlugByGroup:Record<string,string> = {
  seaworld:"seaworld-orlando",aquatica:"aquatica-orlando","busch-gardens":"busch-gardens-tampa",
};

export function ParkVideoStack({groupSlug,articles}:{groupSlug:string;articles:Post[]}) {
  const park=parkGuides.find(p=>p.slug===(parkSlugByGroup[groupSlug]||groupSlug));
  if(park?.playlist) {
    const videos=(parkPlaylistSnapshot[park.playlist.id]||[]).filter(v=>v.creator.toLowerCase().includes("aikenadventures"));
    const featured=videos.find(v=>v.id===park.featured?.id);
    const ids=[...new Set([...(featured?[featured.id]:[]),...videos.map(v=>v.id)])].slice(0,3);
    if(ids.length)return <div className="hub-park-video">
      <VideoStack href={`/parks/${park.slug}#playlist`} title={park.playlist.title} ids={ids} description="Explore our related video playlist." />
    </div>;
  }
  const featured=park?.featured || articles.find(post=>post.videoId)?.videoId && {id:articles.find(post=>post.videoId)!.videoId!,title:articles.find(post=>post.videoId)!.title};
  if(featured)return <div className="hub-park-video">
    <VideoStack href={`https://www.youtube.com/watch?v=${featured.id}`} title={featured.title} ids={[featured.id]} description="Watch our video about this adventure." playlist={false}/>
  </div>;
  return null;
}
