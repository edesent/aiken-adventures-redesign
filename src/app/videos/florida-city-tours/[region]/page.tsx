import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { VideoCard } from "@/components/video-card";
import { ExpandableVideoList } from "@/components/expandable-video-list";
import { FloridaRegionArticleStack } from "@/components/florida-video-hub";
import { floridaRegions, getFloridaRegion, getLiveFloridaRegions } from "@/lib/florida-video-regions";

type Props={params:Promise<{region:string}>};
export function generateStaticParams(){return floridaRegions.filter(region=>region.videos.length).map(region=>({region:region.key}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {region:key}=await params;const region=getFloridaRegion(key);
  return region?{title:`${region.label} Florida Videos`,description:`Explore ${region.label} family travel videos, city tours and related articles.`,alternates:{canonical:`/videos/florida-city-tours/${key}`}}:{};
}
export default async function RegionVideos({params}:Props) {
  const {region:key}=await params;const region=(await getLiveFloridaRegions()).find(region=>region.key===key);
  if(!region||!region.videos.length)notFound();
  const [feature]=region.videos;
  const seen=new Set<string>([feature.id]);
  return <>
    <header className="archive-header"><div className="section-wrap archive-header-inner">
      <Breadcrumbs trail={[{label:"Videos",href:"/videos"},{label:"Explore Florida by Region",href:"/videos/florida-city-tours"},{label:region.label}]}/>
      <p className="eyebrow">Florida region videos</p><h1 className="sticker sticker-md">{region.label}</h1>
      <p className="archive-description">Explore the cities and family adventures of this part of Florida.</p>
      <p className="archive-count">{region.videos.length} {region.videos.length===1?"video":"videos"}</p>
    </div></header>
    <section className="section-wrap">
      <div className="section-heading"><p className="eyebrow">Featured adventure</p><h2>Start here</h2></div>
      <div className="region-video-feature"><VideoCard id={feature.id} title={feature.title} variant="feature" eager anchorId={`video-${feature.id}`}/></div>
      <FloridaRegionArticleStack region={key}/>
      {region.cities.map(city=>{
        const more=city.videos.filter(video=>{if(seen.has(video.id))return false;seen.add(video.id);return true;});
        return more.length?<section key={city.name} className="topic-footer region-city-collection">
          <div className="section-heading"><p className="eyebrow">City video collection</p><h2>{city.name}</h2></div>
          <ExpandableVideoList videos={more.map(video=>({...video,anchorId:`video-${video.id}`}))}/>
        </section>:null;
      })}
      <div className="center-row"><Link className="button" href="/videos/florida-city-tours#video-map">Explore another Florida destination →</Link></div>
    </section>
  </>;
}
