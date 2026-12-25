import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EmailButton } from "@/components/email-button";
import { PortfolioSlider } from "@/components/portfolio-slider";
import { CampaignCover, hasCampaignCollage } from "@/components/campaign-cover";
import { VideoCard } from "@/components/video-card";
import { CinematographyReel, signatureCinematographyReel } from "@/components/cinematography-reel";
import { CampaignPortfolio } from "@/components/campaign-portfolio";
import { brandServices, photographyPortfolio, talentPortfolio, serviceHref } from "@/lib/brand-services";
import { caseStudies } from "@/lib/case-studies";
import { posts } from "@/lib/content";

type Props = {params: Promise<{slug:string}>};
export function generateStaticParams(){return brandServices.map(({slug})=>({slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params; const service=brandServices.find(s=>s.slug===slug);
  if(!service)return {};
  return {title:service.title+" | Work With Us",description:service.intro,alternates:{canonical:serviceHref(slug)}};
}
const blogExamples=["best-things-to-do-in-daytona-beach-florida","peppa-pig-theme-park-with-a-preschooler","best-things-to-do-in-fort-myers-florida"];
export default async function ServicePage({params}:Props){
  const {slug}=await params; const service=brandServices.find(s=>s.slug===slug);
  if(!service)notFound();
  const cases=caseStudies.filter(entry=>service.examples.includes(entry.slug)).sort((a,b)=>service.examples.indexOf(a.slug)-service.examples.indexOf(b.slug));
  const gallery=service.gallery==="talent"?talentPortfolio:service.gallery==="photography"?photographyPortfolio:undefined;
  return <>
    <header className="brand-hero"><div className={`section-wrap brand-hero-inner${slug==="video-production"?" case-hero-inner":""}`}>
      <div><Breadcrumbs trail={[{label:"Work With Us",href:"/work-with-us"},{label:service.title}]} />
      <p className="hero-eyebrow">Creative services · {service.title}</p><h1 className="sticker sticker-md">{service.headline}</h1><p className="brand-lead">{service.intro}</p>
      <div className="hero-buttons"><EmailButton user="anthony" domain="aikenadventures.com" subject={service.title+" inquiry"}>Discuss your project</EmailButton><a href="#examples" className="button large light">See examples</a></div></div>
      <div className={`brand-photo${slug==="video-production"?" case-cover-photo":""}`}>{slug==="video-production"?<><p className="hero-eyebrow">Destination Cinematography—Our Showreel</p><CinematographyReel reel={signatureCinematographyReel} caption={false}/><p style={{fontSize:".9rem",marginTop:10}}>Original footage from our adventures: Florida’s gardens, architecture, beaches, theme parks and wildlife.</p></>:<><img src={gallery?.[0].src??"/images/media-kit-family-walk.jpg"} alt={gallery?.[0].alt??"The Aiken family exploring together"} width={gallery?.[0].width??1500} height={gallery?.[0].height??1000} style={{width:"100%",height:"auto",maxHeight:460,objectFit:"contain",borderRadius:16}}/>{service.gallery==="talent"?<p style={{fontSize:".9rem",textAlign:"center"}}>Photography by Paul Shinn · Family talent: AikenAdventures</p>:null}</>}</div>
    </div></header>
    {slug==="video-production"||slug==="photography"?<CampaignPortfolio mode={slug==="video-production"?"video":"photography"}/>:null}
    <section className="section-wrap brand-split"><div><p className="eyebrow">How we can help</p><h2>Built around your goals</h2><p>{service.bestFor}</p><p>We agree on the creative brief, deliverables, timeline and usage before starting, so you know what to expect.</p></div><div className="service-list"><h3>What we can make for you</h3><ul>{service.deliverables.map(item=><li key={item}>{item}</li>)}</ul></div></section>
    {gallery?<section className="section-wrap" id={slug==="photography"?"photography-highlights":"examples"}><div className="section-heading"><p className="eyebrow">Selected portfolio</p><h2>{service.gallery==="talent"?"Our family in front of the camera":"Behind our lens"}</h2><p>{service.gallery==="talent"?"The credited Paul Shinn portraits demonstrate our family’s on-camera presence, not photography by us. Other images come from our original talent portfolio.":"Original images from our photography portfolio. Swipe or use the arrows to explore."}</p></div><div style={{maxWidth:920,margin:"0 auto"}}><PortfolioSlider photos={gallery} label={service.title+" examples"}/></div></section>:null}
    {slug==="ugc-content-creation"||slug==="video-production"?<section className="section-wrap" id={gallery||slug==="video-production"?undefined:"examples"}><div className="section-heading"><p className="eyebrow">Partner-channel production</p><h2>Examples of video made for a partner’s channel</h2><p>These resort tours were published on the DVCReservations channel as part of our documented resort collaborations.</p></div><div className="video-grid"><VideoCard id="Blbf-yy4QC0" title="Disney’s Riviera Resort Tour"/><VideoCard id="N4dwP6cytnI" title="Disney’s Animal Kingdom Lodge room tour"/></div></section>:null}
    {slug==="blog-features"?<section className="section-wrap" id="examples"><div className="section-heading"><p className="eyebrow">Writing samples</p><h2>Practical guides families can read</h2><p>These examples illustrate our editorial style and first-hand travel advice; the linked campaign case studies document specific partner work.</p></div><div className="card-grid">{blogExamples.map(s=>posts.find(p=>p.slug===s)).map(post=>post?<article key={post.slug} className="vcard"><Link href={"/"+post.slug}><img src={post.image} alt="" loading="lazy" width={600} height={338} style={{width:"100%",aspectRatio:"16/9",objectFit:"cover"}}/></Link><div className="vcard-body"><p className="eyebrow">Read article</p><h3>{post.title}</h3><Link className="text-link" href={"/"+post.slug}>Explore the guide</Link></div></article>:null)}</div></section>:null}
    {slug!=="video-production"&&slug!=="photography"?<section className="section-wrap" id={["sponsored-content"].includes(slug)?"examples":undefined}><div className="section-heading"><p className="eyebrow">Selected client work</p><h2>Explore relevant partnerships</h2><p>{slug==="ugc-content-creation"?"These campaigns illustrate our experience with brand-led storytelling and product-focused creative; each case study identifies the actual deliverables.":"Explore the original campaign case studies, deliverables and verified results."}</p></div><div className="video-grid">{cases.map(entry=><article className="vcard" key={entry.slug}><Link href={"/work-with-us/case-studies/"+entry.slug} style={{display:"block"}}>{slug==="ugc-content-creation"&&hasCampaignCollage(entry.slug)?<CampaignCover slug={entry.slug}/>:entry.campaignPhoto?<img src={entry.campaignPhoto.src} alt={entry.campaignPhoto.alt} width={480} height={270} loading="lazy" style={{width:"100%",aspectRatio:"16/9",objectFit:"cover"}}/>:hasCampaignCollage(entry.slug)?<CampaignCover slug={entry.slug}/>:entry.partner.videos.length?<img src={`https://i.ytimg.com/vi/${entry.partner.videos[0].id}/hqdefault.jpg`} alt={entry.partner.name+" campaign video artwork"} width={480} height={270} loading="lazy" style={{width:"100%",aspectRatio:"16/9",objectFit:"cover"}}/>:null}</Link><div className="vcard-body"><p className="eyebrow">{entry.type}</p><h3>{entry.partner.name}</h3><p>{entry.summary}</p><Link className="text-link" href={"/work-with-us/case-studies/"+entry.slug}>Read the case study</Link></div></article>)}</div></section>:null}
    <section className="section-wrap"><div className="brand-cta"><h2 className="sticker sticker-md">Let’s make something memorable</h2><p>Tell us about your project. We would love to discuss the right approach for your brand and the families you serve.</p><div className="hero-buttons"><EmailButton user="anthony" domain="aikenadventures.com" subject={service.title+" inquiry"}>Email Anthony</EmailButton><Link href="/work-with-us#media-kit" className="button large light">View media kit</Link></div><p>anthony@aikenadventures.com</p></div></section>
    <section className="section-wrap"><div className="section-heading"><h2>Explore other creative services</h2></div><nav aria-label="Other creative services" style={{display:"flex",flexWrap:"wrap",gap:12}}>{brandServices.filter(s=>s.slug!==slug).map(s=><Link key={s.slug} href={serviceHref(s.slug)} className="button">{s.title} →</Link>)}<Link href="/work-with-us" className="button">All partnerships</Link></nav></section>
  </>;
}
