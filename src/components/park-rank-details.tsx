import Link from "next/link";
import styles from "./disney-park-matcher.module.css";

type FitCount={key:string;count:number;points:number;detail:string};
type Score={park:{slug:string;name:string};counts:FitCount[];agePoints:number;playPoints:number;walkPoints:number;total:number};

export function ParkRankDetails({score,comparison,labels,examples,priority,hasChildren,href,onExplore}:{score:Score;comparison:Score[];labels:Record<string,string>;examples:Record<string,string[]>;priority:string;hasChildren:boolean;href:string;onExplore:()=>void}){
 const criteria=score.counts.map(c=>({...c,label:labels[c.key]??c.key,best:Math.max(0,...comparison.map(r=>r.counts.find(x=>x.key===c.key)?.points??0))}));
 const strengths=criteria.filter(c=>c.points>0&&c.points===c.best);
 const tradeoffs=criteria.filter(c=>c.points<c.best||c.points===0);
 const bonuses=[{label:"Ride fit for your children’s ages",points:score.agePoints,best:Math.max(0,...comparison.map(r=>r.agePoints))},{label:"Age-based free play",points:score.playPoints,best:Math.max(0,...comparison.map(r=>r.playPoints))},{label:"Easier walking for younger children",points:score.walkPoints,best:Math.max(0,...comparison.map(r=>r.walkPoints))}];
 return <div className={styles.rankDetail}>
  <p className={styles.scoreEyebrow}>Your choices, explained</p>
  <h4>Why {score.park.name} earned {score.total} points</h4>
  {strengths.length?<p className={styles.strength}><strong>Best matches:</strong> {strengths.map(c=>c.label).join(" · ")}</p>:criteria.some(c=>c.points>0)?<p className={styles.strength}><strong>Matches your family:</strong> {criteria.filter(c=>c.points>0).map(c=>c.label).join(" · ")}</p>:hasChildren&&score.total>0?<p className={styles.strength}><strong>Matches your family:</strong> earned age-based fit points.</p>:null}
  {tradeoffs.length?<p className={styles.tradeoff}><strong>Trade-offs:</strong> {tradeoffs.map(c=>c.label).join(" · ")} earned fewer or no points. These are matches to your choices, not general quality ratings.</p>:null}
  <div className={styles.scoreLines}>
   {criteria.map(c=>{const list=examples[c.key]??[];return <div key={c.key} className={styles.scoreLine}>
     <div><strong>{c.label}{priority===c.key?" ★":""}</strong><small>{c.detail}{priority===c.key?" · favorite interest, doubled":""}</small>
     {list.length?<small>{list.slice(0,3).join(" · ")}{list.length>3?` · +${list.length-3} more documented`:""}</small>:null}
     <small className={c.points===0?styles.lowScore:undefined}>{c.points===0?(c.key==="budget"?"No comparable current price points":"No fit points awarded"):c.points===c.best?"Highest score in this comparison":`Best score for this interest: ${c.best} pts`}</small></div>
     <b>{c.points} pts</b>
   </div>})}
   {hasChildren?bonuses.map(b=><div className={styles.scoreLine} key={b.label}><div><strong>{b.label}</strong><small>{b.points===0?"No bonus awarded":`Best family-fit bonus: ${b.best} pts`}</small></div><b>+{b.points}</b></div>):null}
   <div className={styles.scoreTotal}><strong>Total match score</strong><strong>{score.total} pts</strong></div>
  </div>
  <p className={styles.caption}>Documented minimums, not a complete attraction inventory. A zero does not mean a park has no worthwhile activities. Check operating dates and restrictions before visiting.</p>
  <div className={styles.scoreActions}><Link className="button" href={href}>Compare {score.park.name} tickets →</Link><button className="button reverse" type="button" onClick={onExplore}>See photos, videos & family guides ↑</button></div>
 </div>;
}
