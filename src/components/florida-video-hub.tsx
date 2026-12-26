import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FloridaMap } from "@/components/florida-map";
import { VideoCard } from "@/components/video-card";
import { floridaRegions, getFloridaRegionArticles } from "@/lib/florida-video-regions";
import { places } from "@/lib/places";
import { getPostsByCategory } from "@/lib/content";
import { thumbnail, formatViews, type Show } from "@/lib/youtube";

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
  const feature=show.videos[0];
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
    {feature?<section className="section-wrap"><div className="section-heading"><p className="eyebrow">Start exploring</p><h2>Featured Florida adventure</h2></div>
      <div className="videos-lead"><VideoCard id={feature.id} title={feature.title} meta={formatViews(feature.views)} variant="feature" eager/>{feature.description?<p>{feature.description}</p>:null}</div>
    </section>:null}
    <section className="shows"><div className="section-wrap"><div className="section-heading"><p className="eyebrow">Pick a part of the Sunshine State</p><h2>Watch Florida by region</h2><p>Each region opens its own collection of city and destination videos.</p></div><RegionCards /></div></section>
    {videoPlaces.length?<section className="map-section" id="video-map"><div className="section-wrap"><div className="section-heading on-dark"><p className="eyebrow">Florida, pin by pin</p><h2 className="sticker sticker-md">Explore Florida videos by map</h2><p>Tap any pin to see our family’s videos for that city, or filter by region.</p></div><FloridaMap places={videoPlaces} kind="video" initial={videoPlaces.some(place=>place.name==="Cocoa Beach")?"Cocoa Beach":videoPlaces[0].name}/></div></section>:null}
    <section className="section-wrap"><FloridaRegionArticleStack/><div className="center-row"><Link className="button" href="/videos">Return to all shows →</Link></div></section>
  </>;
}
