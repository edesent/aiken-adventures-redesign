"use client";

import { useEffect, useRef, useState } from "react";
import type { PortfolioPhoto } from "@/lib/brand-services";

export function PortfolioSlider({photos,label}: {photos: PortfolioPhoto[]; label: string}) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const go = (index: number) => {
    if (!track.current || !photos.length) return;
    const target = (index + photos.length) % photos.length;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current.scrollTo({left: target * track.current.clientWidth, behavior: reduced ? "auto" : "smooth"});
    setCurrent(target);
  };
  useEffect(() => {
    if (!playing || paused || photos.length < 2) return;
    const id = window.setTimeout(() => {
      if (!track.current) return;
      const target = (current + 1) % photos.length;
      track.current.scrollTo({left:target * track.current.clientWidth,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
      setCurrent(target);
    },6000);
    return () => window.clearTimeout(id);
  },[playing,paused,current,photos.length]);
  if (!photos.length) return null;
  return <div role="region" aria-roledescription="carousel" aria-label={label} onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocusCapture={()=>setPaused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setPaused(false);}} style={{background:"#fff",borderRadius:20,overflow:"hidden",boxShadow:"0 10px 35px #173f5412"}}>
    <div ref={track} tabIndex={0} aria-label={photos.length>1?"Swipe or use arrow keys to see more photographs":"Campaign photograph"} onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();go(current+(e.key==="ArrowRight"?1:-1));}}} onScroll={()=>{if(track.current?.clientWidth)setCurrent(Math.round(track.current.scrollLeft/track.current.clientWidth));}} style={{display:"flex",overflowX:"auto",scrollSnapType:"x mandatory",scrollbarWidth:"none"}}>
      {photos.map((photo,index)=><figure key={photo.src} aria-label={`${index+1} of ${photos.length}`} style={{margin:0,flex:"0 0 100%",scrollSnapAlign:"start",minWidth:0}}>
        <div style={{aspectRatio:"4/3",background:"#f4eee3",position:"relative",overflow:"hidden"}}>
          <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading={index===0?"eager":"lazy"} decoding="async" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"contain"}}/>
        </div>
        <figcaption style={{padding:"16px 18px",minHeight:"4.8em",color:"#173f54",fontSize:".95rem"}}>{photo.caption}</figcaption>
      </figure>)}
    </div>
    {photos.length>1?<div style={{display:"flex",alignItems:"center",justifyContent:"center",flexWrap:"wrap",gap:10,padding:"0 14px 16px"}}>
      <button type="button" className="button" aria-label="Previous photograph" onClick={()=>go(current-1)}>←</button>
      <span aria-live={playing?"off":"polite"}>{Math.min(current+1,photos.length)} / {photos.length}</span>
      <button type="button" className="button" aria-label="Next photograph" onClick={()=>go(current+1)}>→</button>
      <button type="button" className="button" onClick={()=>setPlaying(v=>!v)} aria-label={playing?"Pause slideshow":"Play slideshow"}>{playing?"Pause":"Play"}</button>
    </div>:null}
  </div>;
}
