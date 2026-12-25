import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EmailButton } from "@/components/email-button";
import { VideoCard } from "@/components/video-card";
import { campaignVideoViews, campaignViewsAsOf, dvcCampaigns, caseStudies, getCaseStudy } from "@/lib/case-studies";

type Props = {params: Promise<{slug:string}>};
export function generateStaticParams(){return caseStudies.map(({slug})=>({slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params; const entry=getCaseStudy(slug);
  if(!entry)return {};
  return { title: entry.partner.name + " | Partnership Case Study", description: entry.summary, alternates:{canonical:"/work-with-us/case-studies/"+slug} };
}
export default async function CasePage({params}:Props){
  const {slug}=await params; const entry=getCaseStudy(slug); if(!entry)notFound();
  const {partner}=entry;
  return <>
    <header className="brand-hero"><div className="section-wrap brand-hero-inner">
      <div><Breadcrumbs trail={[{label:"Work With Us",href:"/work-with-us"},{label:partner.name}]} />
        <p className="hero-eyebrow">{entry.type} · {partner.place}</p>
        <h1 className="sticker sticker-md">{partner.name}</h1><p className="brand-lead">{entry.summary}</p>
        <div className="hero-buttons"><EmailButton user="anthony" domain="aikenadventures.com" subject="Partnership with AikenAdventures">Plan your campaign</EmailButton></div>
      </div><div className="brand-photo"><img src={entry.campaignPhoto?.src ?? `https://i.ytimg.com/vi/${partner.videos[0].id}/hqdefault.jpg`} width={entry.campaignPhoto?.width ?? (entry.campaignPhoto ? 1400 : 480)} height={entry.campaignPhoto?.height ?? (entry.campaignPhoto ? 1050 : 360)} alt={entry.campaignPhoto?.alt ?? `Video thumbnail for ${partner.name}`} style={{width:"100%",height:"auto",borderRadius:16}} /></div>
    </div></header>
    <section className="stats brand-stats"><dl className="section-wrap stats-inner"><div><dt>{entry.scope}</dt><dd>{entry.headline}</dd></div></dl><p className="stats-source">{entry.note}</p></section>
    <section className="section-wrap brand-split"><div><p className="eyebrow">Campaign details</p><h2>What we accomplished</h2><ul>{entry.results.map(result=><li key={result}>{result}</li>)}</ul></div>
      <div className="service-list"><h3>Content delivered</h3><ul>{entry.deliverables.map(item=><li key={item}>{item}</li>)}</ul></div></section>
    {entry.campaignGallery.length ? <section className="section-wrap"><div className="section-heading"><p className="eyebrow">Original campaign imagery</p><h2>Behind the adventure</h2></div><div className="card-grid">{entry.campaignGallery.map(photo=><figure key={photo.src} style={{margin:0}}><img src={photo.src} alt={photo.alt} width={photo.width ?? 1200} height={photo.height ?? 900} loading="lazy" style={{width:"100%",height:"auto",borderRadius:16}}/><figcaption>{photo.caption}</figcaption></figure>)}</div></section>:null}
    {partner.quote ? <section className="brand-quotes"><div className="section-wrap"><div className="section-heading on-dark"><h2>Partner feedback</h2></div><div className="quote-grid"><figure><blockquote>{partner.quote}</blockquote><figcaption>{partner.quoteBy}</figcaption></figure></div></div></section>:null}
    {slug==="dvc-reservations" ? <section className="section-wrap" aria-label="Complete DVCReservations portfolio">
      <div className="section-heading"><p className="eyebrow">2021–2024 · Complete campaign portfolio</p><h2>29 video deliverables across a multi-year partnership</h2><p>Browse the original campaigns and resort collaborations. Each historical view count comes from the February 15, 2024 report; more recent verified counts appear separately where available.</p>{entry.featuredViewCount ? <p><strong>{entry.featuredViews.toLocaleString("en-US")} lifetime views</strong> on {entry.featuredViewCount} selected AikenAdventures videos as of {campaignViewsAsOf} (not the full portfolio total).</p>:null}</div>
      {dvcCampaigns.map(group=><section key={group.name} style={{margin:"32px 0 48px"}}><h3>{group.name}</h3><p><strong>{group.reportedViews.toLocaleString("en-US")} reported views</strong> · {group.videos.length} video deliverables</p><div className="video-grid">{group.videos.map(video=><div key={video.id}><VideoCard id={video.id} title={video.title} meta={[video.channel,video.historicalViews===null?"Scheduled after the February 2024 report":`${video.historicalViews.toLocaleString("en-US")} views in February 2024`,campaignVideoViews[video.id]!==undefined?`${campaignVideoViews[video.id].toLocaleString("en-US")} lifetime views as of ${campaignViewsAsOf}`:undefined].filter(Boolean).join(" · ")}/><a className="text-link" href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></div>)}</div></section>)}
    </section> : 
    <section className="section-wrap"><div className="section-heading"><p className="eyebrow">Campaign portfolio</p><h2>Watch the work</h2>{entry.featuredViewCount ? <p><strong>{entry.featuredViews.toLocaleString("en-US")} lifetime views</strong> across {entry.featuredViewCount} featured AikenAdventures {entry.featuredViewCount===1?"video":"videos"} as of {campaignViewsAsOf}. These are selected videos, not the full campaign total or sales.</p>:null}</div><div className="video-grid">{partner.videos.map(video=>video.id==="N4dwP6cytnI"?<article key={video.id} className="vcard"><a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer"><img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" style={{width:"100%"}}/><h3>{video.title}</h3>Watch on the partner's YouTube channel</a></article>:<VideoCard key={video.id} id={video.id} title={video.title} meta={campaignVideoViews[video.id] !== undefined ? `${campaignVideoViews[video.id].toLocaleString("en-US")} lifetime views` : undefined}/>)}</div></section>}
    {slug==="united-parks-seaworld" ? <section className="section-wrap"><div className="section-heading"><p className="eyebrow">Short-form campaign</p><h2>One story, three platforms</h2><p>Our March 2026 vertical campaign introduced families to the Seven Seas Food Festival and annual pass benefits on Instagram, YouTube Shorts and TikTok. The long-form festival feature above was additional editorial coverage from the same hosted visit.</p></div><div className="hero-buttons"><a className="button" href="https://www.instagram.com/aikenadventures/" target="_blank" rel="noopener noreferrer">Instagram profile</a><a className="button" href="https://www.youtube.com/@AikenAdventures/shorts" target="_blank" rel="noopener noreferrer">YouTube Shorts</a><a className="button" href="https://www.tiktok.com/@aikenadventures" target="_blank" rel="noopener noreferrer">TikTok profile</a></div></section>:null}
    <section className="section-wrap"><div className="brand-cta"><h2 className="sticker sticker-md">Let's create something together</h2><p>Tell us about your destination, attraction, product or service.</p><div className="hero-buttons"><EmailButton user="anthony" domain="aikenadventures.com" subject="Partnership with AikenAdventures">Email Anthony</EmailButton><Link href="/work-with-us#partnerships" className="button large light">More case studies</Link></div></div></section>
  </>;
}
