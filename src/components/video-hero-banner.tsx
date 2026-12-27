"use client";

import { useEffect, useRef, useState } from "react";
import styles from "@/app/work-with-us/partnership-disclosures.module.css";

export function VideoHeroBanner({src,poster}:{src:string;poster:string}){
  const video=useRef<HTMLVideoElement>(null);
  const [playing,setPlaying]=useState(false);
  useEffect(()=>{
    const el=video.current;
    if(!el)return;
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync=()=>{if(motion.matches)el.pause();else void el.play().catch(()=>{});};
    sync();
    motion.addEventListener("change",sync);
    return ()=>motion.removeEventListener("change",sync);
  },[]);
  return <div className={styles.videoHeroMedia}>
    <video ref={video} src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/>
    <div className={styles.videoHeroCaption}><span>Original destination cinematography</span><button type="button" onClick={()=>{const el=video.current;if(!el)return;if(el.paused)void el.play().catch(()=>{});else el.pause();}} aria-label={playing?"Pause background showreel":"Play background showreel"}>{playing?"Pause":"Play"} {playing?"Ⅱ":"▶"}</button></div>
  </div>;
}
