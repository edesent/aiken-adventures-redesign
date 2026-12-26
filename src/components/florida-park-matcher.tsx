"use client";
import {useId,useState,useRef} from "react";
import Link from "next/link";
import {floridaInterests,parksForScope,scoreFloridaParks,floridaPricingHref,type FloridaInterest,type FloridaMatchPark,type ParkType} from "@/lib/florida-park-match";
import type {DisneyPlanSelection} from "@/components/disney-park-matcher";
import styles from "./disney-park-matcher.module.css";

const thumbnail=(id:string)=>"https://i.ytimg.com/vi/"+id+"/hqdefault.jpg";
function FloridaGuides({park}:{park:FloridaMatchPark}){
 const [moreV,setMoreV]=useState(false),[moreA,setMoreA]=useState(false);
 return <details className={styles.explore}><summary>Explore {park.name} with the Aikens <span aria-hidden="true">＋</span></summary><div className={styles.exploreBody}>
   {park.relatedMedia?<p className={styles.caption}>Our related resort guides can help you plan; some are about nearby or sister parks rather than this exact park.</p>:null}
   {park.videos.length?<><h4>Watch before you go</h4><div className={styles.mediaGrid}>{park.videos.slice(0,moreV?undefined:2).map(v=><a className={styles.media} target="_blank" rel="noopener noreferrer" key={v.id} href={"https://www.youtube.com/watch?v="+v.id}><div className={styles.mediaImage}><img src={thumbnail(v.id)} alt="" loading="lazy"/><span className={styles.play}>▶</span></div><strong>{v.title}</strong></a>)}</div>{park.videos.length>2?<button type="button" className={styles.more} onClick={()=>setMoreV(v=>!v)}>{moreV?"Show fewer videos":"Watch more videos"} {moreV?"−":"＋"}</button>:<Link className="text-link" href="/videos/theme-parks">Watch more Florida theme park videos</Link>}</>:<p>We don’t have a verified dedicated video for this park yet. <Link href="/videos/theme-parks">Explore our theme park video hub.</Link></p>}
   {park.articles.length?<><h4 style={{marginTop:14}}>Read our family guides</h4><div className={styles.mediaGrid}>{park.articles.slice(0,moreA?undefined:2).map(a=><Link className={styles.media} key={a.slug} href={"/"+a.slug}>{a.image?<div className={styles.mediaImage}><img src={a.image} alt="" loading="lazy"/></div>:null}<strong>{a.title}</strong></Link>)}</div>{park.articles.length>2?<button type="button" className={styles.more} onClick={()=>setMoreA(v=>!v)}>{moreA?"Show fewer articles":"Read more articles"} {moreA?"−":"＋"}</button>:<Link className="text-link" href="/category/themeparkguides">Read more Florida theme park guides</Link>}</>:<p>For more family tips, <Link href="/category/themeparkguides">browse our theme park articles.</Link></p>}
   <p style={{marginTop:12}}><Link className="button reverse" href={floridaPricingHref(park)}>Learn more &amp; compare tickets</Link></p>
 </div></details>
}
export function FloridaParkMatcher({onPlanPark,pricingTarget="#planner-tickets"}:{onPlanPark?:(selection:DisneyPlanSelection)=>void;pricingTarget?:string}={}){
 const uid=useId(),resultRef=useRef<HTMLDivElement>(null);
 const [scope,setScope]=useState<ParkType>("theme");
 const [children,setChildren]=useState<{age:string;height:string}[]>([{age:"",height:""}]);
 const [interests,setInterests]=useState<FloridaInterest[]>([]);
 const [result,setResult]=useState<ReturnType<typeof scoreFloridaParks>|null>(null);
 const [active,setActive]=useState("");
 const [showAll,setShowAll]=useState(false),[error,setError]=useState("");
 const filterCount=parksForScope(scope).length;
 const reset=()=>{setResult(null);setError("")};
 function compare(){
   if(children.some(c=>c.age==="")){setError("Choose each child’s age, or remove the child if you’re traveling without kids.");return}
   if(children.some(c=>c.height!==""&&(!Number.isFinite(Number(c.height))||Number(c.height)<12||Number(c.height)>90))){setError("Enter a height between 12 and 90 inches, or leave it blank.");return}
   if(!children.length&&!interests.length){setError("Choose at least one interest to find your park.");return}
   const scores=scoreFloridaParks(interests,children.map(c=>({age:Number(c.age),height:c.height?Number(c.height):undefined})),scope);setResult(scores);setActive(scores[0]?.park.slug??"");setShowAll(false);setError("");
   setTimeout(()=>resultRef.current?.scrollIntoView({behavior:"smooth",block:"start"}),80);
 }
 const chosen=result?.find(r=>r.park.slug===active);
 const tied=result?.filter(r=>r.total===result[0].total)??[];
 const change=(i:number,field:"age"|"height",value:string)=>{setChildren(old=>old.map((c,j)=>j===i?{...c,[field]:value}:c));reset()};
 const choose=(key:FloridaInterest)=>{setInterests(old=>old.includes(key)?old.filter(k=>k!==key):[...old,key]);reset()};
 return <section className={styles.widget} aria-labelledby={uid+"-title"}>
  <div className={styles.banner}><div><p className={styles.kicker}>✦ Find your perfect Florida park day</p><h2 id={uid+"-title"}>Which Florida theme park is right for your family?</h2><p>Match your crew with the parks that have the rides, characters, animals, shows and play areas you love.</p></div><div className={styles.badge} aria-hidden="true">{filterCount}<br/><small>PARKS</small></div></div>
  <div className={styles.form}>
   <div className={styles.step}><b>1</b><div><h3>What kind of park?</h3><p>Choose a theme park day or a water park day, or compare all parks together.</p></div></div>
   <div className={styles.interests} style={{gridTemplateColumns:"repeat(2,minmax(0,1fr))"}}>{([["theme","Theme Parks"],["water","Water Parks"],["all","All Parks"]] as const).map(([key,label])=><button type="button" className={styles.interest} key={key} style={key==="all"?{gridColumn:"1 / -1",justifyContent:"center"}:undefined} aria-pressed={scope===key} onClick={()=>{setScope(key);reset()}}>{label}<span className={styles.check}>{scope===key?"✓":"＋"}</span></button>)}</div>
   <div className={styles.step}><b>2</b><div><h3>Who’s coming along?</h3><p>Little ones get extra consideration for free play and gentle rides. Traveling without kids? Remove the child.</p></div></div>
   <div className={styles.kids}>{children.map((child,i)=><div className={styles.kid} key={i}><label>Child {i+1} age<select value={child.age} onChange={e=>change(i,"age",e.target.value)}><option value="">Select age</option>{Array.from({length:18},(_,n)=><option key={n} value={n}>{n===0?"Under 1":n===1?"1 year":n+" years"}</option>)}</select></label><label>Height (in., optional)<input type="number" inputMode="numeric" min="12" max="90" placeholder="e.g. 42" value={child.height} onChange={e=>change(i,"height",e.target.value)}/></label><button className={styles.remove} type="button" aria-label={"Remove child "+(i+1)} onClick={()=>{setChildren(old=>old.filter((_,j)=>j!==i));reset()}}>×</button></div>)}</div>
   {children.length<8?<button type="button" className={styles.add} onClick={()=>{setChildren(old=>[...old,{age:"",height:""}]);reset()}}>＋ Add a child</button>:null}
   <div className={styles.step}><b>3</b><div><h3>What does your family love?</h3><p>Choose as many interests as you like.</p></div></div>
   <div className={styles.interests}>{floridaInterests.map(([key,icon,label])=><button className={styles.interest} key={key} type="button" aria-pressed={interests.includes(key)} onClick={()=>choose(key)}><span aria-hidden="true">{icon}</span>{label}<span className={styles.check} aria-hidden="true">{interests.includes(key)?"✓":"＋"}</span></button>)}</div>
   {error?<p className={styles.error} role="alert">{error}</p>:null}<button type="button" className={styles.submit} onClick={compare}>Find my Florida park <span aria-hidden="true">→</span></button>
   <p className={styles.caption}>Scores count documented experiences from operator directories and maps, plus age-fit and free-play bonuses. Seasonality, height, changes and ticket inclusions matter. No names or ages are sent to us.</p>
  </div>
  {result&&chosen?<div ref={resultRef} className={styles.results} aria-live="polite">
   <div className={styles.resultHeading}><p className="eyebrow">Your personalized park match</p><h3>{result[0].total===0?"No documented matches for those interests":tied.length>1?"It’s a tie! Explore your top matches.":"Meet your best match!"}</h3>{result[0].total===0?<p>Try different interests or a different type of park. Below are the options you can explore.</p>:null}</div>
   <div className={styles.hero}>{chosen.park.hero?<img src={chosen.park.hero} alt="" loading="lazy"/>:null}<div><p className="eyebrow" style={{color:"#ffda78"}}>{chosen.park.region} · {chosen.park.kind==="water"?"Water park":chosen.park.kind==="animal"?"Animal experience":"Theme park"}</p><span className={styles.score}>{chosen.total} points</span><h3>{chosen.park.name}</h3><p>{chosen.park.blurb}</p></div></div>
   <div className={styles.price}><p className="eyebrow">Ready to make memories?</p><h4>Compare {chosen.park.name} ticket prices</h4><p>See current admission options for your dates and family, including eligible affiliate deals. Confirm park access, operating dates and the final price.</p>{onPlanPark?<><a className="button" href={pricingTarget} onClick={()=>onPlanPark({slug:chosen.park.pricingSlug,childAges:children.map(c=>Number(c.age)),parkLabel:chosen.park.name,destination:chosen.park.region==="Lake Buena Vista"?"Walt Disney World":chosen.park.region})}>Compare {chosen.park.name} tickets →</a><p className={styles.caption}>Your chosen park and children’s ages carry into the ticket calculator.</p><Link className="text-link" href={floridaPricingHref(chosen.park)}>Open the full pricing guide</Link></>:<Link className="button" href={floridaPricingHref(chosen.park)}>See {chosen.park.name} tickets →</Link>}</div>
   <FloridaGuides key={chosen.park.slug} park={chosen.park}/>
   <h4 className={styles.rankTitle}>How the parks scored</h4><p className={styles.caption}>Tap any park to see its pricing, videos and guides.</p>
   <div className={styles.ranks}>{result.slice(0,showAll?undefined:5).map((s,i)=><button type="button" className={styles.rank} key={s.park.slug} aria-pressed={active===s.park.slug} onClick={()=>setActive(s.park.slug)}><span>{i+1}. {s.park.name}</span><span>{s.total} pts</span><i aria-hidden="true" style={{width:(s.total/Math.max(1,result[0].total)*100)+"%"}}/></button>)}</div>
   {result.length>5?<button type="button" className={styles.more} onClick={()=>setShowAll(x=>!x)}>{showAll?"Show top 5":"See all "+result.length+" parks"} {showAll?"−":"＋"}</button>:null}
   {result.some(r=>r.playPoints>0)?<div className={styles.price}><p className="eyebrow">For little explorers</p><h4>Free-play ranking</h4><p>Younger kids get more credit for places to move, explore and take a break from lines.</p>{[...result].sort((a,b)=>b.playPoints-a.playPoints||b.park.play.length-a.park.play.length).slice(0,showAll?undefined:5).map(r=><p key={r.park.slug}><strong>{r.park.name}</strong> · {r.park.play.length} play &amp; exploration options · +{r.playPoints} age-based points</p>)}</div>:null}
   <details className={styles.method}><summary>See the scoring breakdown</summary><p>Every selected interest gives one point per documented attraction, show, character greeting, dining or shopping location. Counts are documented minimums, not complete inventories; official directories may omit some locations. A thrill, show or activity may count in multiple interests. Optional extras are identified where applicable; verify inclusion.</p>
   <p>Age fit adds up to 6 points based on the number of gentle rides (ages 0–5), gentle rides and potential thrills (6–12), or potential thrills (13–17) compared with the park with the most. Free play is a separate bonus of up to 5 for under 6, 3 for ages 6–9, 1 for ages 10–12 and 0 for teens. Both are averaged across children and rounded. Optional height filters only the age-fit thrill count; where height is unknown no eligibility is assumed. Check all minimum and maximum heights, supervision, closures and availability before visiting.</p>
   <div className={styles.tableWrap}><table><thead><tr><th scope="col">Points earned</th>{result.slice(0,showAll?undefined:5).map(r=><th key={r.park.slug} scope="col">{r.park.name}</th>)}</tr></thead><tbody>{interests.map(k=><tr key={k}><th scope="row">{floridaInterests.find(i=>i[0]===k)?.[2]}</th>{result.slice(0,showAll?undefined:5).map(r=><td key={r.park.slug}>{r.counts.find(c=>c.key===k)?.points??0}</td>)}</tr>)}<tr><th scope="row">Ride age fit</th>{result.slice(0,showAll?undefined:5).map(r=><td key={r.park.slug}>{r.agePoints}</td>)}</tr><tr><th scope="row">Free play</th>{result.slice(0,showAll?undefined:5).map(r=><td key={r.park.slug}>{r.playPoints}</td>)}</tr><tr><th scope="row">Total</th>{result.slice(0,showAll?undefined:5).map(r=><td key={r.park.slug}><strong>{r.total}</strong></td>)}</tr></tbody></table></div>
   <h4>What counts at {chosen.park.name}?</h4>{floridaInterests.map(([k,,label])=>k==="dining"||k==="shopping"?<p key={k}><strong>{label}:</strong> {chosen.park[k]} documented locations</p>:<p key={k}><strong>{label}:</strong> {k==="thrills"?chosen.park.thrills.map(r=>r.name).join(" · ")||"None documented":chosen.park[k].join(" · ")||"None documented"}</p>)}
   <p>Planning snapshot reviewed December 26, 2026. Sources for {chosen.park.name}:</p><div className={styles.sources}>{chosen.park.sources.map((s,i)=><a key={s} href={s} target="_blank" rel="noopener noreferrer">Official park directory {i+1} ↗</a>)}</div></details>
  </div>:null}
 </section>
}
