"use client";
import Image from "next/image";
import {useEffect,useState} from "react";
export function RotatingCardPhoto({card,photos}:{card:string;photos:readonly string[]}){
  const [src,setSrc]=useState(photos[0]);
  useEffect(()=>{
    const key="aiken-home-photo-"+card;
    function rotate(){
      let previous:string|null=null;
      try{previous=sessionStorage.getItem(key);}catch{}
      const choices=photos.filter(photo=>photo!==previous);
      const pool=choices.length?choices:photos;
      if(!pool.length)return;
      const chosen=pool[Math.floor(Math.random()*pool.length)];
      setSrc(chosen);
      try{sessionStorage.setItem(key,chosen);}catch{}
    }
    rotate();
    const restored=(event:PageTransitionEvent)=>{if(event.persisted)rotate();};
    window.addEventListener("pageshow",restored);
    return ()=>window.removeEventListener("pageshow",restored);
  },[card,photos]);
  return <Image src={src} alt="" fill loading="lazy" sizes="(max-width: 850px) 92vw, 550px" style={src.endsWith("/peppa-splash.webp")?{objectPosition:"50% 25%"}:undefined} onError={()=>{if(src!==photos[0])setSrc(photos[0]);}}/>;
}
