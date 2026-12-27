"use client";
import type {ReactNode} from "react";
import styles from "./tool-section.module.css";
import "./planner-flat.css";

/** Open a hidden step without remounting its form or discarding prior answers. */
export function revealToolSection(id:string,closeId?:string){
 const panel=document.getElementById(id);
 if(!(panel instanceof HTMLDetailsElement))return;
 const previous=closeId?document.getElementById(closeId):null;
 if(previous instanceof HTMLDetailsElement&&previous!==panel)previous.open=false;
 panel.open=true;
 requestAnimationFrame(()=>{panel.querySelector("summary")?.focus({preventScroll:true});panel.scrollIntoView({block:"start",behavior:"auto"})});
}
export function ToolSection({id,title,hint,number,initialOpen=false,children,nextId,nextLabel="Continue"}:{id?:string;title:string;hint?:string;number?:number;initialOpen?:boolean;children:ReactNode;nextId?:string;nextLabel?:string}){
 return <details id={id} className={styles.panel} open={initialOpen||undefined}>
  <summary className={styles.summary}>{number!==undefined?<span className={styles.number} aria-hidden="true">{number}</span>:null}<span className={styles.copy}><span className={styles.title}>{title}</span>{hint?<span className={styles.hint}>{hint}</span>:null}</span><span className={styles.icon} aria-hidden="true"/></summary>
  <div className={styles.body}>{children}{nextId?<button type="button" className={styles.continue} onClick={()=>revealToolSection(nextId,id)}>{nextLabel} <span aria-hidden="true">→</span></button>:null}</div>
 </details>
}
