"use client";
import {useEffect,useRef,type ReactNode} from "react";
import styles from "./article-explorer.module.css";

export type ExplorerSection={id:string;title:string;preview:string;image?:string;body:ReactNode};
export function ArticleExplorer({sections,excerpt,lead}:{sections:ExplorerSection[];excerpt?:string;lead?:ReactNode}){
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const reveal=()=>{if(!root.current||!window.location.hash)return;let target:HTMLElement|null=null;try{target=document.getElementById(decodeURIComponent(window.location.hash.slice(1)))}catch{return}if(!target||!root.current.contains(target))return;let detail=target.closest("details");if(detail&&!detail.open){detail.open=true;requestAnimationFrame(()=>target?.scrollIntoView({block:"start"}))}};
  reveal();window.addEventListener("hashchange",reveal);return()=>window.removeEventListener("hashchange",reveal)
 },[]);
 const setAll=(open:boolean)=>{root.current?.querySelectorAll<HTMLDetailsElement>("[data-article-section]").forEach(d=>{d.open=open})};
 return <div className={styles.explorer} ref={root}>
  {lead?<div className={styles.lead}>{lead}</div>:null}
  {sections.length?<div className={styles.intro}><p className={styles.kicker}>YOUR ADVENTURE, YOUR WAY</p><h2>Explore what interests you</h2>{excerpt?<p>{excerpt}</p>:null}<p className={styles.hint}>Tap a photo or heading for the full story and travel tips.</p><div className={styles.controls}><button type="button" onClick={()=>setAll(true)}>Expand all</button><button type="button" onClick={()=>setAll(false)}>Collapse all</button></div></div>:null>
  <div className={styles.cards}>{sections.map(s=><details className={styles.card} data-article-section key={s.id} id={s.id}><summary className={styles.summary}>
   {s.image?<img src={s.image} alt="" className={styles.image} loading="lazy" decoding="async" onError={event=>{event.currentTarget.style.display="none"}}/>:null}
   <div className={styles.heading}><h2>{s.title}</h2>{s.preview?<p>{s.preview}</p>:null}<span className={styles.openHint}>Explore details</span></div><span className={styles.toggle} aria-hidden="true"></span>
  </summary><div className={styles.body}>{s.body}</div></details>)}</div>
 </div>
}
