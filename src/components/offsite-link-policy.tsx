"use client";

import {useEffect} from "react";

/** Keep normal site navigation in place and open off-site resources separately,
 * including imported article HTML and links revealed by expandable sections. */
export function OffsiteLinkPolicy(){
 useEffect(()=>{
  const siteHosts=new Set(["aikenadventures.com","www.aikenadventures.com",window.location.hostname.toLowerCase()]);
  const apply=(anchor:HTMLAnchorElement)=>{
   const href=anchor.getAttribute("href");
   if(!href||anchor.hasAttribute("download"))return;
   let url:URL;
   try{url=new URL(href,window.location.href)}catch{return}
   if(url.protocol!=="https:"&&url.protocol!=="http:")return;
   if(siteHosts.has(url.hostname.toLowerCase())){
    if(anchor.target==="_blank")anchor.removeAttribute("target");
    return;
   }
   if(anchor.target!=="_blank")anchor.target="_blank";
   const rel=new Set(anchor.rel.split(/\s+/).filter(Boolean));
   rel.delete("opener");rel.add("noopener");
   const safeRel=[...rel].join(" ");
   if(anchor.rel!==safeRel)anchor.rel=safeRel;
  };
  const scan=(root:ParentNode)=>{if(root instanceof HTMLAnchorElement)apply(root);root.querySelectorAll<HTMLAnchorElement>("a[href]").forEach(apply)};
  scan(document.body);
  const observer=new MutationObserver(records=>{for(const record of records){if(record.type==="attributes"&&record.target instanceof HTMLAnchorElement){apply(record.target)} else for(const node of record.addedNodes)if(node instanceof Element)scan(node)}});
  observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["href"]});
  const onClick=(event:MouseEvent)=>{if(event.target instanceof Element){const anchor=event.target.closest("a[href]");if(anchor instanceof HTMLAnchorElement)apply(anchor)}};
  document.addEventListener("click",onClick,true);
  return()=>{observer.disconnect();document.removeEventListener("click",onClick,true)};
 },[]);
 return null;
}
