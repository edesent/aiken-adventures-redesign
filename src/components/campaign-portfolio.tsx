import Link from "next/link";
import { PricingDisclosure } from "@/components/pricing-disclosure";
import styles from "@/app/work-with-us/partnership-disclosures.module.css";
import { CinematographyReel, caseCinematographyReels } from "@/components/cinematography-reel";
import { partnershipGroups } from "@/lib/partnership-groups";
import type { caseStudies } from "@/lib/case-studies";

type Case = (typeof caseStudies)[number];

// Choose destination-establishing photographs for the photography service; the case study covers remain independent.
const photographyHighlights: Record<string,{src:string;alt:string;width:number;height:number;isVideoStill:boolean;note?:string}> = {
  "daytona-beach": {src:"/images/portfolio/daytona-canva-collage.webp",alt:"Original edited Daytona Beach campaign photography collage featuring the lighthouse, family activities, speedway, Bass Pro Shops, The Daytona hotel and destination signage",width:1600,height:900,isVideoStill:false,note:"Original photography collage from the campaign report."},
  "floridas-historic-coast": {src:"/images/portfolio/staug-2023-flagler-college.jpg",alt:"Historic Flagler College architecture and landscaped courtyard in St. Augustine",width:1200,height:900,isVideoStill:false},
  "panama-city-beach": {src:"/images/portfolio/pcb-skywheel-editorial.jpg",alt:"SkyWheel Panama City Beach framed by blue skies and sweeping clouds during the March 10, 2025 campaign",width:1600,height:1200,isVideoStill:false},
  "peppa-pig-legoland": {src:"/images/portfolio/peppa-park-establishing.jpg",alt:"Colorful Peppa Pig Theme Park rides against a blue sky during the original March 11, 2022 campaign visit",width:1600,height:1600,isVideoStill:false},
  "weeki-wachee": {src:"/images/portfolio/weeki-springs-editorial.jpg",alt:"Weeki Wachee Springs and water park framed by lush Florida greenery during the March 25, 2024 visit",width:1600,height:1200,isVideoStill:false},
};

function selectPhoto(entry:Case){
  const gallery=entry.campaignGallery.filter(p=>p.src.startsWith("/images/")&&!/report cover|thumbnail|artwork/i.test(p.caption));
  if(entry.slug==="daytona-beach"){
    const individual=gallery.find(p=>p.src==="/images/case-study-daytona.jpg");
    if(individual)return {...individual,isVideoStill:false};
  }
  const hero=entry.campaignPhoto;
  const heroGallery=hero&&gallery.find(p=>p.src===hero.src);
  const heroIsStill=Boolean(heroGallery&&/\bstill\b|video opening/i.test(heroGallery.caption));
  const actual=gallery.find(p=>!/\bstill\b|video opening|collage/i.test(p.caption));
  // Favor the carefully selected campaign cover when it is a real photo, not a video still or report.
  if(hero?.src.startsWith("/images/")&&!/report|video-thumbnail/i.test(hero.src)&&!heroIsStill){
    return {...hero,isVideoStill:false};
  }
  if(actual)return {...actual,isVideoStill:false};
  if(heroGallery)return {...heroGallery,isVideoStill:true};
  if(gallery[0])return {...gallery[0],isVideoStill:/\bstill\b|video opening/i.test(gallery[0].caption)};
  // No invented photography; the relevant case study remains discoverable without an image.
  return null;
}

// Select only campaigns with meaningful authentic photo coverage, rather than every video-first or product collaboration.
const photographyCaseSlugs = new Set(["daytona-beach","floridas-historic-coast","panama-city-beach","cayman-islands-turtle-centre","peppa-pig-legoland","busch-gardens","weeki-wachee","dvc-rental-store","jacksonville-pink-glamper","margaritaville-ocho-rios","carnival-cruise-line"]);
export function CampaignPortfolio({mode}:{mode:"video"|"photography"}){
  const video=mode==="video";
  const displayGroups=video?partnershipGroups:partnershipGroups.map(group=>({...group,entries:group.entries.filter(entry=>photographyCaseSlugs.has(entry.slug))}));
  return <section className="section-wrap" id="examples">
    <div className="section-heading">
      <p className="eyebrow">Past partnership projects</p>
      <h2>{video?"See how we capture each experience":"See our photography from past partnerships"}</h2>
      <p>{video?"Explore our original destination and brand filmmaking. Each campaign tells a different story; watch the reel and discover the full project.":"Selected partnerships with strong original photo coverage, including destination, hospitality, attraction and lifestyle projects. Explore the full case studies for more."}</p>
    </div>
    <div className={styles.cards}>
      {displayGroups.filter(group=>group.entries.length).map(group=>{
        const cover=group.entries.map(entry=>((!video&&photographyHighlights[entry.slug])||selectPhoto(entry))?.src??(video?caseCinematographyReels[entry.slug]?.poster:undefined)).find(Boolean);
        const tile=(entry:Case)=>{
          const href="/work-with-us/case-studies/"+entry.slug;
          const reel=video?caseCinematographyReels[entry.slug]:undefined;
          const photo=(!video&&photographyHighlights[entry.slug])||selectPhoto(entry);
          const title=video&&entry.slug==="dvc-rental-store"?"Hospitality Cinematography—Animal Kingdom Lodge":entry.partner.name;
          const frameNote=!reel&&photo?.isVideoStill?"Original campaign video frame":!video?photographyHighlights[entry.slug]?.note:undefined;
          return <article key={entry.slug} className={styles.caseGalleryCard}>
            {reel?<div aria-label={entry.partner.name+" original campaign reel"} style={{background:"#0d2f45",borderRadius:10,overflow:"hidden"}}><CinematographyReel reel={reel} caption={false}/></div>:photo?<Link className={styles.caseGalleryThumb} href={href} aria-label={"View "+entry.partner.name+" case study"}><img src={photo.src} alt={photo.alt} width={photo.width??1200} height={photo.height??900} loading="lazy" style={{objectFit:"contain"}}/></Link>:null}
            <p className="eyebrow" style={{margin:"0 4px",fontSize:".7rem"}}>{entry.type}</p>
            <strong className={styles.caseGalleryName}>{title}</strong>
            {title!==entry.partner.name?<small style={{padding:"0 4px"}}>{entry.partner.name}</small>:null}
            {frameNote?<small style={{padding:"0 4px"}}>{frameNote}</small>:null}
            <Link href={href} className={styles.caseGalleryAction}>View case study →</Link>
          </article>;
        };
        return <PricingDisclosure key={group.id} id={`partnership-${group.id}`} className={styles.card} level={3} title={group.label} hint={`${group.entries.length} case studies · Tap to explore`} photo={cover}>
          <p>{group.description}</p>
          <div className={styles.caseGallery}>{group.entries.slice(0,4).map(tile)}</div>
          {group.entries.length>4?<details className={styles.caseMore}><summary><span className={styles.seeMore}>See {group.entries.length-4} more case studies +</span><span className={styles.seeLess}>Show fewer case studies −</span></summary><div className={styles.caseGallery}>{group.entries.slice(4).map(tile)}</div></details>:null}
        </PricingDisclosure>;
      })}
    </div>
  </section>
}
