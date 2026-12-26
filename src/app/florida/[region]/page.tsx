import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Archive } from "@/components/archive";
import { floridaRegions, getFloridaRegion, getFloridaRegionArticles } from "@/lib/florida-video-regions";
import { thumbnail } from "@/lib/youtube";
import { TopicFooter } from "@/components/blog-article-list";

type Props={params:Promise<{region:string}>};
export function generateStaticParams(){return floridaRegions.map(region=>({region:region.key}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {region:key}=await params;const region=getFloridaRegion(key);
  return region?{title:`${region.label} Florida Destination Guides`,description:`Family-tested travel guides for Florida’s ${region.label} region.`,alternates:{canonical:`/florida/${key}`}}:{};
}
export default async function FloridaRegionGuides({params}:Props) {
  const {region:key}=await params;const region=getFloridaRegion(key);if(!region)notFound();
  const articles=getFloridaRegionArticles(key);
  return <>
    <Archive eyebrow="Florida destination guides" title={region.label} description="Explore destinations, attractions and practical family travel advice in this corner of Florida." trail={[{label:"Travel blog",href:"/blog"},{label:"Florida Destination Guides",href:"/florida"},{label:region.label}]} posts={articles} layout="hub" videoCollection={region.videos.length?<div className="hub-video-collections">
      <p className="eyebrow">Watch the region’s adventures</p><Link className="show-card" href={`/videos/florida-city-tours/${key}`}>
        <span className="show-stack" aria-hidden="true">{region.videos.slice(0,3).map(video=><img key={video.id} src={thumbnail(video.id)} alt="" loading="lazy" decoding="async"/>)}</span>
        <small className="show-content-kind">▶ Video collection</small><h3>{region.label} videos</h3><p>Watch our family’s original videos from this region.</p>
      </Link>
    </div>:null}/>
    <section className="section-wrap"><Link className="button" href="/florida#map">Return to the Florida travel map →</Link></section>
    <TopicFooter currentSlug="florida"/>
  </>;
}
