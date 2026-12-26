import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { VideoCard } from "@/components/video-card";
import { ExpandableVideoList } from "@/components/expandable-video-list";
import { ShowCards } from "@/components/show-cards";
import { RelatedArticleStack } from "@/components/related-article-stack";
import { FloridaVideoHub } from "@/components/florida-video-hub";
import { getLatestVideos, getShows, formatViews, getParkPlaylistEntries, type Video } from "@/lib/youtube";
import { parkGuides } from "@/lib/park-guides";
import { site } from "@/lib/content";

export const revalidate=3600;
type Props={params:Promise<{slug:string}>};
type HubVideo={id:string;title:string;description?:string;meta?:string};

export function generateStaticParams(){return [...site.channel.shows.filter(show=>show.slug!=="florida-city-tours").map(show=>({slug:show.slug})),{slug:"shorts"}];}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params;
  const show=site.channel.shows.find(show=>show.slug===slug);
  return {title:show?.title || (slug==="shorts"?"Shorts":"Videos"),description:show?.blurb || "Quick AikenAdventures videos and related family travel guides.",alternates:{canonical:`/videos/${slug}`}};
}
const fromVideo=(v:Video):HubVideo=>({id:v.id,title:v.title,description:v.description,meta:v.views>0||v.published?formatViews(v.views):undefined});
const unique=(videos:HubVideo[])=>[...new Map(videos.map(v=>[v.id,v])).values()];
const resortGroups=[
  {slug:"disney-world",name:"Walt Disney World Resort",parks:["disney-world","magic-kingdom","epcot","animal-kingdom","hollywood-studios","typhoon-lagoon","blizzard-beach"],pattern:/disney|magic kingdom|epcot|animal kingdom|hollywood studios|typhoon lagoon|blizzard beach/i},
  {slug:"seaworld-busch-gardens",name:"SeaWorld / Busch Gardens",parks:["seaworld-orlando","aquatica-orlando","busch-gardens-tampa","discovery-cove","adventure-island"],pattern:/sea\s?world|aquatica|busch gardens|discovery cove|adventure island/i},
  {slug:"legoland-peppa-pig",name:"LEGOLAND / Peppa Pig",parks:["legoland","legoland-water-park","peppa-pig"],pattern:/legoland|peppa pig|sea life.*winter haven|cypress gardens/i},
  {slug:"universal-orlando",name:"Universal Orlando Resort",parks:["universal-orlando","universal-studios-florida","islands-of-adventure","epic-universe","volcano-bay"],pattern:/universal|islands of adventure|epic universe|volcano bay/i},
];
async function resortVideos(group:typeof resortGroups[number], videos:HubVideo[]) {
  const relevant=parkGuides.filter(park=>group.parks.includes(park.slug));
  const playlistIds=[...new Set(relevant.map(park=>park.playlist?.id).filter((id):id is string=>Boolean(id)))];
  const lists=await Promise.all(playlistIds.map(async id=>({id,entries:await getParkPlaylistEntries(id)})));
  const specific=lists.flatMap(list=>list.entries.filter(v=>v.creator.toLowerCase().replace(/\s+/g,"")==="aikenadventures"&&(list.id!=="PLEQb1SPMFOqwDiNqd2VgWL2owZUYxT9Jl"||group.pattern.test(v.title))).map(v=>({id:v.id,title:v.title})));
  const knownHub=videos.filter(v=>group.pattern.test(v.title));
  return unique([...relevant.flatMap(park=>park.featured?[park.featured]:[]),...specific,...knownHub]);
}
function VideoFeature({video}:{video:HubVideo}) {
  return <div className="videos-lead">
    <VideoCard id={video.id} title={video.title} meta={video.meta} variant="feature" eager/>
    {video.description?<p>{video.description}</p>:null}
  </div>;
}
const ticketGroups:Record<string,{slug:string;label:string}[]>={
  "disney-world":[{slug:"disney-world",label:"Disney World tickets"}],
  "seaworld-busch-gardens":[{slug:"seaworld-orlando",label:"SeaWorld"},{slug:"busch-gardens-tampa",label:"Busch Gardens"},{slug:"aquatica-orlando",label:"Aquatica"},{slug:"adventure-island",label:"Adventure Island"},{slug:"discovery-cove",label:"Discovery Cove"}],
  "legoland-peppa-pig":[{slug:"legoland",label:"LEGOLAND"},{slug:"peppa-pig",label:"Peppa Pig"}],
  "universal-orlando":[{slug:"universal-orlando",label:"Universal Orlando tickets"}],
};
function ParkTicketLinks({group}:{group:string}) {
  const links=(ticketGroups[group]||[]).filter(link=>parkGuides.some(park=>park.slug===link.slug));
  if(!links.length)return null;
  return <div className="park-video-ticket-links"><p className="eyebrow">Plan your visit · pricing &amp; tickets</p><nav aria-label="Park pricing guides">{links.map(link=><Link key={link.slug} className="button" href={`/parks/${link.slug}`}>{link.label} →</Link>)}</nav></div>;
}
function VideoCollection({title,videos,topic,group}: {title:string;videos:HubVideo[];topic:string;group?:string}){
  const [feature,...more]=videos;
  if(!feature)return null;
  return <section className={`topic-footer video-hub-collection${group?" compact-park-video-collection":""}`} id={group?`video-park-${group}`:undefined}>
    <div className="section-heading"><p className="eyebrow">{videos.length} {videos.length===1?"video":"videos"}</p><h2>{title}</h2></div>
    <VideoFeature video={group?{...feature,description:undefined}:feature}/>
    {!group?<RelatedArticleStack topic={topic}/>:null}
    {more.length?<><p className="eyebrow topic-feature-label">More videos in this collection</p><ExpandableVideoList videos={more.map(video=>({...video,anchorId:`${topic}-${video.id}`}))} previewCount={group?3:4}/></>:null}
    {group?<ParkTicketLinks group={group}/>:null}
  </section>;
}

export default async function VideoHub({params}:Props){
  const {slug}=await params;
  const [shows,latest]=await Promise.all([getShows(),getLatestVideos()]);
  const show=shows.find(show=>show.slug===slug);
  const isShorts=slug==="shorts";
  if(!show&&!isShorts)notFound();
  if(slug==="florida-city-tours"&&show)return <FloridaVideoHub show={show}/>;
  const videos=(show?.videos || latest.filter(video=>video.isShort)).map(fromVideo);
  const title=show?.title || "Shorts";
  const blurb=show?.blurb || "Quick adventures, fun family moments and little discoveries.";
  const otherShows=shows.filter(entry=>entry.slug!==slug);
  const groups=slug==="theme-parks"?await Promise.all(resortGroups.map(async group=>({...group,videos:await resortVideos(group,videos)}))):null;
  const other=groups?unique([...videos.filter(video=>!groups.some(group=>group.videos.some(v=>v.id===video.id))),...parkGuides.filter(park=>["fun-spot","icon-park","kennedy-space-center","wild-florida","ripleys"].includes(park.slug)&&park.featured).map(park=>park.featured!)]):[];
  return <>
    <header className="archive-header"><div className="section-wrap archive-header-inner">
      <Breadcrumbs trail={[{label:"Videos",href:"/videos"},{label:title}]}/>
      <p className="eyebrow">Watch &amp; explore</p>
      <h1 className="sticker sticker-md">{title}</h1><p className="archive-description">{blurb}</p>
      {groups?<nav className="show-jump" aria-label="Explore resort collections">{groups.filter(group=>group.videos.length).map(group=><a key={group.slug} href={`#video-park-${group.slug}`}>{group.name}</a>)}{other.length?<a href="#video-park-other-than-theme-parks">Other Than Theme Parks</a>:null}</nav>:null}
      {show?.playlistId?<a className="text-link" href={`https://www.youtube.com/playlist?list=${show.playlistId}`} target="_blank" rel="noopener noreferrer">Full playlist on YouTube →</a>:null}
    </div></header>
    <div className="section-wrap video-hub-groups">
      {groups?<>{groups.map(group=>group.videos.length?<VideoCollection key={group.slug} group={group.slug} title={group.name} videos={group.videos} topic={slug}/>:null)}{other.length?<VideoCollection group="other-than-theme-parks" title="Other Than Theme Parks" videos={other} topic={slug}/>:null}</>:<VideoCollection title="Watch this collection" videos={videos} topic={slug}/>}
      {!videos.length&&!groups?<p className="empty-state">More videos in this collection are on the way.</p>:null}
    </div>
    {groups?<section className="section-wrap park-pricing-invite"><div className="topic-footer">
      <p className="eyebrow">Ready to plan your park day?</p>
      <h2>Compare Florida theme park ticket prices</h2>
      <p>Explore our pricing guides, ticket options and practical advice for choosing the right parks for your family.</p>
      <Link className="button large" href="/best-deals-attraction-tickets">Explore all park pricing guides <span aria-hidden="true">→</span></Link>
    </div></section>:null}
    {groups?<section className="shows show-swipe-section park-article-swipe-section"><div className="section-wrap">
      <div className="section-heading"><p className="eyebrow">Prefer to read?</p><h2>Explore our theme park articles</h2><p>Swipe to choose a park and find our family-tested travel guides.</p></div>
      <div className="show-grid show-swipe-grid" aria-label="Browse park article collections" tabIndex={0}>
        {groups.map(group=><RelatedArticleStack key={group.slug} topic={slug} parkGroup={group.slug} carouselTitle={group.name}/>)}
        <RelatedArticleStack topic={slug} parkGroup="other-than-theme-parks" carouselTitle="Other Than Theme Parks"/>
      </div>
    </div></section>:null}
    <section className="shows show-swipe-section"><div className="section-wrap">
      <div className="section-heading"><p className="eyebrow">Keep exploring</p><h2>More shows</h2><p>Swipe to discover another series.</p></div>
      <ShowCards shows={otherShows} shorts={isShorts?[]:latest.filter(video=>video.isShort)} homepage carousel/>
      <div className="center-row"><Link className="button" href="/videos">Return to the video library →</Link></div>
    </div></section>
  </>;
}
