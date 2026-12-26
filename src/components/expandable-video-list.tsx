"use client";

import { useState } from "react";
import { VideoCard } from "@/components/video-card";

type ListVideo = {id:string; title:string; meta?:string; anchorId?:string};

/** Start with a short preview and reveal more in small batches. */
export function ExpandableVideoList({videos,previewCount=4,batchSize=5}:{videos:ListVideo[];previewCount?:number;batchSize?:number}) {
  const [shown,setShown]=useState(previewCount);
  if(!videos.length)return null;
  const remaining=Math.max(0,videos.length-shown);
  return <>
    <div className="latest-video-list">
      {videos.slice(0,shown).map(video=><VideoCard key={video.id} id={video.id} title={video.title} meta={video.meta} variant="list" anchorId={video.anchorId}/>)}
    </div>
    {remaining>0||shown>previewCount?<div className="video-collection-controls">
      {remaining>0?<button type="button" className="video-collection-more" onClick={()=>setShown(count=>count+batchSize)}>See {Math.min(remaining,batchSize)} more {remaining===1?"video":"videos"} <span aria-hidden="true">↓</span></button>:null}
      {shown>previewCount?<button type="button" className="video-collection-less" onClick={()=>setShown(previewCount)}>Show fewer videos ↑</button>:null}
    </div>:null}
  </>;
}