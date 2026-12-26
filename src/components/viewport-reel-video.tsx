"use client";
import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

type Props = {
  src:string; poster:string; title:string; width:number; height:number;
  style:CSSProperties; autoPlayOnView?:boolean; autoPlayOnLoad?:boolean; soundAvailable?:boolean;
};

/** Play only silent, locally hosted portfolio video when it is in view. */
export function ViewportReelVideo({src,poster,title,width,height,style,autoPlayOnView=false,autoPlayOnLoad=false,soundAvailable=false}:Props){
  const videoRef=useRef<HTMLVideoElement>(null);
  useEffect(()=>{
    const video=videoRef.current;
    if(!video||soundAvailable)return;
    if(autoPlayOnLoad){
      const reduce=window.matchMedia("(prefers-reduced-motion: reduce)");
      const saveData=(navigator as Navigator&{connection?:{saveData?:boolean}}).connection?.saveData;
      if(reduce.matches||saveData){video.pause();return;}
      video.muted=true;video.play().catch(()=>{/* Autoplay may be limited by browser settings. */});
      return;
    }
    if(!autoPlayOnView||typeof IntersectionObserver==="undefined")return;
    const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection=(navigator as Navigator&{connection?:{saveData?:boolean}}).connection;
    let inView=false;
    let explicitlyPaused=false;
    const sync=()=>{
      const shouldPlay=inView&&!document.hidden&&!reduceMotion.matches&&!connection?.saveData&&!explicitlyPaused&&!video.ended;
      if(shouldPlay){
        video.muted=true;
        if(video.paused)video.play().catch(()=>{/* Native controls remain available. */});
      }else if(!video.paused)video.pause();
    };
    const paused=()=>{
      if(inView&&!document.hidden&&!reduceMotion.matches&&!video.ended)explicitlyPaused=true;
    };
    const played=()=>{explicitlyPaused=false;};
    const observer=new IntersectionObserver(([entry])=>{
      inView=entry.isIntersecting&&entry.intersectionRatio>=0.45;
      sync();
    },{threshold:[0,0.45]});
    observer.observe(video);
    video.addEventListener("pause",paused);
    video.addEventListener("play",played);
    document.addEventListener("visibilitychange",sync);
    reduceMotion.addEventListener("change",sync);
    return ()=>{
      observer.disconnect();
      video.removeEventListener("pause",paused);
      video.removeEventListener("play",played);
      document.removeEventListener("visibilitychange",sync);
      reduceMotion.removeEventListener("change",sync);
    };
  },[src,autoPlayOnView,autoPlayOnLoad,soundAvailable]);
  return <video ref={videoRef} controls muted={!soundAvailable} playsInline autoPlay={autoPlayOnLoad&&!soundAvailable} loop={autoPlayOnLoad&&!soundAvailable} preload={autoPlayOnLoad?"metadata":"none"} poster={poster} src={src} aria-label={title} width={width} height={height} style={style}/>;
}
