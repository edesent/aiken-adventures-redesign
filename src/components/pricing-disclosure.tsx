"use client";
import {useEffect,useRef,type ReactNode} from "react";
import styles from "./pricing-disclosure.module.css";

/** Native disclosure: keeps the full advice in the page, and opens deep-linked sections. */
export function PricingDisclosure({title,eyebrow,hint,children,id,className="",level=2,initialOpen=false}:{title:string;eyebrow?:string;hint?:string;children:ReactNode;id?:string;className?:string;level?:2|3;initialOpen?:boolean}){
 const ref=useRef<HTMLDetailsElement>(null);
 useEffect(()=>{
   const reveal=()=>{
     const el=ref.current;if(!el||!window.location.hash)return;
     let target:HTMLElement|null=null;
     try{target=document.getElementById(decodeURIComponent(window.location.hash.slice(1)))}catch{return}
     if(target&&el.contains(target)&&!el.open){
       el.open=true;
       requestAnimationFrame(()=>target?.scrollIntoView({block:"start"}));
     }
   };
   reveal();window.addEventListener("hashchange",reveal);
   return()=>window.removeEventListener("hashchange",reveal);
 },[]);
 const Heading=level===3?"h3":"h2";
 return <details ref={ref} id={id} className={`${styles.disclosure} ${className}`} open={initialOpen||undefined}>
   <summary className={styles.summary}>
     <div className={styles.text}>
       {eyebrow?<span className={styles.eyebrow}>{eyebrow}</span>:null}
       <Heading className={styles.heading}>{title}</Heading>
       {hint?<span className={styles.hint}>{hint}</span>:null}
     </div>
     <span className={styles.icon} aria-hidden="true"/>
   </summary>
   <div className={styles.body}>{children}</div>
 </details>;
}
