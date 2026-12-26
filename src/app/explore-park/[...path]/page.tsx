import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {Breadcrumbs} from "@/components/breadcrumbs";
import {ParkResultArtwork} from "@/components/park-result-artwork";
import {VideoCard} from "@/components/video-card";
import {getParkHub,parkHubSlugs} from "@/lib/park-hub";
import type {Post} from "@/lib/content";
import styles from "./park-hub.module.css";

type Props={params:Promise<{path:string[]}>};
export function generateStaticParams(){return parkHubSlugs.flatMap(slug=>[{path:[slug]},{path:[slug,"videos"]},{path:[slug,"articles"]}]);}
function sections(path:string[]){if(path.length===1)return "hub";if(path.length===2&&["videos","articles"].includes(path[1]))return path[1];return null;}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {path}=await params;const hub=getParkHub(path[0]);const section=sections(path);
 if(!hub||!section)return {};
 const suffix=section==="videos"?"Videos":section==="articles"?"Articles & Family Guides":"Family Travel & Planning";
 return {title:hub.name+" "+suffix,description:"Explore "+hub.name+" with the Aikens. Watch our family adventures, read practical travel advice and compare ticket options.",alternates:{canonical:"/explore-park/"+path.join("/")}};
}
function ArticleCards({articles}:{articles:Post[]}){
 return <div className={styles.mediaGrid}>{articles.map(a=><Link className={styles.article} href={"/"+a.slug} key={a.slug}><div className={styles.photo}>{a.image?<img src={a.image} alt="" loading="lazy"/>:<span aria-hidden="true">Family guide</span>}</div><strong>{a.title}</strong></Link>)}</div>;
}
export default async function ParkHubPage({params}:Props){
 const {path}=await params;const hub=getParkHub(path[0]);const section=sections(path);if(!hub||!section)notFound();
 const root="/explore-park/"+hub.slug;
 const label=section==="videos"?"Videos":section==="articles"?"Articles":"";
 const video=hub.videos[0]??hub.relatedVideos[0];
 const article=hub.articles[0]??hub.relatedArticles[0];
 return <section className={styles.shell}>
 <Breadcrumbs trail={[{label:"Theme parks",href:"/best-deals-attraction-tickets"},...(section!=="hub"?[{label:hub.name,href:root},{label}]:[{label:hub.name}])]}/>
 <header className={styles.hero}><div><p style={{color:"#ffda78",fontWeight:800,textTransform:"uppercase",letterSpacing:".08em"}}>Explore with the Aikens</p><h1>{hub.name}{label?" "+label:""}</h1><p>{section==="hub"?hub.blurb:section==="videos"?"See the experiences before you go, with our real family travel videos.":"Explore our practical travel advice and first-hand family guides."}</p></div><div className={styles.heroArt}><ParkResultArtwork slug={hub.slug} name={hub.name}/></div></header>
 {section==="hub"?<>
 <p className="eyebrow">Make your next adventure happen</p><h2>What would you like to explore?</h2>
 <div className={styles.choices}>
 <Link className={styles.choice} href={root+"/videos"}><div className={styles.photo}>{video?<img src={"https://i.ytimg.com/vi/"+video.id+"/hqdefault.jpg"} alt="" loading="lazy"/>:<ParkResultArtwork slug={hub.slug} name={hub.name}/>}</div><div className={styles.choiceCopy}><p className="eyebrow">See it for yourself</p><h2>Watch videos</h2><p>{hub.videos.length>0?"Come along on our adventures and see what the park is really like.":hub.relatedVideos.length?"Watch our related resort adventures while we build this park’s video collection.":"Check for family videos as we add new adventures."}</p></div><span className={styles.choiceAction}>Watch {hub.name} videos →</span></Link>
 <Link className={styles.choice} href={root+"/articles"}><div className={styles.photo}>{article?.image?<img src={article.image} alt="" loading="lazy"/>:<ParkResultArtwork slug={hub.slug} name={hub.name}/>}</div><div className={styles.choiceCopy}><p className="eyebrow">Plan with confidence</p><h2>Read articles</h2><p>{hub.articles.length?"Get practical advice, trip ideas and things we wish we knew.":hub.relatedArticles.length?"Get relevant resort planning advice and preparation tips.":"Find planning advice while we build this park’s article collection."}</p></div><span className={styles.choiceAction}>Read family guides →</span></Link>
 <Link className={styles.choice} href={hub.pricingHref}><div className={styles.photo}><ParkResultArtwork slug={hub.slug} name={hub.name}/></div><div className={styles.choiceCopy}><p className="eyebrow">Before you pay gate price</p><h2>Compare tickets</h2><p>Find admission options, special offers and money-saving tips for your family.</p></div><span className={styles.choiceAction}>Open pricing guide →</span></Link>
 </div></>:<>
 <nav className={styles.nav} aria-label="Explore this park"><Link className="button reverse" href={root}>Back to {hub.name}</Link><Link className="button reverse" href={root+(section==="videos"?"/articles":"/videos")}>{section==="videos"?"Read articles":"Watch videos"}</Link><Link className="button" href={hub.pricingHref}>Compare tickets</Link></nav>
 {section==="videos"?<>
 {hub.videos.length?<><h2>Our {hub.name} videos</h2><div className={styles.mediaGrid}>{hub.videos.map(v=><VideoCard key={v.id} id={v.id} title={v.title}/>)}</div></>:<p className={styles.note}>We don’t have a park-specific video verified yet. Check back as we add new adventures, or explore other videos below.</p>}
 {hub.relatedVideos.length?<><h2>Related resort and park videos</h2><p>These may cover a nearby or sister park rather than {hub.name} itself.</p><div className={styles.mediaGrid}>{hub.relatedVideos.map(v=><VideoCard key={v.id} id={v.id} title={v.title}/>)}</div></>:null}
 </>:<>
 {hub.articles.length?<><h2>Our {hub.name} articles</h2><ArticleCards articles={hub.articles}/></>:<p className={styles.note}>We don’t have a dedicated article for this park yet. Our related guides and current pricing page can still help you plan.</p>}
 {hub.relatedArticles.length?<><h2>Related trip planning articles</h2><p>Helpful resort and family-planning advice beyond this individual park.</p><ArticleCards articles={hub.relatedArticles}/></>:null}
 </>}
 <div className={styles.nav}><Link className="button reverse" href={root}>See all {hub.name} options</Link><Link className="text-link" href={section==="videos"?"/videos/theme-parks":"/category/themeparkguides"}>Browse all theme park {section} →</Link></div>
 </>}
 </section>;
}
