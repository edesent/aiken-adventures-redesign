import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FloridaMap } from "@/components/florida-map";
import { VideoCard } from "@/components/video-card";
import { floridaRegions, getFloridaRegionArticles } from "@/lib/florida-video-regions";
import { places } from "@/lib/places";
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

function RegionCards(){
  return <div className="show-grid">
    {floridaRegions.filter(region=>region.videos.length).map(region=>{
      const firstPerCity=region.cities.map(city=>city.videos[0]).filter(Boolean);
      const videos=[...new Map([...firstPerCity,...region.videos].map(v=>[v.id,v])).values()].slice(0,3);
      return <Link key={region.key} href={`/videos/florida-city-tours/${region.key}`} className="show-card">
        <span className="show-stack" aria-hidden="true">{videos.map(video=><img key={video.id} src={thumbnail(video.id)} alt="" loading="lazy" decoding="async"/>)}</span>
        <small className="show-content-kind">▶ {region.videos.length} {region.videos.length===1?"video":"videos"}</small>
        <h3>{region.label}</h3>
        <p>{region.cities.slice(0,4).map(city=>city.name).join(" · ")}{region.cities.length>4?" and more":""}</p>
      </Link>;
    })}
  </div>;
}

export function FloridaVideoHub({show}:{show:Show}) {
  const bestFloridaPlaylist="PLEQb1SPMFOqyFzjnBg3IISe0JVQw6az5e";
  const videoPlaces=places.flatMap(place=>{
    const region=floridaRegions.find(entry=>entry.key===place.region);
    const city=region?.cities.find(entry=>entry.name===place.name);
    return city?.videos.length?[{...place,guides:city.videos.map(video=>({slug:`videos/florida-city-tours/${place.region}#video-${video.id}`,title:video.title,image:thumbnail(video.id)}))}]:[];
  });
  return <>
    <header className="archive-header"><div className="section-wrap archive-header-inner">
      <Breadcrumbs trail={[{label:"Videos",href:"/videos"},{label:"Explore Florida by Region"}]}/>
      <p className="eyebrow">Watch our Florida adventures</p>
      <h1 className="sticker sticker-md">Explore Florida by Region</h1>
      <p className="archive-description">Discover family adventures, city tours, beaches and hidden gems. Choose a region or tap a place on our video map.</p>
    </div></header>
    <section className="section-wrap">
      <div className="section-heading"><p className="eyebrow">First Florida adventure?</p><h2>Watch before exploring Florida</h2><p>Start with our favorite experiences across the Sunshine State.</p></div>
      <div className="blog-topic-grid">
        <div><VideoCard id="tSkwCwYsp5Y" title="Top 7 Best things to do in the ENTIRE state of Florida" variant="feature" eager/></div>
        <a className="show-card" href={`https://www.youtube.com/playlist?list=${bestFloridaPlaylist}`} target="_blank" rel="noopener noreferrer">
          <span className="show-stack" aria-hidden="true">{["RqcLnutBbXQ","FGpQjKaYBxw","DOxN1m3N6MU"].map(id=><img key={id} src={thumbnail(id)} alt="" loading="lazy" decoding="async"/>)}</span>
          <small className="show-content-kind">▶ 4-video playlist</small><h3>Best of Florida</h3><p>Our statewide favorites: beaches, botanical gardens, restaurants and things to do.</p>
        </a>
      </div>
    </section>
    <section className="shows"><div className="section-wrap"><div className="section-heading"><p className="eyebrow">Pick a part of the Sunshine State</p><h2>Watch Florida by region</h2><p>Each region opens its own collection of city and destination videos.</p></div><RegionCards />{floridaRegions.some(region=>region.key==="keys"&&!region.videos.length)?<p className="center-row"><Link className="text-link" href="/florida/keys">Explore Florida Keys articles →</Link></p>:null}</div></section>
    {videoPlaces.length?<section className="map-section" id="video-map"><div className="section-wrap"><div className="section-heading on-dark"><p className="eyebrow">Florida, pin by pin</p><h2 className="sticker sticker-md">Explore Florida videos by map</h2><p>Tap any pin to see our family’s videos for that city, or filter by region.</p></div><FloridaMap places={videoPlaces} kind="video" initial={videoPlaces.some(place=>place.name==="Cocoa Beach")?"Cocoa Beach":videoPlaces[0].name}/></div></section>:null}
    <section className="section-wrap"><FloridaRegionArticleStack/><div className="center-row"><a className="text-link" href={`https://www.youtube.com/playlist?list=${show.playlistId}`} target="_blank" rel="noopener noreferrer">Watch the original Florida City Tours playlist</a></div><div className="center-row"><Link className="button" href="/videos">Return to all shows →</Link></div></section>
  </>;
}
