"use client";
import {ParkResultArtwork} from "@/components/park-result-artwork";
import {ParkRankDetails} from "@/components/park-rank-details";
import {ParkPrepLinks} from "@/components/journey-prep";
import {useId,useState,useRef} from "react";
import Link from "next/link";
import {walkingLabel} from "@/lib/park-match-preferences";
import {disneyInterests,scoreDisneyParks,type DisneyInterest,type DisneyMatchPark,type DisneyChild} from "@/lib/disney-park-match";
import styles from "./disney-park-matcher.module.css";

const thumb=(id:string)=>"https://i.ytimg.com/vi/"+id+"/hqdefault.jpg";
function MoreFromUs({park}:{park:DisneyMatchPark}) {
 const [videos,setVideos]=useState(false),[articles,setArticles]=useState(false);
 return <details className={styles.explore}>
  <summary>Explore {park.name} with the Aikens <span aria-hidden="true">＋</span></summary>
  <div className={styles.exploreBody}>
   <h4>Watch before you go</h4><div className={styles.mediaGrid}>{park.videos.slice(0,videos?undefined:2).map(v=><a className={styles.media} target="_blank" rel="noopener noreferrer" key={v.id} href={"https://www.youtube.com/watch?v="+v.id}><div className={styles.mediaImage}><img src={thumb(v.id)} alt="" loading="lazy"/><span className={styles.play}>▶</span></div><strong>{v.title}</strong></a>)}</div>
   <button type="button" className={styles.more} onClick={()=>setVideos(v=>!v)}>{videos?"Show fewer videos":"Watch more "+park.name+" videos"} {videos?"−":"＋"}</button>
   <h4>Read our family guides</h4>{park.slug==="hollywood-studios"?<p className={styles.caption}>Our Disney planning articles include Hollywood Studios advice.</p>:null}
   <div className={styles.mediaGrid}>{park.articles.slice(0,articles?undefined:2).map(a=><Link className={styles.media} key={a.slug} href={"/"+a.slug}><div className={styles.mediaImage}><img src={a.image||thumb(park.hero)} alt="" loading="lazy"/></div><strong>{a.title}</strong></Link>)}</div>
   <button type="button" className={styles.more} onClick={()=>setArticles(v=>!v)}>{articles?"Show fewer articles":"Read more Disney articles"} {articles?"−":"＋"}</button>
   <Link className="button reverse" href={"/parks/"+park.slug}>Learn more about {park.name}</Link>
  </div>
 </details>
}
export type DisneyPlanSelection={slug:string;childAges:number[];parkLabel?:string;destination?:string};
export function DisneyParkMatcher({onPlanPark,pricingTarget="#planner-tickets"}:{onPlanPark?:(selection:DisneyPlanSelection)=>void;pricingTarget?:string}={}){
 const uid=useId(), resultsRef=useRef<HTMLDivElement>(null);
 const [children,setChildren]=useState<{age:string;height:string}[]>([{age:"",height:""}]);
 const [selected,setSelected]=useState<DisneyInterest[]>([]);
 const [priority,setPriority]=useState<DisneyInterest|"">("");
 const [result,setResult]=useState<ReturnType<typeof scoreDisneyParks>|null>(null);
 const [active,setActive]=useState("");
 const [expandedRank,setExpandedRank]=useState("");
 const [error,setError]=useState("");
 function compare(){
  if(children.some(c=>c.age==="")){setError("Choose each child’s age, or remove the child if you’re traveling without kids.");return}
  if(children.some(c=>c.height!==""&&(!Number.isFinite(Number(c.height))||Number(c.height)<12||Number(c.height)>90))){setError("Enter a height between 12 and 90 inches, or leave it blank.");return}
  if(!children.length&&!selected.length){setError("Choose at least one interest to find your match.");return}
  const kids:DisneyChild[]=children.map(c=>({age:Number(c.age),height:c.height?Number(c.height):undefined}));
  const scores=scoreDisneyParks(selected,kids,selected.includes(priority as DisneyInterest)?priority:"");setResult(scores);setExpandedRank("");setActive(scores[0].park.slug);setError("");
  setTimeout(()=>resultsRef.current?.scrollIntoView({behavior:"smooth",block:"start"}),80);
 }
 const change=(i:number,field:"age"|"height",value:string)=>{setChildren(prev=>prev.map((c,j)=>j===i?{...c,[field]:value}:c));setResult(null);setError("")};
 const chosen=result?.find(r=>r.park.slug===active);
 const tied=result?.filter(r=>r.total===result[0].total)??[];
 return <section className={styles.widget} aria-labelledby={uid+"-title"}>
  <div className={styles.banner}>
   <div><p className={styles.kicker}>✦ Your Disney adventure starts here</p><h2 id={uid+"-title"}>Which Disney park is right for your family?</h2><p>Four magical parks. One perfect fit for your crew. Find your match based on what you love and your kids’ ages.</p></div>
   <div className={styles.badge} aria-hidden="true">4<br/><small>PARKS</small></div>
  </div>
  <div className={styles.form}>
   <div className={styles.step}><b>1</b><div><h3>Who’s coming along?</h3><p>Little ones get extra consideration for free play, gentle rides and smaller parks. Traveling without kids? Remove the child.</p></div></div>
   <div className={styles.kids}>{children.map((child,i)=><div className={styles.kid} key={i}><label>Child {i+1} age<select value={child.age} onChange={e=>change(i,"age",e.target.value)}><option value="">Select age</option>{Array.from({length:18},(_,n)=><option key={n} value={n}>{n===0?"Under 1":n===1?"1 year":n+" years"}</option>)}</select></label><label>Height (in., optional)<input type="number" inputMode="numeric" min="12" max="90" placeholder="e.g. 42" value={child.height} onChange={e=>change(i,"height",e.target.value)}/></label><button className={styles.remove} type="button" aria-label={"Remove child "+(i+1)} onClick={()=>{setChildren(prev=>prev.filter((_,j)=>j!==i));setResult(null);setError("")}}>×</button></div>)}</div>
   {children.length<8?<button type="button" className={styles.add} onClick={()=>{setChildren(c=>[...c,{age:"",height:""}]);setResult(null)}}>＋ Add a child</button>:null}
   <div className={styles.step}><b>2</b><div><h3>What does your family love?</h3><p>Choose as many interests as you like. Each interest receives equal weight unless you choose a favorite.</p></div></div>
   <div className={styles.interests}>{disneyInterests.map(([key,icon,label])=><button className={styles.interest} key={key} type="button" aria-pressed={selected.includes(key)} onClick={()=>{setSelected(old=>old.includes(key)?old.filter(x=>x!==key):[...old,key]);if(priority===key)setPriority("");setResult(null);setError("")}}><span aria-hidden="true">{icon}</span>{label}<span className={styles.check} aria-hidden="true">{selected.includes(key)?"✓":"＋"}</span></button>)}</div>
   {selected.length>1?<label className={styles.priority}>What matters most? <small>Optional: give one interest extra weight.</small><select value={selected.includes(priority as DisneyInterest)?priority:""} onChange={e=>{setPriority(e.target.value as DisneyInterest|"");setResult(null)}}><option value="">All selected interests are equally important</option>{disneyInterests.filter(([key])=>selected.includes(key)).map(([key,,label])=><option key={key} value={key}>{label}</option>)}</select></label>:null}
   {error?<p role="alert" className={styles.error}>{error}</p>:null}
   <button type="button" className={styles.submit} onClick={compare}>Find my Disney park <span aria-hidden="true">→</span></button>
   <p className={styles.caption}>Inspired by <Link href="/which-is-the-best-disney-world-park">our family's park comparison</Link> and Disney’s attraction, dining and shopping directories. Your choices stay in this browser session.</p>
  </div>
  {result&&chosen?<div ref={resultsRef} className={styles.results} aria-live="polite">
   <div className={styles.resultHeading}><p className="eyebrow">Your personalized park match</p><h3>{result[0].total===0?"No documented matches for those interests":tied.length>1?"It’s a tie! Explore your top matches.":chosen.park.slug===result[0].park.slug?"Meet your best match!":"Explore "+chosen.park.name}</h3></div>
   <div className={styles.hero}><ParkResultArtwork slug={chosen.park.slug} name={chosen.park.name}/><div><span className={styles.score}>{chosen.total} points</span><h3>{chosen.park.name}</h3><p>{chosen.park.blurb}</p>{chosen.walkPoints>0?<p style={{marginTop:8,color:"#ffdf9a"}}>✓ {walkingLabel(chosen.park.slug)} · +{chosen.walkPoints} younger-child ease points</p>:null}</div></div>
   <div className={styles.price}><p className="eyebrow">Ready to make memories?</p><h4>Compare {chosen.park.name} ticket prices</h4><p>See current admission options for your dates and family. Prices vary by park and date.</p>{chosen.price&&Date.now()<Date.parse(chosen.price.expiresAt)?<p className={styles.caption}><strong>Verified starting admission: ${chosen.price.amount.toFixed(2)} per person.</strong> {chosen.price.description}. {chosen.price.tax} Check current dates and final checkout total.</p>:null}{onPlanPark?<><a className="button" href={pricingTarget} onClick={()=>onPlanPark({slug:chosen.park.slug,childAges:children.map(c=>Number(c.age))})}>Compare {chosen.park.name} tickets in my plan →</a><p className={styles.caption}>Your park and children’s ages carry into Step 3. You can adjust your party there.</p><Link className="text-link" href={"/parks/disney-world?park="+chosen.park.slug+"#tickets"}>Open the full {chosen.park.name} pricing guide</Link></>:<Link className="button" href={"/parks/disney-world?park="+chosen.park.slug+"#tickets"}>See {chosen.park.name} tickets →</Link>}</div>
   <MoreFromUs key={chosen.park.slug} park={chosen.park}/>
   <ParkPrepLinks park={chosen.park.slug} childAges={children.map(c=>Number(c.age))}/>
   <h4 className={styles.rankTitle}>How all four parks scored</h4><p className={styles.caption}>Tap any park to see why it earned its score, including matches and trade-offs. Open another row to compare.</p>
   <div className={styles.ranks}>{result.map((s,i)=>{const open=expandedRank===s.park.slug;const detailId=uid+"-rank-"+s.park.slug;return <div className={styles.rankGroup} key={s.park.slug}><button type="button" className={styles.rank} data-active={active===s.park.slug} aria-expanded={open} aria-controls={detailId} onClick={()=>{setActive(s.park.slug);setExpandedRank(old=>old===s.park.slug?"":s.park.slug)}}><span>{i+1}. {s.park.name}</span><span className={styles.rankScore}>{s.total} pts <span className={styles.rankChevron} aria-hidden="true">{open?"−":"+"}</span></span><i aria-hidden="true" style={{width:(s.total/Math.max(1,result[0].total)*100)+"%"}}/></button><div id={detailId} hidden={!open}>{open?<ParkRankDetails score={s} comparison={result} labels={Object.fromEntries(disneyInterests.map(([key,,label])=>[key,label]))} examples={Object.fromEntries(s.counts.map(({key})=>[key,key==="thrills"?s.park.thrills.map(r=>r.name):key==="walking"||key==="budget"||key==="dining"||key==="shopping"?[]:s.park[key]]))} priority={priority} hasChildren={children.length>0} href={"/parks/disney-world?park="+s.park.slug+"#tickets"} onExplore={()=>resultsRef.current?.scrollIntoView({behavior:"smooth",block:"start"})}/>:null}</div></div>})}</div>
   {result.some(r=>r.playPoints>0)?<div className={styles.price}><p className="eyebrow">For little explorers</p><h4>Free-play ranking</h4><p>We give younger kids more credit for places to move, play and take a break from lines.</p>{[...result].sort((a,b)=>b.playPoints-a.playPoints||b.park.play.length-a.park.play.length).map(r=><p key={r.park.slug}><strong>{r.park.name}</strong> · {r.park.play.length} play &amp; exploration options · +{r.playPoints} age-based points{r.walkPoints?<> · +{r.walkPoints} easier-tour points</>:null}</p>)}</div>:null}
   <details className={styles.method}><summary>See the scoring breakdown</summary>
    <div className={styles.tableWrap}><table><thead><tr><th scope="col">Points earned</th>{result.map(r=><th key={r.park.slug} scope="col">{r.park.name}</th>)}</tr></thead><tbody>{selected.map(k=><tr key={k}><th scope="row">{disneyInterests.find(i=>i[0]===k)?.[2]}</th>{result.map(r=><td key={r.park.slug}><strong>{r.counts.find(c=>c.key===k)?.points??0}</strong><small className={styles.rawCount}>{r.counts.find(c=>c.key===k)?.detail??"—"}</small></td>)}</tr>)}<tr><th scope="row">Ride age fit (0–6)</th>{result.map(r=><td key={r.park.slug}>{r.agePoints}</td>)}</tr><tr><th scope="row">Age-based free play (0–5)</th>{result.map(r=><td key={r.park.slug}>{r.playPoints}</td>)}</tr><tr><th scope="row">Easier walking for younger kids (0–5)</th>{result.map(r=><td key={r.park.slug}>{r.walkPoints}</td>)}</tr><tr><th scope="row">Total</th>{result.map(r=><td key={r.park.slug}><strong>{r.total}</strong></td>)}</tr></tbody></table></div>
    <p>Every selected interest has up to 20 fit points. We divide each park’s documented count by the highest count in that category and multiply by 20 (rounded). If you choose a favorite interest, its score is doubled. The table shows the actual documented activity count or the relevant price/walking evidence, so a larger park cannot win automatically. Thrill rides count major coaster, drop and motion experiences, rather than junior coasters. Dining counts include snack stands and quick service; shopping counts listed stores. Shows count major named stage shows, films, parades and nighttime spectacles, not every roaming performer. Experiences can count in more than one interest.</p>
    <p>Ride age fit gives up to 6 points per child, based on the number of gentle rides (ages 0–5), gentle rides and potential thrills (6–12), or potential thrills (13–17), relative to the park with the most. Free play gets a separate bonus based on each park’s named hands-on play and exploration areas, relative to the most: up to 5 points for under 6, 3 for ages 6–9, 1 for ages 10–12 and 0 for teens. Both bonuses are averaged across the children and rounded. A separate easier-walking bonus adds up to 5 for children under 6 and up to 2 for ages 6–9, based on our editorial assessment of park layout and size; it is not a distance or accessibility guarantee. Optional height filters the age-fit thrill count, not the overall thrill interest, since adults may ride too. Height, temperament and schedules vary.</p>
    <p>When specific interests are selected, age bonuses only apply to parks with at least one matching interest. If lower ticket cost is selected, the least expensive verified comparable one-day admission receives 20 points; others receive points in inverse proportion to their starting price. No price points are awarded when a current single-day option is unverified. Prices are per person, not full family totals, and may include date restrictions or bundled benefits. Less walking uses a 0–4 editorial rating scaled to 20 points, not guaranteed walking distance.</p>
    <p>Planning snapshot checked December 26, 2026. Confirm hours, opening dates, character appearances and <a href="https://disneyworld.disney.go.com/faq/parks/height-requirements/" target="_blank" rel="noopener noreferrer">height requirements</a> before visiting.</p>
    <details className={styles.method}><summary>What counts at each park?</summary>{result.map(({park})=><div key={park.slug}><h4>{park.name}</h4>{disneyInterests.map(([key,,label])=>key==="dining"||key==="shopping"||key==="budget"||key==="walking"?null:<p key={key}><strong>{label}: </strong>{key==="thrills"?park.thrills.map(r=>r.name).join(" · ")||"None":park[key].join(" · ")||"None"}</p>)}</div>)}</details><div className={styles.sources}>{result.map(({park})=><div key={park.slug}><strong>{park.name}</strong> · <a href={"https://disneyworld.disney.go.com/attractions/"+park.slug+"/"} target="_blank" rel="noopener noreferrer">Attractions</a> · <a href={"https://disneyworld.disney.go.com/dining/"+park.slug+"/"} target="_blank" rel="noopener noreferrer">Dining</a> · <a href={"https://disneyworld.disney.go.com/shops/"+park.slug+"/"} target="_blank" rel="noopener noreferrer">Shops</a></div>)}</div>
   </details>
  </div>:null}
 </section>
}
