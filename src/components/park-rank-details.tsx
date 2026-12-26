import Link from "next/link";
import styles from "./disney-park-matcher.module.css";

type FitCount={key:string;count:number;points:number;detail:string};
type Score={park:{slug:string;name:string;play:string[]};counts:FitCount[];agePoints:number;playPoints:number;walkPoints:number;ageDetails:{age:number;count:number;heightProvided:boolean}[];total:number};

export function ParkRankDetails({score,labels,priority,hasChildren,href,walkingDescription}:{score:Score;labels:Record<string,string>;priority:string;hasChildren:boolean;href:string;walkingDescription:string}){
 return <div className={styles.rankDetail}>
  <p className={styles.scoreEyebrow}>Your family's match</p>
  <h4>Why {score.park.name} scored {score.total} points</h4>
  <div className={styles.scoreLines}>
   {score.counts.map(c=><div key={c.key} className={styles.scoreLine}>
     <div><strong>{labels[c.key]??c.key}{priority===c.key?" ★":""}</strong><small>
       {c.key==="budget"||c.key==="walking"?c.detail:c.count===0?"None documented":`${c.count} documented option${c.count===1?"":"s"}`}
       {priority===c.key?" · favorite interest (double points)":""}
     </small>{c.points===0?<small className={styles.lowScore}>No fit points awarded</small>:null}</div>
     <b>{c.points} pts</b>
   </div>)}
   {hasChildren?<><div className={styles.scoreLine}><div><strong>Ride and activity fit for your children</strong>{score.ageDetails.map((child,i)=><small key={i}>Child {i+1} ({child.age===0?"under 1":`age ${child.age}`}): {child.count} potential age-fit rides or activities{child.heightProvided&&child.age>=6?" (entered height considered for thrills)":""}</small>)}<small>Check height, supervision and suitability on the day.</small></div><b>+{score.agePoints}</b></div>
   <div className={styles.scoreLine}><div><strong>Age-based free play</strong><small>{score.park.play.length} documented play or exploration options</small></div><b>+{score.playPoints}</b></div>
   <div className={styles.scoreLine}><div><strong>Walking ease for younger children</strong><small>{walkingDescription} · editorial estimate</small></div><b>+{score.walkPoints}</b></div></>:null}
   <div className={styles.scoreTotal}><strong>Total match score</strong><strong>{score.total} pts</strong></div>
  </div>
  <p className={styles.caption}>These are documented counts, not a complete inventory. Scores reflect your preferences and are not general park ratings.</p>
  <Link className={styles.learnPark} href={href}>Learn more about {score.park.name} →</Link>
 </div>;
}
