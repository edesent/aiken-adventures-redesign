"use client";
import {useRef, type ReactNode} from "react";
import styles from "./park-media-carousel.module.css";

export function ParkMediaRail({children,label}:{children:ReactNode;label:string}){
 const rail=useRef<HTMLDivElement>(null);
 function move(direction:number){const el=rail.current;if(!el)return;const first=el.firstElementChild;const step=first?first.getBoundingClientRect().width+16:el.clientWidth;el.scrollBy({left:direction*step,behavior:"smooth"});}
 return <div className={styles.railWrap}>
 <div className={styles.controls}><span>Swipe to see more</span><div><button type="button" onClick={()=>move(-1)} aria-label={"Previous "+label}>‹</button><button type="button" onClick={()=>move(1)} aria-label={"Next "+label}>›</button></div></div>
 <div className={styles.rail} ref={rail} tabIndex={0} aria-label={label}>{children}</div>
 </div>;
}
