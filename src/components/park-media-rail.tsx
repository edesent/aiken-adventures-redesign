"use client";
import {useRef, useState, useEffect, Children, type ReactNode} from "react";
import styles from "./park-media-carousel.module.css";

export function ParkMediaRail({children,label}:{children:ReactNode;label:string}){
 const rail=useRef<HTMLDivElement>(null);
 const [overflow,setOverflow]=useState(Children.count(children)>1);
 const [edges,setEdges]=useState({first:true,last:false});
 const [progress,setProgress]=useState(0);
 useEffect(()=>{
  const el=rail.current;if(!el)return;
  const sync=()=>{
   const max=Math.max(0,el.scrollWidth-el.clientWidth);
   setOverflow(max>3);
   setEdges({first:el.scrollLeft<3,last:el.scrollLeft>=max-3});
   setProgress(el.scrollWidth?Math.min(100,Math.max(0,(el.scrollLeft+el.clientWidth)/el.scrollWidth*100)):100);
  };
  sync();el.addEventListener("scroll",sync,{passive:true});const resize=new ResizeObserver(sync);resize.observe(el);
  return()=>{el.removeEventListener("scroll",sync);resize.disconnect()};
 },[children]);
 function move(direction:number){
  const el=rail.current;if(!el)return;
  const first=el.firstElementChild,second=el.children[1];
  const step=first&&second?Math.abs(second.getBoundingClientRect().left-first.getBoundingClientRect().left):el.clientWidth;
  el.scrollBy({left:direction*step,behavior:"smooth"});
 }
 return <div className={styles.railWrap}>
 <div className={styles.rail} ref={rail} tabIndex={0} aria-label={label}>{children}</div>
 {overflow&&<div className={styles.controls}>
   <div className={styles.progress}><span>Swipe to see more</span><span className={styles.track} aria-hidden="true"><span style={{width:progress+"%"}}/></span></div>
   <div className={styles.arrows}><button type="button" disabled={edges.first} onClick={()=>move(-1)} aria-label={"Previous "+label}>‹</button><button type="button" disabled={edges.last} onClick={()=>move(1)} aria-label={"Next "+label}>›</button></div>
 </div>}
 </div>;
}
