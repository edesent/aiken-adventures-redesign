import Link from "next/link";
import {VideoCard} from "@/components/video-card";
import {getParkHub} from "@/lib/park-hub";
import {ParkMediaRail} from "@/components/park-media-rail";
import styles from "./park-media-carousel.module.css";

/** A collection destination, presented as the final swipeable postcard. */
function CollectionCard({href,title,images,kind}:{href:string;title:string;images:string[];kind:"video"|"article"}){
 const distinct=[...new Set(images.filter(Boolean))].slice(0,3);
 return <Link href={href} className={`show-card ${styles.collection}`}>
   <span className={`show-stack ${styles.collectionStack}`} aria-hidden="true">{distinct.map(src=><img key={src} src={src} alt="" loading="lazy" decoding="async"/>)}</span>
   <div className={styles.articleBody}><small className={styles.collectionKind}>{kind==="video"?"▶ Video collection":"▤ Article collection"}</small><h3>{title}</h3><span className={styles.readMore}>{kind==="video"?"Explore videos →":"Explore guides →"}</span></div>
 </Link>;
}

/** Park-specific recommendations built from verified owned video and article collections. */
export function ParkMediaCarousel({slug}:{slug:string}){
 const hub=getParkHub(slug);if(!hub)return null;
 const root="/explore-park/"+slug;
 const directVideos=hub.videos.length>0,directArticles=hub.articles.length>0;
 const videos=(directVideos?hub.videos:hub.relatedVideos).slice(0,8);
 const articles=(directArticles?hub.articles:hub.relatedArticles).slice(0,8);
 return <>
 {videos.length>0&&<section className={`${styles.panel} ${styles.videoPanel}`} id="playlist"><div className={styles.panelInner}>
 <p className="eyebrow">Come along with us</p><h2>{directVideos?hub.name+" videos":"Related park videos"}</h2>
 <p>{directVideos?"See the park through our family's eyes before you go.":"More adventures at related parks while we build this park’s collection."}</p>
 <ParkMediaRail label={hub.name+" videos"}>{videos.map(v=><VideoCard key={v.id} id={v.id} title={v.title}/>)}<CollectionCard href={root+"/videos"} kind="video" title={directVideos?"Watch all "+hub.name+" videos":"Watch more related park videos"} images={videos.map(v=>"https://i.ytimg.com/vi/"+v.id+"/hqdefault.jpg")}/></ParkMediaRail></div>
 </section>}
 {articles.length>0&&<section className={`${styles.panel} ${styles.articlePanel}`} id="park-articles"><div className={styles.panelInner}>
 <p className="eyebrow">Prefer to read?</p><h2>{directArticles?hub.name+" articles":"Related planning guides"}</h2>
 <p>{directArticles?"Get the tips, stories and advice we share with friends.":"Helpful resort and family travel advice related to this visit."}</p>
 <ParkMediaRail label={hub.name+" articles"}>{articles.map(a=><Link key={a.slug} className={styles.article} href={"/"+a.slug}><div className={styles.photo}>{a.image?<img src={a.image} alt="" loading="lazy"/>:<span>Family guide</span>}<span className={styles.articleBadge}>▤ Read article</span></div><div className={styles.articleBody}><h3>{a.title}</h3><span className={styles.readMore}>Read guide →</span></div></Link>)}<CollectionCard href={root+"/articles"} kind="article" title={directArticles?"Read all "+hub.name+" articles":"Explore all related planning guides"} images={articles.flatMap(a=>a.image?[a.image]:[])}/></ParkMediaRail></div>
 </section>}
 {(!videos.length||!articles.length)&&<p className={styles.related}><Link href={root}>Explore {hub.name} with the Aikens →</Link></p>}
 </>;
}

export function WaterParkMediaCarousel(){
 const hubs=["aquatica-orlando","adventure-island","typhoon-lagoon","blizzard-beach","volcano-bay","legoland-water-park"].map(getParkHub).filter(h=>h!==null);
 const videos=[...new Map(hubs.flatMap(h=>h.videos).map(v=>[v.id,v])).values()].slice(0,8);
 const articles=[...new Map(hubs.flatMap(h=>h.articles).map(a=>[a.slug,a])).values()].slice(0,8);
 return <>
 {videos.length>0&&<section className={`${styles.panel} ${styles.videoPanel}`} id="playlist"><div className={styles.panelInner}><p className="eyebrow">Make a splash with us</p><h2>Our Florida water park videos</h2><ParkMediaRail label="Florida water park videos">{videos.map(v=><VideoCard key={v.id} id={v.id} title={v.title}/>)}<CollectionCard href="/videos/theme-parks#video-park-water-parks" kind="video" title="Watch all Florida water park videos" images={videos.map(v=>"https://i.ytimg.com/vi/"+v.id+"/hqdefault.jpg")}/></ParkMediaRail></div></section>}
 {articles.length>0&&<section className={`${styles.panel} ${styles.articlePanel}`} id="park-articles"><div className={styles.panelInner}><p className="eyebrow">Prefer to read?</p><h2>Water park travel advice</h2><ParkMediaRail label="Florida water park articles">{articles.map(a=><Link key={a.slug} className={styles.article} href={"/"+a.slug}><div className={styles.photo}>{a.image?<img src={a.image} alt="" loading="lazy"/>:<span>Family guide</span>}<span className={styles.articleBadge}>▤ Read article</span></div><div className={styles.articleBody}><h3>{a.title}</h3><span className={styles.readMore}>Read guide →</span></div></Link>)}<CollectionCard href="/tag/playlist-florida-water-parks" kind="article" title="Explore all water park guides" images={articles.flatMap(a=>a.image?[a.image]:[])}/></ParkMediaRail></div></section>}
 </>;
}
