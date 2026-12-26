"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type ArchivedVideo = {id:string;title:string;showSlug:string;showTitle:string;thumbnail:string};

function pick(length:number,count:number) {
  const order=Array.from({length},(_,i)=>i);
  for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
  return order.slice(0,count);
}

export function CompactVideoArchive({videos}:{videos:ArchivedVideo[]}) {
  const count=Math.min(5,videos.length);
  const [indices,setIndices]=useState(()=>Array.from({length:count},(_,i)=>i));
  useEffect(()=>{
    const refresh=()=>setIndices(pick(videos.length,count));
    const first=window.setTimeout(refresh,0);
    const pageshow=(event:PageTransitionEvent)=>{if(event.persisted)refresh();};
    window.addEventListener("pageshow",pageshow);
    return()=>{window.clearTimeout(first);window.removeEventListener("pageshow",pageshow);};
  },[videos.length,count]);
  if(!count)return null;
  return <div className="compact-archive-roll compact-video-archive" aria-labelledby="compact-videos-heading">
    <div className="section-heading split">
      <div><p className="eyebrow">Discover something different</p><h3 id="compact-videos-heading">From our video archives</h3></div>
      <Link href="/videos#binge-by-shows-heading" className="text-link">Explore every show</Link>
    </div>
    <ul className="compact-archive-list">
      {indices.map(i=>{const video=videos[i];return video?<li key={video.id}><Link href={`/videos#${video.showSlug}-${video.id}`} aria-label={`Browse video: ${video.title}`}>
        <span className="compact-archive-thumbnail compact-video-thumb">
          <img src={video.thumbnail} alt="" loading="lazy" decoding="async" />
          <span className="compact-video-play" aria-hidden="true">▶</span>
        </span>
        <span>{video.title}<small className="compact-video-show">{video.showTitle}</small></span>
        <span aria-hidden="true" className="compact-archive-arrow">→</span>
      </Link></li>:null})}
    </ul>
  </div>;
}
