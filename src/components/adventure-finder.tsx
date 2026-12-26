"use client";
import {useState} from "react";
import Link from "next/link";
import {VideoCard} from "@/components/video-card";
import {FLORIDA_PATH} from "@/lib/florida-shape";
import type {AdventureItem,AdventureInterest} from "@/lib/adventure-index";
import type {RegionKey} from "@/lib/places";
type Region={key:RegionKey;label:string;x?:number;y?:number;count:number};
const interests:{key:"any"|AdventureInterest;label:string}[]=[{key:"any",label:"Anything fun"},{key:"city",label:"Cities & day trips"},{key:"theme",label:"Theme parks"},{key:"water",label:"Beaches & water"},{key:"nature",label:"Nature & animals"},{key:"history",label:"History & museums"},{key:"food",label:"Food & restaurants"}];
export function AdventureFinder({entries,regions}:{entries:AdventureItem[];regions:Region[]}){
 const [region,setRegion]=useState<"any"|RegionKey>("any");
 const [interest,setInterest]=useState<"any"|AdventureInterest>("any");
 const [age,setAge]=useState("any");
 const [budget,setBudget]=useState("any");
 const [results,setResults]=useState<AdventureItem[]|null>(null);
 const [message,setMessage]=useState("");
 const [matchCount,setMatchCount]=useState(0);
 const match=entries.filter(e=>(region==="any"||e.region===region)&&(interest==="any"||e.interests.includes(interest))&&(budget==="any"||(budget==="low"?e.lowCost:e.ticketed)));
 const ageMatch=(e:AdventureItem)=>age==="little"?e.little:age==="older"?e.older:true;
 const matching=match.filter(e=>ageMatch(e));
 const regionName=regions.find(r=>r.key===region)?.label??"All of Florida";
 function discover(surprise=false){
  const exact=matching.length?matching:match;
  setMatchCount(matching.length);
  if(!exact.length){setResults([]);setMessage("No exact matches in this combination. Try a different region, interest or budget.");return;}
  let ordered=[...exact];
  if(surprise){for(let i=ordered.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ordered[i],ordered[j]]=[ordered[j],ordered[i]];}}
  const first=ordered[0];
  const selected=[first];
  if(!surprise){
    const second=ordered.find(e=>e.key!==first.key&&e.kind!==first.kind&&e.city!==first.city)??ordered.find(e=>e.key!==first.key&&e.kind!==first.kind)??ordered.find(e=>e.key!==first.key&&e.city!==first.city)??ordered.find(e=>e.key!==first.key);
    if(second)selected.push(second);
    const third=ordered.find(e=>!selected.some(p=>p.key===e.key||p.city===e.city))??ordered.find(e=>!selected.some(p=>p.key===e.key));
    if(third)selected.push(third);
  }
  setResults(selected);
  setMessage(!matching.length&&age!=="any"?"No age-specific match yet; these are broader adventures matching your region, interest and budget.":surprise?"Your surprise adventure!":"Here are a few matches from our family’s adventures.");
 }
 return <section className="section-wrap home-adventure-section" id="adventure-finder" aria-labelledby="adventure-finder-title">
  <div className="adventure-finder">
    <div className="adventure-finder-header"><div><p className="eyebrow">Your next Florida adventure awaits</p><h2 id="adventure-finder-title">Find your next family adventure</h2><p>Tell us what sounds fun. Discover real places we’ve explored, with helpful family videos and articles.</p></div><span className="adventure-count"><strong>{entries.length}</strong> guides &amp; videos</span></div>
    <div className="adventure-finder-body">
      <form className="adventure-form" onSubmit={e=>{e.preventDefault();discover();}}>
        <div className="adventure-fields">
          <label>Where are you exploring?<select value={region} onChange={e=>{setRegion(e.target.value as "any"|RegionKey);setResults(null);}}><option value="any">Anywhere in Florida</option>{regions.map(r=><option key={r.key} value={r.key}>{r.label}</option>)}</select></label>
          <label>Who’s coming along?<select value={age} onChange={e=>{setAge(e.target.value);setResults(null);}}><option value="any">Any ages</option><option value="little">Babies &amp; toddlers</option><option value="older">School-age kids &amp; teens</option></select></label>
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
    {results!==null?<div className="adventure-results" aria-live="polite"><p className="eyebrow">{matching.length>0?matchCount+" matching guides & videos":"Explore more"}</p><h3>{message}</h3>{results.length?<div className="adventure-result-grid">{results.map(item=>item.kind==="video"&&item.videoId?<div className="adventure-result" key={item.key}><p className="adventure-result-city">{item.city}</p><VideoCard id={item.videoId} title={item.title}/></div>:<article className="adventure-result" key={item.key}><p className="adventure-result-city">{item.city}</p><Link href={item.href} className="adventure-result-image"><img src={item.image} alt="" loading="lazy" decoding="async"/><span className="content-kind content-kind-article">Read article</span></Link><h4><Link href={item.href}>{item.title}</Link></h4><Link className="text-link" href={item.href}>Explore this guide</Link>{item.videoId?<a href={"https://www.youtube.com/watch?v="+item.videoId} target="_blank" rel="noopener noreferrer" className="text-link">Watch the video</a>:null}</article>)}</div>:null}<Link className="text-link" href={region==="any"?"/florida":"/florida/"+region}>Explore {regionName} destination guides</Link></div>:null}
  </div>
 </section>;
}
