import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EmailButton } from "@/components/email-button";
import { VideoCard } from "@/components/video-card";
import { CinematographyReel, caseCinematographyReels } from "@/components/cinematography-reel";
import { campaignVideoViews, campaignViewsAsOf, dvcCampaigns, caseStudies, getCaseStudy } from "@/lib/case-studies";
import { CampaignCover, hasCampaignCollage } from "@/components/campaign-cover";
import { caseAudienceFeedback } from "@/lib/case-audience-feedback";
import { ViewerTestimonials } from "@/components/viewer-testimonials";
import { PortfolioSlider } from "@/components/portfolio-slider";
import { SocialPostPreview } from "@/components/social-post-preview";
import { socialPostPreviews } from "@/lib/social-post-previews";
import type { ReactNode } from "react";
import { PricingDisclosure } from "@/components/pricing-disclosure";
import styles from "./case-study-cards.module.css";

function CaseGrid({children,social=false,label="examples"}:{children:ReactNode[];social?:boolean;label?:string}){
  const className=styles.grid+(social?" "+styles.socialGrid:"");
  return <><div className={className}>{children.slice(0,4)}</div>{children.length>4?<details className={styles.more}><summary><span className={styles.moreLabel}>See {children.length-4} more {label} +</span><span className={styles.less}>Show fewer {label} −</span></summary><div className={className}>{children.slice(4)}</div></details>:null}</>;
}

type Props = {params: Promise<{slug:string}>};
export function generateStaticParams(){return caseStudies.map(({slug})=>({slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params; const entry=getCaseStudy(slug);
  if(!entry)return {};
  return { title: entry.partner.name + " | Partnership Case Study", description: entry.summary, alternates:{canonical:"/work-with-us/case-studies/"+slug} };
}
export default async function CasePage({params}:Props){
  const {slug}=await params; if(slug==="dvc-resale-market")permanentRedirect("/work-with-us/case-studies/dvc-rental-store"); const entry=getCaseStudy(slug); if(!entry)notFound();
  const {partner}=entry;
  const cinematographyReel=caseCinematographyReels[slug];
  const audienceFeedback=caseAudienceFeedback[slug]??[];
  const reportCovers: Record<string,string> = {
    "busch-gardens":"/images/case-study-busch-report.jpg",
    "dvc-reservations":"/images/case-study-dvc-report.jpg",
    "daytona-beach":"/images/portfolio/report-daytona.webp",
    "floridas-historic-coast":"/images/portfolio/report-historic-coast.webp",
    "colonial-experience":"/images/portfolio/report-colonial-corrected.webp",
  };
  const reportCover=partner.caseStudyUrl?reportCovers[slug]:undefined;
  type SocialPost=(typeof entry.socialPosts)[number];
  type SocialPreview=(typeof socialPostPreviews)[string];
  const socialGroups: {key:string;videoId?:string;preview?:SocialPreview;posts:SocialPost[]}[]=[];
  for(const post of entry.socialPosts){
    const preview=socialPostPreviews[post.url];
    const proposedId=preview?.label==="Cross-posted video artwork"?preview.src.match(/\/vi\/([^/]+)\//)?.[1]:undefined;
    const videoId=proposedId&&partner.videos.some(video=>video.id===proposedId)?proposedId:undefined;
    const key=videoId?`video:${videoId}`:post.url;
    const existing=socialGroups.find(group=>group.key===key);
    if(existing)existing.posts.push(post);
    else socialGroups.push({key,videoId,preview,posts:[post]});
  }
  const linkedVideoIds=new Set(socialGroups.flatMap(group=>group.videoId?[group.videoId]:[]));
  const secondaryVideos=partner.videos.filter(video=>!linkedVideoIds.has(video.id));
  const gallery=entry.campaignGallery.filter(photo=>photo.src!==reportCover&&!photo.src.includes("i.ytimg.com"));
  if(entry.campaignPhoto?.src.startsWith("/images/")&&!gallery.some(photo=>photo.src===entry.campaignPhoto?.src))gallery.unshift({...entry.campaignPhoto,caption:"Original campaign imagery."});
  const backdrop=cinematographyReel?.poster??(slug==="edison-ford"?"/images/portfolio/edison-estate.webp":entry.campaignPhoto?.src.startsWith("/images/")&&!entry.campaignPhoto.src.includes("-video.")?entry.campaignPhoto.src:undefined);
  const heroBackground=backdrop?`linear-gradient(90deg,rgba(13,47,69,.95),rgba(13,47,69,.79) 65%,rgba(13,47,69,.65)),url("${backdrop}") center / cover`:"linear-gradient(135deg,#0d2f45,#236483)";

  return <>
    <header className="brand-hero" style={{background:heroBackground}}><div className="section-wrap brand-hero-inner case-hero-inner">
      <div><Breadcrumbs trail={[{label:"Work With Us",href:"/work-with-us"},{label:partner.name}]} />
        <p className="hero-eyebrow">{entry.type} · {partner.place}</p>
        <h1 className="sticker sticker-md">{partner.name}</h1><p className="brand-lead">{entry.summary}</p>
        <div className="hero-buttons"><EmailButton user="anthony" domain="aikenadventures.com" subject="Partnership with AikenAdventures">Plan your campaign</EmailButton></div>
      </div><div id={slug==="western-rise"?"original-reel":undefined} className={`brand-photo case-cover-photo${entry.campaignPhoto?.width&&entry.campaignPhoto?.height&&entry.campaignPhoto.height>entry.campaignPhoto.width?" case-cover-portrait":""}`}>{cinematographyReel ? <><p className="hero-eyebrow">{cinematographyReel.label}</p><CinematographyReel reel={cinematographyReel} caption={false} autoPlayOnView/><p style={{fontSize:".9rem",marginTop:10}}>Original campaign footage · {cinematographyReel.date}.</p></> : hasCampaignCollage(entry.slug) ? <CampaignCover slug={entry.slug} /> : entry.campaignPhoto || partner.videos.length ? <img src={entry.campaignPhoto?.src ?? `https://i.ytimg.com/vi/${partner.videos[0].id}/hqdefault.jpg`} width={entry.campaignPhoto?.width ?? (entry.campaignPhoto ? 1400 : 480)} height={entry.campaignPhoto?.height ?? (entry.campaignPhoto ? 1050 : 360)} alt={entry.campaignPhoto?.alt ?? `Video thumbnail for ${partner.name}`} style={{width:"100%",height:"auto",borderRadius:16}} /> : <div style={{background:"#fff5e4",color:"#173f54",borderRadius:16,padding:"36px 24px",minHeight:200,display:"grid",alignContent:"center"}}><p className="eyebrow">Original social campaign</p><h2>{partner.name}</h2><p>{entry.type}</p></div>}</div>
    </div></header>
    <section className="stats brand-stats case-stats"><dl className="section-wrap stats-inner"><div><dt>{entry.scope}</dt><dd>{entry.headline}</dd></div></dl><p className="stats-source">{entry.note}</p></section>
    <section className={`section-wrap case-section ${styles.stack}`} aria-label="Explore the campaign">
    {(partner.caseStudyUrl || entry.featuredViewCount > 0 || entry.socialPosts.length > 0) ? <PricingDisclosure id="campaign-reporting" className={styles.card} eyebrow="Campaign reporting" title="Original results and lasting impact" hint={partner.caseStudyUrl?"Campaign report and separately dated measurements · Tap to explore":"Dated campaign measurements · Tap to explore"} photo={reportCover}>
      <p>{partner.caseStudyUrl?"Explore the original campaign report and separately dated measurements showing the lasting impact of the published work.":"These dated measurements show how published campaign content continues to reach audiences."}</p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,320px),1fr))",gap:24,alignItems:"start"}}>
        {partner.caseStudyUrl?<div style={{background:"#fff",borderRadius:18,overflow:"hidden",padding:14}}>
          {reportCover?<a href={partner.caseStudyUrl} target="_blank" rel="noopener noreferrer" aria-label={"Open original "+partner.name+" campaign report"} style={{display:"block"}}><img src={reportCover} alt={"Original "+partner.name+" social campaign report cover"} width={596} height={336} loading="lazy" style={{width:"100%",height:"auto",borderRadius:12}}/></a>:null}
          <a className="button" style={{display:"block",textAlign:"center",marginTop:reportCover?12:0}} href={partner.caseStudyUrl} target="_blank" rel="noopener noreferrer">View original campaign report ↗</a>
          <p style={{margin:"10px 6px 0",fontSize:".9rem"}}>Historical report · Results at the time of the original campaign</p>
        </div>:null}
        <div style={{display:"grid",gap:12}}>
          {entry.featuredViewCount>0?<article className="vcard"><div className="vcard-body"><p className="eyebrow">YouTube · Lifetime video views</p><h3>{entry.featuredViews.toLocaleString("en-US")}</h3><p>{entry.featuredViewCount} measured {entry.featuredViewCount===1?"video":"videos"} · verified {campaignViewsAsOf}</p></div></article>:null}
          {entry.socialPosts.length>0?<article className="vcard"><div className="vcard-body"><p className="eyebrow">Social posts · Lifetime views</p><h3>{entry.socialPosts.some(post=>post.viewsApproximate)?"≈":""}{entry.socialPosts.reduce((sum,post)=>sum+(post.views??0),0).toLocaleString("en-US")}</h3><p>{entry.socialPosts.filter(post=>post.views!==undefined).length} measured {entry.socialPosts.filter(post=>post.views!==undefined).length===1?"post":"posts"} · {Array.from(new Set(entry.socialPosts.filter(post=>post.views!==undefined).map(post=>post.asOf))).join("; ")}</p></div></article>:null}
        </div>
      </div>
      <p className="stats-source">Reported views are not unique viewers or sales. Historical and updated counts may overlap; they are not added together.</p>
    </PricingDisclosure>:null}
    {gallery.length?<PricingDisclosure id="campaign-photo-gallery" className={styles.card} eyebrow="Original campaign imagery" title="Behind the adventure" hint={`${gallery.length} original ${gallery.length===1?"image":"images"} · Tap to explore`} photo={gallery[0].src}>{gallery.length>1?<p>Swipe through photographs and original campaign imagery.</p>:null}<div style={{maxWidth:880,margin:"0 auto"}}><PortfolioSlider label={partner.name+" campaign photo gallery"} photos={gallery.map(photo=>({...photo,width:photo.width??1200,height:photo.height??900}))}/></div></PricingDisclosure>:null}

    <PricingDisclosure id="campaign-details" className={styles.card} eyebrow="Campaign details" title="What we accomplished" hint="Campaign results and content delivered · Tap to explore"><div className={styles.detailsGrid}><div><h3>Campaign results</h3><ul>{entry.results.map(result=><li key={result}>{result}</li>)}</ul></div><div><h3>Content delivered</h3><ul>{entry.deliverables.map(item=><li key={item}>{item}</li>)}</ul></div></div></PricingDisclosure>
    {slug==="this-magic-moment-travel-planners"||slug==="dvc-reservations"?<PricingDisclosure className={styles.card} id="original-advertisement" eyebrow="Commercial production" title="Watch the original mid-roll advertisement" hint="Original sponsor placement · Tap to watch" photo={slug==="this-magic-moment-travel-planners"?"/images/portfolio/magic-moment-sponsor-opening.webp":"/images/portfolio/dvc-original-ad.jpg"}>
      <p>Written and edited by Anthony Aiken for {partner.name}. This original sponsor placement illustrates how we introduce a brand’s services within a useful family travel video.</p>
      <div style={{maxWidth:760}}>
        {slug==="this-magic-moment-travel-planners"?
          <><VideoCard id="zCC5cnTvR4U" title="This Magic Moment Travel Planners — original sponsor advertisement" meta="Original scriptwriting and editing · Excerpt from the 2024 sponsored video" start={55} end={114} posterSrc="/images/portfolio/magic-moment-sponsor-opening.webp"/><p style={{marginTop:12}}><a className="text-link" href="https://www.youtube.com/watch?v=zCC5cnTvR4U&t=55s" target="_blank" rel="noopener noreferrer">Watch the original placement on YouTube ↗</a></p></>:
          <><VideoCard id="HYxZsuz5OKA" title="DVCReservations.com — original sponsor advertisement" meta="Original scriptwriting and editing · Archived 2022 commercial in the 2023 Animal Kingdom video" start={98} end={130} posterSrc="/images/portfolio/dvc-original-ad.jpg"/><p style={{marginTop:12}}><a className="text-link" href="https://www.youtube.com/watch?v=HYxZsuz5OKA&t=98s" target="_blank" rel="noopener noreferrer">Watch the original placement on YouTube ↗</a></p></>}
        <p style={{fontSize:".85rem"}}>Historical campaign creative shown as an example of our production work, not a current pricing or service offer.</p>
      </div>
    </PricingDisclosure>:null}
    {slug==="dvc-reservations" ? <PricingDisclosure id="campaign-videos" className={styles.card} eyebrow="2021–2024 · Complete campaign portfolio" title="29 video deliverables across a multi-year partnership" hint="Resorts, theme parks and Orlando · Tap to explore" photo={entry.campaignPhoto?.src??reportCover}>
      <p>Start with resort stays and tours, then explore Disney park experiences and broader Orlando-area destination coverage. Each historical view count comes from the February 15, 2024 report; more recent verified counts appear separately where available.</p>{entry.featuredViewCount ? <p><strong>{entry.featuredViews.toLocaleString("en-US")} lifetime views</strong> on {entry.featuredViewCount} selected AikenAdventures videos as of {campaignViewsAsOf} (not the full portfolio total).</p>:null}
      <div className={styles.groupStack}>{[...dvcCampaigns].sort((a,b)=>{const order=["Resort stay collaborations","April 2022 campaign","November 2022 campaign","2021 campaign"];return order.indexOf(a.name)-order.indexOf(b.name);}).map(group=><PricingDisclosure key={group.name} level={3} className={styles.card} title={group.name} hint={`${group.reportedViews.toLocaleString("en-US")} reported views · ${group.videos.length} video deliverables`} photo={group.videos[0]?`https://i.ytimg.com/vi/${group.videos[0].id}/hqdefault.jpg`:undefined}><CaseGrid label="videos">{(group.name==="2021 campaign"?[...group.videos].sort((a,b)=>Number(b.id==="EmnsvW_x0qI")-Number(a.id==="EmnsvW_x0qI")):group.videos).map(video=><div key={video.id}><VideoCard id={video.id} title={video.title} meta={[video.channel,video.historicalViews===null?"Scheduled after the February 2024 report":`${video.historicalViews.toLocaleString("en-US")} views in February 2024`,campaignVideoViews[video.id]!==undefined?`${campaignVideoViews[video.id].toLocaleString("en-US")} lifetime views as of ${campaignViewsAsOf}`:undefined].filter(Boolean).join(" · ")}/><a className="text-link" href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></div>)}</CaseGrid></PricingDisclosure>)}</div>
    </PricingDisclosure> : secondaryVideos.length ?
    <PricingDisclosure id="campaign-videos" className={styles.card} eyebrow="Campaign portfolio" title="Watch the campaign videos" hint={`${secondaryVideos.length} ${secondaryVideos.length===1?"video":"videos"} · Tap to watch`} photo={`https://i.ytimg.com/vi/${secondaryVideos[0].id}/hqdefault.jpg`}>{entry.featuredViewCount ? <p><strong>{entry.featuredViews.toLocaleString("en-US")} lifetime views</strong> across {entry.featuredViewCount} featured AikenAdventures {entry.featuredViewCount===1?"video":"videos"} as of {campaignViewsAsOf}. These are selected videos, not the full campaign total or sales.</p>:null}<CaseGrid label="videos">{secondaryVideos.map(video=>video.id==="N4dwP6cytnI"?<article key={video.id} className="vcard"><a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer"><img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" style={{width:"100%"}}/><h3>{video.title}</h3>Watch on the partner's YouTube channel</a></article>:<div key={video.id}><VideoCard id={video.id} title={video.title} meta={campaignVideoViews[video.id] !== undefined ? `${campaignVideoViews[video.id].toLocaleString("en-US")} lifetime views` : undefined}/><a className="text-link" href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></div>)}</CaseGrid></PricingDisclosure>:null}
    {socialGroups.length?<PricingDisclosure id="social-campaign-portfolio" className={styles.card} eyebrow="Social campaign portfolio" title="One story, multiple platforms" hint={`${socialGroups.length} original ${socialGroups.length===1?"story":"stories"} · Tap to explore`} photo={socialGroups[0]?.preview?.src??entry.campaignPhoto?.src}><p>Explore the original campaign posts. When the same creative was published across platforms, it is shown together with its combined measured views.</p>{slug==="united-parks-seaworld"?<p>Our March 2026 vertical campaign introduced families to the Seven Seas Food Festival and annual pass benefits. The long-form festival feature was additional editorial coverage from the same hosted visit.</p>:null}{slug==="shibumi-shade"?<p>The 2025 beach campaign and the 2026 Park Vista campaign show distinct product use cases: the Park Vista is designed for suitable soft-ground settings such as parks.</p>:null}
      <CaseGrid social label="stories">{socialGroups.map(group=>{
        const first=group.posts[0];const youtubeViews=group.videoId?campaignVideoViews[group.videoId]:undefined;
        const measured=group.posts.filter(post=>post.views!==undefined);
        const total=measured.reduce((sum,post)=>sum+(post.views??0),0)+(youtubeViews??0);
        const measuredCount=measured.length+(youtubeViews!==undefined?1:0);
        const platformCount=group.posts.length+(group.videoId?1:0);
        const approx=measured.some(post=>post.viewsApproximate);
        const sourceHref=group.videoId?`https://www.youtube.com/shorts/${group.videoId}`:first.url;
        return <article key={group.key} className="vcard" style={{background:"#fff",borderRadius:18,padding:12}}>
          <SocialPostPreview preview={group.preview} href={sourceHref} platform={group.videoId?"YouTube Shorts":first.platform} format={group.videoId?"Vertical video":first.format} fallbackSrc={entry.campaignPhoto?.src}/>
          <div className="vcard-body"><p className="eyebrow">{platformCount>1?`${platformCount} original platform posts`:`${first.platform} · ${first.format}`}</p><h3>{first.label}</h3>
          {measuredCount?<div style={{margin:"14px 0",padding:"12px 0",borderBlock:"1px solid #d9e6ed"}}><strong style={{display:"block",fontFamily:"var(--display)",color:"var(--blue)",fontSize:"clamp(2rem,5vw,3.3rem)",lineHeight:1}}>{approx?"≈":""}{total.toLocaleString("en-US")}</strong><p>{platformCount>1?"Combined measured views":"Lifetime views"}{measuredCount<platformCount?` · ${measuredCount} of ${platformCount} posts measured`:""}</p></div>:<p>View count not yet verified.</p>}
          <div style={{display:"grid",gap:10,marginTop:14}}>
            {group.videoId?<div><a className="button" href={sourceHref} target="_blank" rel="noopener noreferrer">YouTube Shorts ↗</a>{youtubeViews!==undefined?<p>{youtubeViews.toLocaleString("en-US")} views</p>:null}</div>:null}
            {group.posts.map(post=><div key={post.url}><a className="button" href={post.url} target="_blank" rel="noopener noreferrer">{post.platform} {post.format==="Photo post"?"photo":post.format==="Carousel"?"carousel":""} ↗</a><p>{[post.views!==undefined?`${post.viewsApproximate?"≈":""}${post.views.toLocaleString("en-US")} views`:null,post.likes!==undefined?`${post.likes.toLocaleString("en-US")} ${post.likes===1?"like":"likes"}`:null,post.comments!==undefined?`${post.comments.toLocaleString("en-US")} ${post.comments===1?"comment":"comments"}`:null,post.shares!==undefined?`${post.shares.toLocaleString("en-US")} ${post.shares===1?"share":"shares"}`:null].filter(Boolean).join(" · ")||"Original post"}</p></div>)}
          </div></div>
        </article>;
      })}</CaseGrid><p className="stats-source">Views are platform-level plays and may include repeat viewers; not unique reach or sales. Counts verified {campaignViewsAsOf}.</p>
    </PricingDisclosure>:null}
    {audienceFeedback.length?<PricingDisclosure id="audience-feedback" className={styles.card} eyebrow="Audience sentiment" title="What viewers said about the experience" hint={`${audienceFeedback.length} selected viewer comments · Tap to read`}><p>Selected viewer comments from the campaign videos. Read each original comment on YouTube.</p>
      <ViewerTestimonials quotes={audienceFeedback.map(feedback=>({quote:feedback.text,by:`YouTube viewer · ${feedback.videoTitle}`,sourceUrl:`https://www.youtube.com/watch?v=${feedback.videoId}&lc=${feedback.commentId}`}))}/>
    </PricingDisclosure>:null}
    </section>
    {partner.quote ? <section className="brand-quotes"><div className="section-wrap"><div className="section-heading on-dark"><h2>Partner feedback</h2></div><div className="quote-grid"><figure><blockquote>{partner.quote}</blockquote><figcaption>{partner.quoteBy}</figcaption></figure></div></div></section>:null}
    <section className="section-wrap case-section"><div className="brand-cta"><h2 className="sticker sticker-md">Let's create something together</h2><p>Tell us about your destination, attraction, product or service.</p><div className="hero-buttons"><EmailButton user="anthony" domain="aikenadventures.com" subject="Partnership with AikenAdventures">Email Anthony</EmailButton><Link href="/work-with-us#partnerships" className="button large light">More case studies</Link></div></div></section>
  </>;
}
