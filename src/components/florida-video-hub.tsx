import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FloridaMap } from "@/components/florida-map";
import { VideoCard } from "@/components/video-card";
import { ExpandableVideoList } from "@/components/expandable-video-list";
import { getLiveFloridaRegions, getFloridaRegionArticles, type RegionVideo } from "@/lib/florida-video-regions";
import { places, type Place } from "@/lib/places";
import { project } from "@/lib/florida-shape";
import { getPostsByCategory } from "@/lib/content";
import { thumbnail, type Show } from "@/lib/youtube";

export function FloridaRegionArticleStack({region}:{region?:string}) {
  const articles=region?getFloridaRegionArticles(region):getPostsByCategory("floridaguides");
  const posts=[...new Map(articles.filter(post=>post.image).map(post=>[post.image,post])).values()].slice(0,3);
  if(!posts.length)return null;
  return <div className="video-article-bundle">
    <p className="eyebrow">Prefer to read?</p>
    <Link href={region?`/florida/${region}`:"/florida"} className="show-card">
      <span className="show-stack" aria-hidden="true">{posts.map(post=><img key={post.slug} src={post.image} alt="" loading="lazy" decoding="async"/>)}</span>
      <small className="blog-show-kind">Read articles</small>
      <h3>{region?"Explore the region’s destination guides":"Florida Destination Guides"}</h3>
      <p>Family-tested places to visit, planning advice and practical tips.</p>
    </Link>
  </div>;
}

export async function FloridaVideoHub({show}:{show:Show}) {
  const floridaRegions=await getLiveFloridaRegions();
  const bestFloridaPlaylist="PLEQb1SPMFOqyFzjnBg3IISe0JVQw6az5e";
  const videoPlaces:Place[]=floridaRegions.flatMap(region=>region.cities.flatMap(city=>{
    const place=places.find(entry=>entry.name===city.name);
    const point=place || (city.lat!==undefined&&city.lng!==undefined?project(city.lat,city.lng):null);
    if(!point || !city.videos.length)return [];
    return [{name:city.name,region:region.key,x:point.x,y:point.y,playlistIds:city.playlistIds,guides:city.videos.map(video=>({slug:video.id,videoId:video.id,title:video.title,image:thumbnail(video.id)}))}];
  }));
  const byCity=floridaRegions.flatMap(region=>region.cities.map(city=>({label:city.name,videos:city.videos,playlistIds:city.playlistIds})))
    .filter(group=>group.videos.length).sort((a,b)=>a.label.localeCompare(b.label));
  const byRegion=floridaRegions.map(region=>({label:region.label,videos:region.videos,playlistIds:region.playlistIds}))
    .filter(group=>group.videos.length).sort((a,b)=>a.label.localeCompare(b.label));
  return <>
    <header className="archive-header"><div className="section-wrap archive-header-inner">
      <Breadcrumbs trail={[{label:"Videos",href:"/videos"},{label:"Explore Florida by Region"}]}/>
      <p className="eyebrow">Watch our Florida adventures</p>
      <h1 className="sticker sticker-md">Explore Florida by Region</h1>
      <p className="archive-description">Discover family adventures, city tours, beaches and hidden gems. Tap a place on our video map or filter by region to watch our adventures right here.</p>
      <nav className="show-jump" aria-label="Explore Florida videos"><a href="#essential-florida-videos">Watch before exploring</a><a href="#video-map">Video map</a><a href="#florida-videos-city">Videos by city</a><a href="#florida-videos-region">Videos by region</a></nav>
    </div></header>
    <section className="section-wrap start-here" id="essential-florida-videos">
      <div className="section-heading">
        <p className="eyebrow">First Florida trip?</p>
        <h2>Watch before exploring Florida</h2>
      </div>
      <div className="start-grid">
        <div className="start-lead essential-florida-feature">
          <VideoCard id="tSkwCwYsp5Y" title="Top 7 Best things to do in the ENTIRE state of Florida" variant="feature" eager />
          <span className="start-number">1</span>
          <p>Start with our statewide roundup of favorite experiences from years of exploring Florida together.</p>
        </div>
        <div>
          <ol className="start-list" start={2}>
            {[
              {id:"RqcLnutBbXQ",title:"Best Florida Beaches for Families",description:"Find inspiration for your next family beach day in Florida."},
              {id:"FGpQjKaYBxw",title:"Florida’s 9 BEST Botanical Gardens",description:"Explore our favorite gardens across the Sunshine State."},
              {id:"DOxN1m3N6MU",title:"Florida’s 11 Most Unbelievable Restaurants",description:"Discover memorable dining experiences from across Florida."},
            ].map((video,index)=><li key={video.id}>
              <a href={`https://www.youtube.com/watch?v=${video.id}&list=${bestFloridaPlaylist}`} target="_blank" rel="noopener noreferrer">
                <span className="start-number">{index+2}</span>
                <span><strong>{video.title}</strong><span>{video.description}</span></span>
              </a>
            </li>)}
          </ol>
          <div className="center-row essential-playlist-link"><a className="button" href={`https://www.youtube.com/playlist?list=${bestFloridaPlaylist}`} target="_blank" rel="noopener noreferrer">Watch the Best of Florida playlist →</a></div>
        </div>
      </div>
    </section>
    {videoPlaces.length?<section className="map-section" id="video-map"><div className="section-wrap"><div className="section-heading on-dark"><p className="eyebrow">Florida, pin by pin</p><h2 className="sticker sticker-md">Explore Florida videos by map</h2><p>Tap any pin or choose a city below to see and play our videos without leaving this page.</p></div><FloridaMap places={videoPlaces} kind="video" initial={videoPlaces.some(place=>place.name==="Cocoa Beach")?"Cocoa Beach":videoPlaces[0].name}/></div></section>:null}
    <VideoOutline id="florida-videos-city" eyebrow="Find your next family adventure" title="Florida videos by city" description="Choose a city or destination to reveal its videos. Listed A–Z." groups={byCity}/>
    <VideoOutline id="florida-videos-region" eyebrow="Explore a little farther" title="Florida videos by region" description="Open a region to browse all of our videos from that corner of Florida." groups={byRegion}/>
    <section className="section-wrap"><FloridaRegionArticleStack/>{floridaRegions.some(region=>region.key==="keys"&&!region.videos.length)?<p className="center-row"><Link className="text-link" href="/florida/keys">Explore Florida Keys articles →</Link></p>:null}<div className="center-row"><a className="text-link" href={`https://www.youtube.com/playlist?list=${show.playlistId}`} target="_blank" rel="noopener noreferrer">Watch the original Florida City Tours playlist</a></div></section>
    <section className="section-wrap"><div className="center-row"><Link className="button" href="/videos">Return to all shows →</Link></div></section>
  </>;
}

function VideoOutline({id,eyebrow,title,description,groups}:{id:string;eyebrow:string;title:string;description:string;groups:{label:string;videos:RegionVideo[];playlistIds?:string[]}[]}) {
  return <section className="section-wrap florida-guide-outline" id={id}>
    <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2><p>{description}</p></div>
    <div className="florida-guide-outline-groups">
      {groups.map(group=><details key={group.label}>
        <summary><span>{group.label}</span><small>{group.videos.length} {group.videos.length===1?"video":"videos"}</small><span className="florida-outline-chevron" aria-hidden="true"/></summary>
        <div className="florida-outline-contents florida-video-outline-contents"><ExpandableVideoList videos={group.videos}/>{group.playlistIds?.map((pid,index)=><p key={pid}><a className="text-link" href={`https://www.youtube.com/playlist?list=${pid}`} target="_blank" rel="noopener noreferrer">Watch original playlist{group.playlistIds!.length>1?` ${index+1}`:""} on YouTube →</a></p>)}</div>
      </details>)}
    </div>
  </section>;
}
