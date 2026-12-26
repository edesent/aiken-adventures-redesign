"use client";
import {useRef, useState, useEffect, Children, type ReactNode} from "react";
import styles from "./park-media-carousel.module.css";

export function ParkMediaRail({children,label}:{children:ReactNode;label:string}){
 const rail=useRef<HTMLDivElement>(null);
 const [overflow,setOverflow]=useState(Children.count(children)>1);
 const [edges,setEdges]=useState({first:true,last:false});
 useEffect(()=>{const el=rail.current;if(!el)return;const sync=()=>{setOverflow(el.scrollWidth>el.clientWidth+3);setEdges({first:el.scrollLeft<3,last:el.scrollLeft+el.clientWidth>=el.scrollWidth-3});};sync();el.addEventListener("scroll",sync,{passive:true});const resize=new ResizeObserver(sync);resize.observe(el);return()=>{el.removeEventListener("scroll",sync);resize.disconnect()};},[children]);
 function move(direction:number){const el=rail.current;if(!el)return;const first=el.firstElementChild;const step=first?first.getBoundingClientRect().width+16:el.clientWidth;el.scrollBy({left:direction*step,behavior:"smooth"});}
 return <div className={styles.railWrap}>
 {overflow&&<div className={styles.controls}><span>Swipe to see more</span><div><button type="button" disabled={edges.first} onClick={()=>move(-1)} aria-label={"Previous "+label}>‹</button><button type="button" disabled={edges.last} onClick={()=>move(1)} aria-label={"Next "+label}>›</button></div></div>}
 <div className={styles.rail} ref={rail} tabIndex={0} aria-label={label}>{children}</div>
 </div>;
}
