"use client";

import {useState} from "react";

type Preview={src:string;label:string;alt:string};
export function SocialPostPreview({preview,href,platform,format,fallbackSrc}:{preview?:Preview;href:string;platform:string;format:string;fallbackSrc?:string}){
  const [failed,setFailed]=useState(false);
  const [fallbackFailed,setFallbackFailed]=useState(false);
  const src=failed?(fallbackFailed?undefined:fallbackSrc):preview?.src;
  const isVideo=/reel|video|short/i.test(format);
  const label=failed?"Related campaign imagery":preview?.label??"Original social post";
  return <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open the original ${platform} ${format}`} style={{display:"block",textDecoration:"none"}}>
    <div style={{position:"relative",aspectRatio:"16/9",borderRadius:14,overflow:"hidden",background:"#163e54",display:"grid",placeItems:"center"}}>
      {src?<img src={src} alt={failed?"Related original campaign imagery":preview?.alt??""} loading="lazy" decoding="async" width={480} height={270} onError={()=>failed?setFallbackFailed(true):setFailed(true)} style={{width:"100%",height:"100%",position:"absolute",inset:0,objectFit:src.includes("i.ytimg.com")?"contain":"cover"}}/>:<span style={{fontWeight:800,color:"#fff",textAlign:"center",padding:14}}>{platform} · {format}</span>}
      <span className="content-kind content-kind-video" style={{position:"absolute",left:10,bottom:10}}>{isVideo?"▶":"↗"} {platform} {isVideo?"VIDEO":"POST"}</span>
      {isVideo&&src?<span aria-hidden="true" className="vcard-play"/>:null}
    </div>
    {src?<span style={{fontSize:".8rem",fontWeight:600,color:"#4b6271",display:"block",margin:"7px 2px 2px"}}>{label}</span>:null}
  </a>;
}
