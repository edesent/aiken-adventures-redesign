"use client";

import {useMemo,useState} from "react";
import {VideoCard} from "@/components/video-card";
import type {PlaylistEntry} from "@/lib/park-playlists";

export function PlaylistGallery({videos,playlistId}: {videos:PlaylistEntry[];playlistId:string}) {
  const [query,setQuery]=useState("");
  const shown=useMemo(()=>videos.filter(video=>video.title.toLowerCase().includes(query.trim().toLowerCase())),[videos,query]);
  return <div>
    <p style={{margin:"10px 0 18px"}}>Choose any video to watch. Browse all {videos.length} videos in this playlist.</p>
    {videos.length>8?<label style={{display:"block",marginBottom:18}}>
      <span style={{display:"block",fontWeight:700,marginBottom:5}}>Find a video by topic</span>
      <input type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Try toddler, food, rides…" style={{maxWidth:420,width:"100%",border:"1px solid var(--line)",borderRadius:10,padding:"12px 14px",font:"inherit",color:"var(--ink)",background:"var(--paper)"}} />
      <span aria-live="polite" style={{display:"block",fontSize:14,color:"var(--muted)",marginTop:7}}>{shown.length} of {videos.length} videos</span>
    </label>:null}
    <div className="video-grid">
      {shown.map(video=>video.creator.toLowerCase().replace(/\s+/g,"")==="aikenadventures"
        ? <VideoCard key={video.id} id={video.id} title={video.title}/>
        : <article className="vcard vcard-card" key={video.id}>
            <a href={`https://www.youtube.com/watch?v=${video.id}&list=${playlistId}`} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${video.title} by ${video.creator} on YouTube`}>
              <div className="vcard-frame"><img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" style={{width:"100%",height:"100%",objectFit:"cover"}} /></div>
              <div className="vcard-body"><h3>{video.title}</h3><p>Video by {video.creator}</p></div>
            </a>
          </article>
      )}
    </div>
    {shown.length===0?<p>No matching video. Try a different search.</p>:null}
    <p style={{marginTop:24}}><a className="text-link" href={`https://www.youtube.com/playlist?list=${playlistId}`} target="_blank" rel="noopener noreferrer">Open the complete playlist on YouTube</a></p>
  </div>;
}
