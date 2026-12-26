import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { VideoCard } from "@/components/video-card";
import { ExpandableVideoList } from "@/components/expandable-video-list";
import { ShowCards } from "@/components/show-cards";
import { RelatedArticleStack, PlaylistReadingCard } from "@/components/related-article-stack";
import { FloridaVideoHub } from "@/components/florida-video-hub";
import { getLatestVideos, getShows, formatViews, getParkPlaylistEntries, getOwnedPlaylistFeed, type Video } from "@/lib/youtube";
import { parkGuides } from "@/lib/park-guides";
import { site } from "@/lib/content";
import playlistMemberships from "../../../../content/playlist-memberships.json";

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
type TopicSpec={slug:string;name:string;playlistIds?:string[];includeIds?:string[];feature?:string};
const cruiseSpecs:TopicSpec[]=[
  {slug:"carnival-sunrise",name:"Carnival Sunrise with Kids",playlistIds:["PLEQb1SPMFOqwkhDl4pTnuh-N14oTVJhZY"],feature:"nd6PJqqGpFk"},
  {slug:"celebrity-silhouette",name:"Celebrity Silhouette",playlistIds:["PLEQb1SPMFOqzROUMsAPswTSmYiCBFdOxG"],feature:"MhOUt3satUY"},
  {slug:"margaritaville-paradise",name:"Margaritaville at Sea & The Bahamas",playlistIds:["PLEQb1SPMFOqx8f6UKnAAUDuXSx-WzHiRS"],feature:"589mTv_B3fE"},
  {slug:"cruise-prep",name:"Cruising with Kids: Tips & Packing",includeIds:["buln5cDQYko","fQ1ze--v2u0","zDgDXKAUfFY","LCfRRmc1jo0","woaudYSluJ8","haZfFfbWvHI","HPZY-MFv8HQ"],feature:"buln5cDQYko"},
];
const toddlerSpecs:TopicSpec[]=[
  {slug:"disney-with-toddlers",name:"Disney World with Toddlers",playlistIds:["PLEQb1SPMFOqwZcVNpZCWJbTXoCO-oWKLJ"],feature:"eZtr1CoOxOI"},
  {slug:"attractions-with-toddlers",name:"Theme Parks & Family Attractions",playlistIds:["PLEQb1SPMFOqzXfHh2icrwaYIann3WtRIU","PLEQb1SPMFOqwokIAxAMxPu9yFWUQB-J05"],feature:"U168ruPumuU"},
  {slug:"family-travel-prep",name:"Road Trips, Hotels, Beaches & Packing",includeIds:["aQA6JeEmQpk","QkXIN-oe2AA","WH-mFBivDl8","UuWR7z7zzSU","2BSnJRyN4j8","iaMGAg4lEKI"],feature:"aQA6JeEmQpk"},
  {slug:"cruising-with-toddlers",name:"Cruising with Toddlers",includeIds:["buln5cDQYko","fQ1ze--v2u0","LCfRRmc1jo0","e8DzlWu9nyo","M2WwEcxS-gE"],feature:"buln5cDQYko"},
];
const beyondSpecs:TopicSpec[]=[
  {slug:"bahamas",name:"The Bahamas",playlistIds:["PLEQb1SPMFOqx8f6UKnAAUDuXSx-WzHiRS"],feature:"wqaYgUP4as4"},
  {slug:"savannah",name:"Savannah, Georgia",playlistIds:["PLEQb1SPMFOqz6wFCPoz22occH8ZmSsU7s"],includeIds:["jJSrd3cbguY"],feature:"jJSrd3cbguY"},
  {slug:"carolinas",name:"The Carolinas",playlistIds:["PLEQb1SPMFOqzAWHoqRNwpg4vTNv9SyBkM"],feature:"ZMhW5GXkR6k"},
  {slug:"caribbean",name:"Caribbean Port Adventures",includeIds:["YLjwnTF6gBI","Hi9JTT45huU","KQq_b586r6Q"],feature:"Hi9JTT45huU"},
  {slug:"southern-road-trips",name:"More Southern Road Trips",includeIds:["FO8NBtyGZSw","sypQOHUZ7qo","dknNi2rEHzs"],feature:"FO8NBtyGZSw"},
];
async function topicCollections(specs:TopicSpec[],videos:HubVideo[],all:HubVideo[]){
  const known=new Map(unique([...all,...videos]).map(v=>[v.id,v]));
  const used=new Set<string>();
  const result=[];
  for(const spec of specs){
    const ids=spec.playlistIds||[];
    const refreshed=(await Promise.all(ids.map(getOwnedPlaylistFeed))).flat().map(fromVideo);
    refreshed.forEach(video=>known.set(video.id,video));
    const included=[...(spec.feature?[spec.feature]:[]),...(spec.includeIds||[]),...ids.flatMap(id=>(playlistMemberships.find(p=>p.playlistId===id)?.videoIds||[])),...refreshed.map(v=>v.id)];
    const groupVideos=[...new Set(included)].map(id=>known.get(id)).filter((v):v is HubVideo=>!!v&&!used.has(v.id));
    if(groupVideos.length<2)continue;
    groupVideos.forEach(v=>used.add(v.id));
    result.push({...spec,videos:groupVideos});
  }
  const leftover=videos.filter(v=>!used.has(v.id));
  if(leftover.length&&result.length)result[result.length-1].videos=unique([...result[result.length-1].videos,...leftover]);
  return result;
}
const groupAnchor=(topic:string,group:string)=>topic==="theme-parks"?`video-park-${group}`:`video-collection-${group}`;
function VideoFeature({video}:{video:HubVideo}) {
  return <div className="videos-lead">
    <VideoCard id={video.id} title={video.title} meta={video.meta} variant="feature" eager/>
    {video.description?<p>{video.description}</p>:null}
  </div>;
}
function VideoCollection({title,videos,topic,group}: {title:string;videos:HubVideo[];topic:string;group?:string}){
  const [feature,...more]=videos;
  if(!feature)return null;
  return <section className={`topic-footer video-hub-collection${group?" compact-park-video-collection":""}`} id={group?groupAnchor(topic,group):undefined}>
    <div className="section-heading"><p className="eyebrow">{videos.length} {videos.length===1?"video":"videos"}</p><h2>{title}</h2></div>
    <VideoFeature video={group?{...feature,description:undefined}:feature}/>
    {!group?<RelatedArticleStack topic={topic}/>:null}
    {more.length?<><p className="eyebrow topic-feature-label">More videos in this collection</p><ExpandableVideoList videos={more.map(video=>({...video,anchorId:`${topic}-${video.id}`}))} previewCount={group?3:4}/></>:null}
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
  const isPark=slug==="theme-parks";
  const isPerfect=slug==="perfect-family-days";
  const isPack=slug==="pack-and-prep";
  const isWater=slug==="florida-water-parks";
  const isSimple=isPerfect||isPack||isWater;
  const specs=slug==="cruises"?cruiseSpecs:slug==="toddler-travel-tips"?toddlerSpecs:slug==="beyond-florida"?beyondSpecs:null;
  const groups=isPark?await Promise.all(resortGroups.map(async group=>({...group,videos:await resortVideos(group,videos)}))):specs?await topicCollections(specs,videos,[...shows.flatMap(s=>s.videos),...latest].map(fromVideo)):null;
  const other=isPark&&groups?unique([...videos.filter(video=>!groups.some(group=>group.videos.some(v=>v.id===video.id))),...parkGuides.filter(park=>["fun-spot","icon-park","kennedy-space-center","wild-florida","ripleys"].includes(park.slug)&&park.featured).map(park=>park.featured!)]):[];
  return <>
    <header className="archive-header"><div className="section-wrap archive-header-inner">
      <Breadcrumbs trail={[{label:"Videos",href:"/videos"},{label:title}]}/>
      <p className="eyebrow">Watch &amp; explore</p>
      <h1 className="sticker sticker-md">{title}</h1><p className="archive-description">{blurb}</p>
      {groups?<nav className="show-jump" aria-label="Explore video collections">{groups.filter(group=>group.videos.length).map(group=><a key={group.slug} href={`#${groupAnchor(slug,group.slug)}`}>{group.name}</a>)}{other.length?<a href="#video-park-other-than-theme-parks">Other Than Theme Parks</a>:null}</nav>:null}
      {show?.playlistId?<a className="text-link" href={`https://www.youtube.com/playlist?list=${show.playlistId}`} target="_blank" rel="noopener noreferrer">Full playlist on YouTube →</a>:null}
    </div></header>
    <div className="section-wrap video-hub-groups">
      {isSimple?<section className="topic-footer video-hub-collection"><div className="section-heading"><p className="eyebrow">Watch the entire series</p><h2>{isPerfect?"Perfect Family Day videos":isWater?"Florida Water Parks videos":"Pack & Prep videos"}</h2></div><ExpandableVideoList videos={videos.map(video=>({...video,anchorId:`${slug}-${video.id}`}))}/></section>:groups?<>{groups.map(group=>group.videos.length?<VideoCollection key={group.slug} group={group.slug} title={group.name} videos={group.videos} topic={slug}/>:null)}{other.length?<VideoCollection group="other-than-theme-parks" title="Other Than Theme Parks" videos={other} topic={slug}/>:null}</>:<VideoCollection title="Watch this collection" videos={videos} topic={slug}/>}
      {!videos.length&&!groups?<p className="empty-state">More videos in this collection are on the way.</p>:null}
    </div>
    {isPark||isSimple?<section className="section-wrap park-pricing-invite"><div className="topic-footer">
      <Link className="park-pricing-hero" href="/best-deals-attraction-tickets" aria-label="Compare Florida theme park ticket prices"><Image src="/images/hero-plate.webp" alt="The castle at Walt Disney World" fill sizes="(max-width: 800px) 90vw, 760px"/></Link>
      <p className="eyebrow">Ready to plan your park day?</p>
      <h2>Compare Florida theme park ticket prices</h2>
      <p>Explore our pricing guides, ticket options and practical advice for choosing the right parks for your family.</p>
      <Link className="button park-pricing-button" href="/best-deals-attraction-tickets">Compare park tickets <span aria-hidden="true">→</span></Link>
    </div></section>:null}
    <section className="shows show-swipe-section video-show-swipe-section"><div className="section-wrap">
      <div className="section-heading"><p className="eyebrow">Keep exploring</p><h2>More shows</h2><p>Swipe to discover another series.</p></div>
      <ShowCards shows={otherShows} shorts={isShorts?[]:latest.filter(video=>video.isShort)} homepage carousel/>
      <div className="center-row"><Link className="button" href="/videos">Return to the video library →</Link></div>
    </div></section>
    {isPark&&groups?<section className="shows show-swipe-section park-article-swipe-section"><div className="section-wrap">
      <div className="section-heading"><p className="eyebrow">Prefer to read?</p><h2>Explore our theme park articles</h2><p>Swipe to choose a park and find our family-tested travel guides.</p></div>
      <div className="show-grid show-swipe-grid" aria-label="Browse park article collections" tabIndex={0}>
        {groups.map(group=><RelatedArticleStack key={group.slug} topic={slug} parkGroup={group.slug} carouselTitle={group.name}/>)}
        <RelatedArticleStack topic={slug} parkGroup="other-than-theme-parks" carouselTitle="Other Than Theme Parks"/>
      </div>
    </div></section>:null}
    {specs||isSimple?<section className="shows show-swipe-section park-article-swipe-section"><div className="section-wrap">
      <div className="section-heading"><p className="eyebrow">Prefer to read?</p><h2>{slug==="cruises"?"Explore our cruise articles":isPerfect?"Find your next perfect family day":isPack?"Explore our packing and travel tips":isWater?"Explore our water park and Florida articles":slug==="beyond-florida"?"Explore our articles beyond Florida":"Explore our toddler travel articles"}</h2><p>Swipe to find firsthand family travel guides and helpful tips.</p></div>
      <div className="show-grid show-swipe-grid" aria-label="Browse related article collections" tabIndex={0}>
        {slug==="cruises"?<>
          <PlaylistReadingCard title="Carnival Sunrise with Kids" tagSlugs={["playlist-carnival-sunrise-cruise-with-kids"]} href="/tag/playlist-carnival-sunrise-cruise-with-kids"/>
          <PlaylistReadingCard title="Celebrity Silhouette" tagSlugs={["playlist-celebrity-silhouette"]} href="/tag/playlist-celebrity-silhouette"/>
          <PlaylistReadingCard title="Margaritaville at Sea & Bahamas" tagSlugs={["playlist-bahamas-vacation"]} href="/tag/playlist-bahamas-vacation"/>
          <PlaylistReadingCard title="Cruise guides & tips" categorySlug="cruises" href="/category/cruises"/>
          <PlaylistReadingCard title="Packing guides" categorySlug="packing-lists" href="/category/packing-lists"/>
        </>:slug==="beyond-florida"?<>
          <PlaylistReadingCard title="Bahamas Adventures" tagSlugs={["playlist-bahamas-vacation"]} href="/tag/playlist-bahamas-vacation"/>
          <RelatedArticleStack topic="beyond-florida" carouselTitle="Beyond Florida Travel Guides"/>
          <PlaylistReadingCard title="Cruise and Caribbean Guides" categorySlug="cruises" href="/category/cruises"/>
        </>:isWater?<>
          <PlaylistReadingCard title="Florida Water Park Articles" tagSlugs={["playlist-florida-water-parks"]} href="/tag/playlist-florida-water-parks"/>
          <PlaylistReadingCard title="Florida Destination Guides" categorySlug="floridaguides" href="/florida"/>
          <PlaylistReadingCard title="Theme Park Guides" categorySlug="themeparkguides" href="/category/themeparkguides"/>
          <PlaylistReadingCard title="Baby & Toddler Travel Tips" categorySlug="toddlertravel" href="/category/toddlertravel"/>
        </>:isPack?<>
          <PlaylistReadingCard title="Packing Guides" categorySlug="packing-lists" href="/category/packing-lists"/>
          <PlaylistReadingCard title="Baby & Toddler Travel Tips" categorySlug="toddlertravel" href="/category/toddlertravel"/>
          <PlaylistReadingCard title="Cruising with Kids" categorySlug="cruises" href="/category/cruises"/>
          <PlaylistReadingCard title="Theme Park Guides" categorySlug="themeparkguides" href="/category/themeparkguides"/>
          <PlaylistReadingCard title="Florida Destination Guides" categorySlug="floridaguides" href="/florida"/>
        </>:isPerfect?<>
          <PlaylistReadingCard title="Theme Park Guides" categorySlug="themeparkguides" href="/category/themeparkguides"/>
          <PlaylistReadingCard title="Florida Destination Guides" categorySlug="floridaguides" href="/florida"/>
          <PlaylistReadingCard title="Baby & Toddler Travel Tips" categorySlug="toddlertravel" href="/category/toddlertravel"/>
          <PlaylistReadingCard title="Cruising with Kids" categorySlug="cruises" href="/category/cruises"/>
          <PlaylistReadingCard title="Lifestyle & Family Adventures" categorySlug="family-adventures" href="/category/family-adventures"/>
        </>:<>
          <PlaylistReadingCard title="Disney World with Toddlers" tagSlugs={["playlist-disney-world-with-a-toddler"]} href="/tag/playlist-disney-world-with-a-toddler"/>
          <PlaylistReadingCard title="Central Florida with Toddlers" tagSlugs={["playlist-central-florida-with-a-toddler"]} href="/tag/playlist-central-florida-with-a-toddler"/>
          <PlaylistReadingCard title="Baby & Toddler Travel Tips" categorySlug="toddlertravel" href="/category/toddlertravel"/>
          <PlaylistReadingCard title="Cruising with Kids" categorySlug="cruises" href="/category/cruises"/>
          <PlaylistReadingCard title="Packing Guides" categorySlug="packing-lists" href="/category/packing-lists"/>
        </>}
      </div>
    </div></section>:null}
  </>;
}
