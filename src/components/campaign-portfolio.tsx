import Link from "next/link";
import { CinematographyReel, caseCinematographyReels } from "@/components/cinematography-reel";
import { partnershipGroups } from "@/lib/partnership-groups";
import type { caseStudies } from "@/lib/case-studies";

type Case = (typeof caseStudies)[number];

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

export function CampaignPortfolio({mode}:{mode:"video"|"photography"}){
  const video=mode==="video";
  return <section className="section-wrap" id="examples">
    <div className="section-heading">
      <p className="eyebrow">Past partnership projects</p>
      <h2>{video?"See how we capture each experience":"See our photography from past partnerships"}</h2>
      <p>{video?"Explore our original destination and brand filmmaking. Each campaign tells a different story; watch the reel and discover the full project.":"Explore our original family travel, destination, hospitality and lifestyle imagery. Each example comes from the corresponding campaign; see the full case study for more."}</p>
    </div>
    <nav aria-label="Partnership categories" style={{display:"flex",flexWrap:"wrap",gap:12,margin:"0 0 32px"}}>{partnershipGroups.filter(group=>group.entries.length).map(group=><a key={group.id} className="button" href={`#partnership-${group.id}`}>{group.label} ({group.entries.length})</a>)}</nav>
    {partnershipGroups.filter(group=>group.entries.length).map(group=><section key={group.id} id={`partnership-${group.id}`} style={{margin:"0 0 48px",scrollMarginTop:100}}>
      <div className="section-heading"><h3 style={{fontSize:"clamp(1.5rem,3vw,2rem)",marginBottom:8}}>{group.label}</h3><p>{group.description}</p></div>
      <div className="video-grid">{group.entries.map(entry=>{
        const href="/work-with-us/case-studies/"+entry.slug;
        const reel=video?caseCinematographyReels[entry.slug]:undefined;
        const photo=selectPhoto(entry);
        const title=video&&entry.slug==="dvc-rental-store"?"Hospitality Cinematography—Animal Kingdom Lodge":entry.partner.name;
        return <article key={entry.slug} className="vcard" style={{display:"flex",flexDirection:"column"}}>
          {reel?<div aria-label={entry.partner.name+" original campaign reel"} style={{background:"#0d2f45"}}><CinematographyReel reel={reel} caption={false}/></div>:photo?<Link href={href} style={{display:"block",background:"#e7f2f6"}} aria-label={"View "+entry.partner.name+" case study"}><img src={photo.src} alt={photo.alt} width={photo.width??1200} height={photo.height??900} loading="lazy" style={{display:"block",width:"100%",height:"auto",aspectRatio:video?"16/9":"4/3",objectFit:"contain"}}/></Link>:null}
          <div className="vcard-body" style={{display:"flex",flexDirection:"column",flex:1}}>
            <p className="eyebrow">{entry.type}</p><h3>{title}</h3>
            {title!==entry.partner.name?<p style={{fontSize:".92rem",fontWeight:600,marginTop:0}}>{entry.partner.name}</p>:null}
            {!reel&&photo?.isVideoStill?<p style={{fontSize:".85rem",marginTop:0}}>Original campaign video frame</p>:null}
            <p>{entry.summary}</p>
            <p style={{marginTop:"auto",paddingTop:12,marginBottom:0}}><Link href={href} className="button" style={{display:"inline-block",textAlign:"center"}}>View case study →</Link></p>
          </div>
        </article>;
      })}</div>
    </section>)}
  </section>
}
