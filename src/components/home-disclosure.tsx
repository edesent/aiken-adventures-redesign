"use client";
import {useEffect,useRef,useState,type ReactNode} from "react";
import "./home-disclosure.css";
type Props={id:string;eyebrow:string;title:string;description:string;action:string;media:ReactNode;children:ReactNode;theme:"pricing"|"planner"|"videos"|"articles";aliases?:string[];initiallyOpen?:boolean};
export function HomeDisclosure({id,eyebrow,title,description,action,media,children,theme,aliases=[],initiallyOpen=false}:Props){
 const details=useRef<HTMLDetailsElement>(null);
 const [open,setOpen]=useState(initiallyOpen);
 const anchorKeys=[id,...aliases].join("|");
 useEffect(()=>{
   const matches=(hash:string)=>anchorKeys.split("|").includes(hash.replace(/^#/,""));
   const reveal=(hash:string)=>{
     const element=details.current;
     if(!element||!matches(hash))return;
     const wasOpen=element.open;
     element.open=true;
     if(!wasOpen||hash.replace(/^#/,"")===id)requestAnimationFrame(()=>element.scrollIntoView({block:"start",behavior:"auto"}));
   };
   const followHash=()=>reveal(window.location.hash);
   const click=(event:MouseEvent)=>{
     if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
     const target=event.target instanceof Element?event.target.closest("a[href]"):null;
     if(!target)return;
     const href=target.getAttribute("href")??"";
     if(href.startsWith("#")&&matches(href))reveal(href);
   };
   followHash();
   window.addEventListener("hashchange",followHash);
   document.addEventListener("click",click,true);
   return ()=>{window.removeEventListener("hashchange",followHash);document.removeEventListener("click",click,true);};
 },[anchorKeys,id]);
 return <details ref={details} id={id} open={open} className={"home-expand home-expand-"+theme} onToggle={(event)=>{if(event.target!==event.currentTarget)return;const panel=event.currentTarget;setOpen(panel.open);if(panel.open)requestAnimationFrame(()=>{if(panel.open)panel.scrollIntoView({block:"start",behavior:"auto"});});}}>
   <summary className="home-expand-summary">
     <span className="home-expand-image" aria-hidden="true">{media}</span>
     <span className="home-expand-copy">
       <span className="home-expand-kicker">{eyebrow}</span>
       <span className="home-expand-title">{title}</span>
       <span className="home-expand-description">{description}</span>
     </span>
     <span className="home-expand-action"><span className="home-expand-label"><span className="home-expand-open-label">{action}</span><span className="home-expand-close-label">Show less</span></span><span className="home-expand-icon" aria-hidden="true"><span className="home-expand-plus">+</span><span className="home-expand-minus">−</span></span></span>
   </summary>
   <div className="home-expand-body">{children}<div className="home-expand-end"><button type="button" className="home-expand-bottom-close" onClick={()=>{const panel=details.current;if(!panel)return;panel.open=false;setOpen(false);panel.querySelector("summary")?.focus({preventScroll:true});panel.scrollIntoView({block:"start",behavior:"auto"});}}>Show less <span aria-hidden="true">−</span></button></div></div>
 </details>
}
