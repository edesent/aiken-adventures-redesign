import Link from "next/link";
import {VideoCard} from "@/components/video-card";
import {getParkHub} from "@/lib/park-hub";
import {ParkMediaRail} from "@/components/park-media-rail";
import styles from "./park-media-carousel.module.css";

/** Park-specific recommendations built from verified owned video and article collections. */
export function ParkMediaCarousel({slug}:{slug:string}){
 const hub=getParkHub(slug);if(!hub)return null;
 const root="/explore-park/"+slug;
 const directVideos=hub.videos.length>0,directArticles=hub.articles.length>0;
 const videos=(directVideos?hub.videos:hub.relatedVideos).slice(0,8);
 const articles=(directArticles?hub.articles:hub.relatedArticles).slice(0,8);
 return <>
 {videos.length>0&&<section className={`${styles.panel} ${styles.videoPanel}`} id="playlist">
 <p className="eyebrow">Come along with us</p><h2>{directVideos?hub.name+" videos":"Related park videos"}</h2>
 <p>{directVideos?"See the park through our family's eyes before you go.":"More adventures at related parks while we build this park’s collection."}</p>
 <ParkMediaRail label={hub.name+" videos"}>{videos.map(v=><VideoCard key={v.id} id={v.id} title={v.title}/>)}</ParkMediaRail>
 <Link className={"button reverse "+styles.action} href={root+"/videos"}>All {directVideos?hub.name+" ":"related "}videos →</Link>
 </section>}
 {articles.length>0&&<section className={`${styles.panel} ${styles.articlePanel}`} id="park-articles">
 <p className="eyebrow">Prefer to read?</p><h2>{directArticles?hub.name+" articles":"Related planning guides"}</h2>
 <p>{directArticles?"Get the tips, stories and advice we share with friends.":"Helpful resort and family travel advice related to this visit."}</p>
 <ParkMediaRail label={hub.name+" articles"}>{articles.map(a=><Link key={a.slug} className={styles.article} href={"/"+a.slug}><div className={styles.photo}>{a.image?<img src={a.image} alt="" loading="lazy"/>:<span>Family guide</span>}<span className={styles.articleBadge}>▤ Read article</span></div><div className={styles.articleBody}><h3>{a.title}</h3><span className={styles.readMore}>Read guide →</span></div></Link>)}</ParkMediaRail>
 <Link className={"button reverse "+styles.action} href={root+"/articles"}>All {directArticles?hub.name+" ":"related "}articles →</Link>
 </section>}
 {(!videos.length||!articles.length)&&<p className={styles.related}><Link href={root}>Explore {hub.name} with the Aikens →</Link></p>}
 </>;
}

export function WaterParkMediaCarousel(){
 const hubs=["aquatica-orlando","adventure-island","typhoon-lagoon","blizzard-beach","volcano-bay","legoland-water-park"].map(getParkHub).filter(h=>h!==null);
 const videos=[...new Map(hubs.flatMap(h=>h.videos).map(v=>[v.id,v])).values()].slice(0,8);
 const articles=[...new Map(hubs.flatMap(h=>h.articles).map(a=>[a.slug,a])).values()].slice(0,8);
 return <>
 {videos.length>0&&<section className={`${styles.panel} ${styles.videoPanel}`} id="playlist"><p className="eyebrow">Make a splash with us</p><h2>Our Florida water park videos</h2><ParkMediaRail label="Florida water park videos">{videos.map(v=><VideoCard key={v.id} id={v.id} title={v.title}/>)}</ParkMediaRail><Link className={"button reverse "+styles.action} href="/videos/theme-parks#video-park-water-parks">Browse water park videos →</Link></section>}
 {articles.length>0&&<section className={`${styles.panel} ${styles.articlePanel}`} id="park-articles"><p className="eyebrow">Prefer to read?</p><h2>Water park travel advice</h2><ParkMediaRail label="Florida water park articles">{articles.map(a=><Link key={a.slug} className={styles.article} href={"/"+a.slug}><div className={styles.photo}>{a.image?<img src={a.image} alt="" loading="lazy"/>:<span>Family guide</span>}<span className={styles.articleBadge}>▤ Read article</span></div><div className={styles.articleBody}><h3>{a.title}</h3><span className={styles.readMore}>Read guide →</span></div></Link>)}</ParkMediaRail><Link className={"button reverse "+styles.action} href="/tag/playlist-florida-water-parks">Browse water park articles →</Link></section>}
 </>;
}
