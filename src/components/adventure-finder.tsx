"use client";
import {useState} from "react";
import Link from "next/link";
import {VideoCard} from "@/components/video-card";
import {FLORIDA_PATH} from "@/lib/florida-shape";
import type {AdventureItem,AdventureInterest} from "@/lib/adventure-index";
import type {RegionKey} from "@/lib/places";
type Region={key:RegionKey;label:string;x?:number;y?:number;count:number};
const interests:{key:"any"|AdventureInterest;label:string}[]=[{key:"any",label:"Anything fun"},{key:"city",label:"Cities & day trips"},{key:"theme",label:"Theme parks & attractions"},{key:"beach",label:"Beaches"},{key:"waterpark",label:"Water parks"},{key:"springs",label:"Florida springs"},{key:"water",label:"Beaches & water adventures"},{key:"gardens",label:"Botanical gardens"},{key:"zoos",label:"Zoos & aquariums"},{key:"nature",label:"Nature & wildlife"},{key:"history",label:"Museums & history"},{key:"food",label:"Food & restaurants"}];
export function AdventureFinder({entries,regions}:{entries:AdventureItem[];regions:Region[]}){
 const [region,setRegion]=useState<"any"|RegionKey>("any");
 const [interest,setInterest]=useState<"any"|AdventureInterest>("any");
 const [age,setAge]=useState("any");
 const [budget,setBudget]=useState("any");
 const [results,setResults]=useState<{best:AdventureItem[];related:AdventureItem[];surprise:boolean}|null>(null);
 const [limit,setLimit]=useState(3);
 const [relatedLimit,setRelatedLimit]=useState(3);
 const [relatedOpen,setRelatedOpen]=useState(false);
 const regional=entries.filter(e=>region==="any"||e.region===region);
 const interestMatch=(e:AdventureItem)=>interest==="any"||e.interests.includes(interest);
 const budgetMatch=(e:AdventureItem)=>budget==="any"||(budget==="low"?e.lowCost:e.ticketed);
 const ageMatch=(e:AdventureItem)=>age==="little"?e.little:age==="older"?e.older:age==="senior"?e.relaxed:true;
 const regionName=regions.find(r=>r.key===region)?.label??"All of Florida";
 function score(e:AdventureItem){
   const subject=interest==="any"?0:e.primaryInterests.includes(interest)?100:interestMatch(e)?55:0;
   const cost=budget==="any"?0:budgetMatch(e)?35:budget==="low"&&e.budgetIdea?13:0;
   const ageScore=age!=="any"&&ageMatch(e)?(age==="senior"?16:5):0;
   const pricePriority=e.kind==="pricing"&&budget==="ticketed"&&interestMatch(e)?65:0;
   const sectionFocus=e.section&&interest!=="any"&&e.primaryInterests.includes(interest)?12:0;
   const detailPriority=e.detailPrice&&budget==="ticketed"&&interestMatch(e)?5:0;
   const statewidePriority=e.region==="statewide"&&region==="any"&&interest!=="any"?14:0;
   return subject+cost+ageScore+pricePriority+sectionFocus+detailPriority+statewidePriority+Math.min(25,Math.log10(1+e.views)*6);
 }
 function ranked(items:AdventureItem[]){
   const ordered=[...items].sort((a,b)=>score(b)-score(a));
   // Keep the strongest direct match first; diversify near-equal matches across
   // destinations and article/video formats without burying stronger matches.
   const output:AdventureItem[]=[];
   while(ordered.length){
     const top=score(ordered[0]);
     const prev=output[output.length-1];
     const i=prev?ordered.findIndex(e=>score(e)>=top-5&&e.city!==prev.city&&e.kind!==prev.kind):-1;
     output.push(ordered.splice(i>=0?i:0,1)[0]);
   }
   return output;
 }
 function discover(surprise=false){
   const best=ranked(regional.filter(e=>interestMatch(e)&&budgetMatch(e)));
   const bestKeys=new Set(best.map(e=>e.key));
   const related=ranked(regional.filter(e=>!bestKeys.has(e.key)));
   setLimit(3);setRelatedLimit(3);setRelatedOpen(best.length<3);
   if(surprise){
     const pool=best.length?best:related;
     const item=pool[Math.floor(Math.random()*pool.length)];
     setResults({best:item&&best.length?[item]:[],related:item&&!best.length?[item]:[],surprise:true});
   }else setResults({best,related,surprise:false});
 }
 function noteFor(item:AdventureItem,related:boolean){
   if(!related)return item.kind==="pricing"?"Compare current admission options and family ticket guidance.":age==="senior"&&ageMatch(item)?"Potential relaxed-paced outing; check accessibility and conditions.":age!=="any"&&ageMatch(item)?"Includes age-relevant ideas":undefined;
   const notes=[];
   if(!interestMatch(item))notes.push("Another activity in this area");
   if(!budgetMatch(item))notes.push(budget==="low"&&item.budgetIdea?"Potential low-cost ideas; check fees":budget==="low"?"Free or low-cost admission not confirmed":"Ticket options not confirmed");
   return notes.join(" · ");
 }
 function renderResult(item:AdventureItem,related=false){
   const note=noteFor(item,related);
   return item.kind==="video"&&item.videoId?<div className="adventure-result" key={item.key}><p className="adventure-result-city">{item.city}</p><VideoCard id={item.videoId} title={item.title}/>{note?<p className="adventure-result-note">{note}</p>:null}</div>:<article className="adventure-result" key={item.key}><p className="adventure-result-city">{item.city}</p><Link href={item.href} className="adventure-result-image"><img src={item.image} alt="" loading="lazy" decoding="async"/><span className="content-kind content-kind-article">{item.kind==="pricing"?"Pricing guide":item.section?"Guide section":"Read article"}</span></Link><h4><Link href={item.href}>{item.title}</Link></h4>{item.parentTitle?<p className="adventure-result-note">From {item.parentTitle}</p>:null}{note?<p className="adventure-result-note">{note}</p>:null}<Link className="text-link" href={item.href}>{item.kind==="pricing"?"Compare ticket prices":item.section?"Read this section":"Explore this guide"}</Link>{item.videoId?<a href={"https://www.youtube.com/watch?v="+item.videoId} target="_blank" rel="noopener noreferrer" className="text-link">Watch the video</a>:null}</article>;
 }
 return <section className="section-wrap home-adventure-section" id="adventure-finder" aria-labelledby="adventure-finder-title">
  <div className="adventure-finder">
    <div className="adventure-finder-header"><div><p className="eyebrow">Your next Florida adventure awaits</p><h2 id="adventure-finder-title">Find your next family adventure</h2><p>Tell us what sounds fun. Discover real places we’ve explored, with helpful family videos and articles.</p></div><span className="adventure-count"><strong>{entries.length}</strong> adventure ideas</span></div>
    <div className="adventure-finder-body">
      <form className="adventure-form" onSubmit={e=>{e.preventDefault();discover();}}>
        <div className="adventure-fields">
          <label>Where are you exploring?<select value={region} onChange={e=>{setRegion(e.target.value as "any"|RegionKey);setResults(null);}}><option value="any">Anywhere in Florida</option>{regions.map(r=><option key={r.key} value={r.key}>{r.label}</option>)}</select></label>
          <label>Who’s coming along?<select value={age} onChange={e=>{setAge(e.target.value);setResults(null);}}><option value="any">Any ages</option><option value="little">Babies &amp; toddlers</option><option value="older">School-age kids &amp; teens</option><option value="senior">Senior travelers / relaxed pace</option></select></label>
          <label>What sounds fun?<select value={interest} onChange={e=>{setInterest(e.target.value as "any"|AdventureInterest);setResults(null);}}>{interests.map(i=><option key={i.key} value={i.key}>{i.label}</option>)}</select></label>
          <label>What’s your budget?<select value={budget} onChange={e=>{setBudget(e.target.value);setResults(null);}}><option value="any">Any budget</option><option value="low">Free &amp; low-cost ideas</option><option value="ticketed">Ticketed attractions</option></select></label>
        </div>
        <p className="adventure-finder-small">Age and budget selections are preferences, not guarantees. Check current admission, height and age restrictions in the guide before visiting.</p>
        <div className="adventure-actions"><button className="button" type="submit">Find my adventure <span aria-hidden="true">→</span></button><button className="button reverse" type="button" onClick={()=>discover(true)}>✦ Surprise me</button></div>
      </form>
      <div className="adventure-map-card">
        <svg viewBox="0 0 692 671" role="group" aria-label="Florida map with selectable regions" className="adventure-mini-map">
          <defs><linearGradient id="adventure-land" x1="0" x2="1" y1="0" y2="1"><stop offset="0%" stopColor="#d4eadc"/><stop offset="100%" stopColor="#9dd0c6"/></linearGradient></defs>
          <path d={FLORIDA_PATH} fill="url(#adventure-land)" stroke="#fff3dd" strokeWidth="5" strokeLinejoin="round"/>
          {regions.filter(r=>r.x!==undefined&&r.y!==undefined).map(r=><g key={r.key} className={region===r.key?"adventure-pin active":"adventure-pin"} tabIndex={0} role="button" aria-label={"Choose "+r.label} aria-pressed={region===r.key} onClick={()=>{setRegion(r.key);setResults(null);}} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setRegion(r.key);setResults(null)}}}><title>{r.label}</title><circle cx={r.x} cy={r.y} r="27" fill="#123e5520"/><circle cx={r.x} cy={r.y} r="17" fill={region===r.key?"#ef7f5f":"#f9cd79"} stroke="#fff" strokeWidth="5"/></g>)}
        </svg>
        <div className="adventure-map-caption"><small>Explore the Sunshine State</small><strong>{regionName}</strong><span>{region==="any"?entries.length:regions.find(r=>r.key===region)?.count} guides &amp; videos</span></div>
        <Link href="/florida#map" className="adventure-map-link">Open the full interactive map →</Link>
      </div>
    </div>
    {results!==null?<div className="adventure-results" aria-live="polite">
      <p className="eyebrow">{results.surprise?"A little adventure inspiration":results.best.length+" matches · "+regional.length+" adventure ideas in "+regionName}</p>
      <h3>{results.surprise?"Your surprise adventure!":results.best.length?"Your best matches":"No exact match yet? There’s more to explore."}</h3>
      {!results.surprise&&age!=="any"&&results.best.length?<p className="adventure-result-intro">We prioritize content for your selected ages and travel preferences, without excluding other relevant outings.</p>:null}
      {results.best.length?<div className="adventure-result-grid">{results.best.slice(0,limit).map(item=>renderResult(item))}</div>:null}
      {!results.surprise&&results.best.length>limit?<button type="button" className="button reverse adventure-more-button" onClick={()=>setLimit(n=>n+6)}>Show {Math.min(6,results.best.length-limit)} more matches ({results.best.length-limit} remaining) →</button>:null}
      {results.related.length?<div className="adventure-related-results">
        {!results.surprise?<button type="button" aria-expanded={relatedOpen} className="adventure-related-toggle" onClick={()=>setRelatedOpen(open=>!open)}><span>{relatedOpen?"More ideas in ":"Explore more ideas in "}{regionName} ({results.related.length})</span><span aria-hidden="true">{relatedOpen?"−":"+"}</span></button>:null}
        {relatedOpen||results.surprise?<><p className="adventure-result-intro">These are other adventures in your selected region that may not match every preference. Check activities and costs before visiting.</p><div className="adventure-result-grid">{results.related.slice(0,relatedLimit).map(item=>renderResult(item,true))}</div>{!results.surprise&&results.related.length>relatedLimit?<button className="button reverse adventure-more-button" type="button" onClick={()=>setRelatedLimit(n=>n+6)}>Show {Math.min(6,results.related.length-relatedLimit)} more regional guides ({results.related.length-relatedLimit} remaining) →</button>:null}</>:null}
      </div>:null}
      {!results.best.length&&!results.related.length?<p>No articles or videos are indexed in that region yet. Try the full Florida library.</p>:null}
      <Link className="text-link" href={region==="any"?"/florida":"/florida/"+region}>Explore {regionName} destination guides</Link>
    </div>:null}
  </div>
 </section>;
}
