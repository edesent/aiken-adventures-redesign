"use client";
import {useEffect,useState} from "react";

export function HomeRailControls({targetId,label}:{targetId:string;label:string}){
  const [state,setState]=useState({index:1,end:1,count:0,previous:false,next:false});
  useEffect(()=>{
    const rail=document.getElementById(targetId);
    if(!rail)return;
    const sync=()=>{
      const items=Array.from(rail.children) as HTMLElement[];
      if(!items.length)return;
      const first=items[0].offsetLeft;
      let nearest=0;let distance=Infinity;
      items.forEach((item,i)=>{const d=Math.abs(item.offsetLeft-first-rail.scrollLeft);if(d<distance){distance=d;nearest=i;}});
      const max=Math.max(0,rail.scrollWidth-rail.clientWidth);
      const end=items.reduce((last,item,i)=>item.offsetLeft-first<rail.scrollLeft+rail.clientWidth-item.clientWidth*.5?i+1:last,nearest+1);
      setState({index:nearest+1,end,count:items.length,previous:rail.scrollLeft>5,next:rail.scrollLeft<max-5});
    };
    sync();rail.addEventListener("scroll",sync,{passive:true});
    const observer=new ResizeObserver(sync);observer.observe(rail);
    return ()=>{rail.removeEventListener("scroll",sync);observer.disconnect()};
  },[targetId]);
  function move(direction:number){
    const rail=document.getElementById(targetId);
    if(!rail)return;
    const first=rail.children[0] as HTMLElement|undefined, second=rail.children[1] as HTMLElement|undefined;
    const step=first&&second?Math.abs(second.offsetLeft-first.offsetLeft):rail.clientWidth;
    rail.scrollBy({left:direction*step,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
  }
  return <div className="home-rail-controls" aria-label={label}>
    <div className="home-rail-progress"><span>Explore more</span><div className="home-rail-track" aria-hidden="true"><span style={{width:state.count?Math.max(8,Math.min(100,(state.end/state.count)*100))+"%":"8%"}}/></div><small>{state.count?String(state.index).padStart(2,"0")+(state.end>state.index?"–"+String(state.end).padStart(2,"0"):"")+" / "+String(state.count).padStart(2,"0"):""}</small></div>
    <div className="home-rail-arrows"><button type="button" aria-controls={targetId} aria-label={"Previous "+label} disabled={!state.previous} onClick={()=>move(-1)}>‹</button><button type="button" aria-controls={targetId} aria-label={"Next "+label} disabled={!state.next} onClick={()=>move(1)}>›</button></div>
  </div>;
}
