"use client";
import { seaWorldAffiliateHref } from "@/lib/seaworld-affiliate";
import {ToolSection} from "@/components/tool-section";
import {useId,useEffect,useRef,useState,type ReactNode} from "react";
import {useRouter} from "next/navigation";
import Link from "next/link";
import {VideoCard} from "@/components/video-card";
import {AttractionPassRecommendations} from "@/components/attraction-pass-recommendations";
import {FLORIDA_PATH} from "@/lib/florida-shape";
import type {AdventureItem,AdventureInterest} from "@/lib/adventure-index";
import type {RegionKey} from "@/lib/places";
import type {ExternalRecommendation} from "@/lib/external-adventures";
import {comparableAdmission} from "@/lib/park-match-preferences";
import {ticketPrices} from "@/lib/ticket-prices";
import {recordAdventureSearch} from "@/lib/adventure-analytics";
import "./adventure-journey.css";
export const ADVENTURE_STEPS=[
 {label:"Places to go",question:"Where do you want to go?"},
 {label:"Things to do",question:"What do you want to do?"},
 {label:"Hotels to stay",question:"Where do you want to stay?"},
 {label:"Pack & Prep",question:"What do you need to pack?"},
] as const;
export type Area="beyond-florida"|"any"|RegionKey|"disney-world"|"theme-parks";
export type Transport="any"|"car"|"plane"|"ship"|"local";
export type AdventureFilters={region:Area;interest:"any"|AdventureInterest;age:string;budget:string;setting?:"any"|"indoor"|"outdoor";payingGuests?:number;transport?:Transport;activityDays?:number;run?:boolean;surprise?:boolean};
type Region={key:RegionKey;label:string;x?:number;y?:number;count:number};
const interests:{key:"any"|AdventureInterest;label:string}[]=[{key:"any",label:"Anything fun"},{key:"city",label:"Cities & day trips"},{key:"theme",label:"Theme parks & attractions"},{key:"beach",label:"Beaches"},{key:"waterpark",label:"Water parks"},{key:"springs",label:"Florida springs"},{key:"water",label:"Beaches & water adventures"},{key:"gardens",label:"Botanical gardens"},{key:"zoos",label:"Zoos & aquariums"},{key:"nature",label:"Nature & wildlife"},{key:"history",label:"Museums & history"},{key:"food",label:"Food & restaurants"}];
export function AdventureFinder({entries,regions,recommendations,resources,variant="home",initial,onDestinationsChange,onRegionChange,onCityPick,onPlanPreferences,disneyPicker,floridaPicker}:{entries:AdventureItem[];regions:Region[];recommendations:ExternalRecommendation[];resources:Record<RegionKey|"any",{title:string;url:string}>;variant?:"home"|"planner";initial?:AdventureFilters;onDestinationsChange?:(cities:string[],area:Area,interest:"any"|AdventureInterest)=>void;onRegionChange?:(area:Area)=>void;onCityPick?:(city:string,attraction?:string)=>void;onPlanPreferences?:(filters:AdventureFilters)=>void;disneyPicker?:ReactNode;floridaPicker?:ReactNode}){
 const router=useRouter();
 const sectionId=useId();
 const [region,setRegion]=useState<Area>(initial?.region??"any");
 const [interest,setInterest]=useState<"any"|AdventureInterest>(initial?.interest??"any");
 const [age,setAge]=useState(initial?.age??"any");
 const [budget,setBudget]=useState(initial?.budget??"any");
 const [setting,setSetting]=useState<"any"|"indoor"|"outdoor">(initial?.setting??"any");
 const [payingGuests,setPayingGuests]=useState(initial?.payingGuests??0);
 const [transport,setTransport]=useState<Transport>(initial?.transport??"any");
 const [activityDays,setActivityDays]=useState(initial?.activityDays??0);
 const started=useRef(false);
 const jumpToMatches=useRef(false);
 const [editing,setEditing]=useState(false);
 const planner=variant==="planner";
 const [results,setResults]=useState<{best:AdventureItem[];related:AdventureItem[];suggestions:ExternalRecommendation[];otherSuggestions:ExternalRecommendation[];externalExactCount:number;surprise:boolean}|null>(null);
 const [limit,setLimit]=useState(3);
 const [articleLimit,setArticleLimit]=useState(3);
 const [suggestionLimit,setSuggestionLimit]=useState(3);
 const [relatedLimit,setRelatedLimit]=useState(3);
 const [relatedOpen,setRelatedOpen]=useState(false);
 function chooseRegion(next:Area){setRegion(next);setResults(null);onRegionChange?.(next);if(next==="beyond-florida"){setAge("any");setInterest("any");setBudget("any");setSetting("any");setPayingGuests(0);}}
 const beyond=region==="beyond-florida";
 const parkScope=region==="disney-world"||region==="theme-parks"?region:null;
 const regional=entries.filter(e=>beyond?e.region==="beyond-florida":e.region!=="beyond-florida"&&(region==="any"||(parkScope?e.parkScopes?.includes(parkScope):e.region===region)));
 const regionalSuggestions=beyond?[]:recommendations.filter(e=>region==="any"||(region==="disney-world"?e.id==="disney"||e.city==="Walt Disney World":region==="theme-parks"?e.interests.includes("theme")||e.interests.includes("waterpark"):e.region===region));
 const resource=beyond?{title:"Our adventures beyond Florida",url:"/beyond-florida"}:region==="disney-world"?{title:"Explore Walt Disney World",url:recommendations.find(e=>e.id==="disney")?.sourceUrl??"https://disneyworld.disney.go.com/"}:region==="theme-parks"?{title:"Explore more Florida attractions",url:resources.any.url}:resources[region];
 const guideHref=beyond?"/beyond-florida":region==="disney-world"?"/parks/disney-world":region==="theme-parks"?"/category/themeparkguides":region==="any"?"/florida":"/florida/"+region;
 const externalInterest=(e:ExternalRecommendation)=>interest==="any"||e.interests.includes(interest);
 const budgetRanges:Record<string,[number,number]>={under25:[0,25],from25to50:[25,50],from50to100:[50,100],over100:[100,Infinity]};
 const rangeLabels:Record<string,string>={under25:"Under $25 per person",from25to50:"$25–under $50 per person",from50to100:"$50–under $100 per person",over100:"$100+ per person"};
 const selectedRange=budgetRanges[budget];
 const pricingSlug=(href?:string)=>href?.match(/^\/parks\/([^#/?]+)/)?.[1];
 const admissionStart=(slug?:string)=>{
   if(!slug)return undefined;
   const now=Date.now();
   const standard=comparableAdmission(slug,now);
   if(standard)return standard.amount;
   // Specific general admission options which are not named “one day” by the seller.
   if(slug==="lion-country-safari"||slug==="crayola-experience"){
     return ticketPrices.filter(q=>q.park===slug&&q.unit==="per person"&&Date.parse(q.checkedAt)<=now&&now<Date.parse(q.expiresAt)&&(/regular admission age 10\+|general admission/i.test(q.description))).sort((x,y)=>x.amount-y.amount)[0]?.amount;
   }
   return undefined;
 };
 const inRange=(amount?:number)=>Boolean(selectedRange&&amount!==undefined&&amount>=selectedRange[0]&&amount<selectedRange[1]);
 const externalStart=(e?:ExternalRecommendation)=>e?admissionStart(e.guideSlug??pricingSlug(e.coverage.find(c=>c.kind==="pricing")?.href)):undefined;
 const externalBudget=(e:ExternalRecommendation)=>selectedRange?inRange(externalStart(e)):budget==="any"||(budget==="value"?e.budget==="low"||!!e.fit?.affordable||!!e.admission&&e.admission.max<=40:e.budget===budget);
 function familyFitScore(e:ExternalRecommendation){return age==="little"?(e.fit?.young==="excellent"?95:e.fit?.young==="good"?45:e.fit?.young==="conditional"?-25:0):age==="senior"&&e.relaxed?22:0;}
 function settingScore(e:ExternalRecommendation){return setting==="any"?0:e.fit?.setting===setting?85:e.fit?.setting==="mixed"?12:e.fit?.setting?-45:0;}
 function priceFitScore(e:ExternalRecommendation){return (budget==="value"||payingGuests>=5)?e.fit?.affordable?30:e.budget==="low"?35:e.admission&&e.admission.max>40?-12:0:0;}
 function externalRank(e:ExternalRecommendation){return (interest==="any"?0:e.interests[0]===interest?100:externalInterest(e)?65:0)+(budget==="any"?0:externalBudget(e)?35:0)+familyFitScore(e)+settingScore(e)+priceFitScore(e)+(budget==="ticketed"&&e.coverage.some(c=>c.kind==="pricing")?8:0)+(e.coverage.length?2:0)+(age==="little"&&e.coverage.some(c=>c.kind==="pricing")?3:0);}
 const namedFit=(e:AdventureItem)=>regionalSuggestions.find(s=>s.fit&&s.aliases.some(a=>e.title.toLowerCase().includes(a.toLowerCase())));
 const interestMatch=(e:AdventureItem)=>interest==="any"||e.interests.includes(interest);
 const budgetMatch=(e:AdventureItem)=>selectedRange?inRange(admissionStart(pricingSlug(e.href))??externalStart(regionalSuggestions.find(s=>s.coverage.some(c=>c.href===e.href)))):budget==="any"||(budget==="low"?e.lowCost:budget==="value"?e.lowCost||!!namedFit(e)?.fit?.affordable:e.ticketed);
 const ageMatch=(e:AdventureItem)=>age==="little"?e.little:age==="older"?e.older:age==="senior"?e.relaxed:true;
 const regionName=beyond?"Beyond Florida":region==="disney-world"?"Walt Disney World":region==="theme-parks"?"Florida Theme Parks & Attractions":regions.find(r=>r.key===region)?.label??"All of Florida";
 function score(e:AdventureItem){
   const subject=interest==="any"?0:e.primaryInterests.includes(interest)?100:interestMatch(e)?55:0;
   const cost=budget==="any"?0:budgetMatch(e)?35:budget==="low"&&e.budgetIdea?13:0;
   const fit=namedFit(e);
   const ageScore=(age!=="any"&&ageMatch(e)?(age==="senior"?16:12):0)+(fit?familyFitScore(fit)*.45+settingScore(fit)*.35+priceFitScore(fit)*.3:0);
   const pricePriority=e.kind==="pricing"&&interestMatch(e)?budget==="ticketed"?65:parkScope&&budget==="any"?28:0:0;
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
   onPlanPreferences?.({region,interest:beyond?"any":interest,age:beyond?"any":age,budget:beyond?"any":budget,setting:beyond?"any":setting,payingGuests:beyond?0:payingGuests,transport,activityDays,run:true,surprise});
   if(beyond){
     const own=regional;
     setLimit(3);setArticleLimit(3);setResults({best:own,related:[],suggestions:[],otherSuggestions:[],externalExactCount:0,surprise:false});
     onDestinationsChange?.([...new Set(own.map(e=>e.city))].filter(c=>c.includes(",")&&!/Labadee|Haiti/i.test(c)),region,"any");
     recordAdventureSearch({region,interest:"any",party:"any",budget:"any",transport,setting:"any",surprise:false,externalMatches:0,ownMatches:own.length,uncoveredCount:0,missingArticles:0,missingVideos:0,missingPricing:0,displayedUncovered:[]});
     return;
   }
   const best=ranked(regional.filter(e=>interestMatch(e)&&budgetMatch(e)));
   const bestKeys=new Set(best.map(e=>e.key));
   const related=ranked(regional.filter(e=>!bestKeys.has(e.key)));
   const suggestions=regionalSuggestions.filter(e=>externalInterest(e)&&externalBudget(e)).sort((a,b)=>externalRank(b)-externalRank(a));
   const matchedIds=new Set(suggestions.map(e=>e.id));
   const alternatives=regionalSuggestions.filter(e=>!matchedIds.has(e.id)).sort((a,b)=>externalRank(b)-externalRank(a));
   setLimit(3);setRelatedLimit(3);setRelatedOpen(false);setSuggestionLimit(3);
   let chosen:ExternalRecommendation[]=[];
   const suggestionPool=suggestions.length?suggestions:alternatives;
   if(surprise&&suggestionPool.length)chosen=[suggestionPool[Math.floor(Math.random()*suggestionPool.length)]];
   const displayed=surprise?chosen:(suggestions.length?suggestions:alternatives).slice(0,3);
   recordAdventureSearch({region,interest,party:age,budget,transport,setting,surprise,externalMatches:suggestions.length,ownMatches:best.length,uncoveredCount:suggestions.filter(e=>!e.coverage.length).length,missingArticles:suggestions.filter(e=>!e.coverage.some(c=>c.kind==="article")).length,missingVideos:suggestions.filter(e=>!e.coverage.some(c=>c.kind==="video")).length,missingPricing:suggestions.filter(e=>e.budget==="ticketed"&&!e.coverage.some(c=>c.kind==="pricing")).length,displayedUncovered:displayed.filter(e=>!e.coverage.length).map(e=>({id:e.id,title:e.title}))});
   const lodgingCities=[...new Set((surprise?chosen:displayed.concat(suggestions.slice(0,12))).map(e=>e.city).concat(best.slice(0,8).map(e=>e.city)))].filter(city=>city&&!/^(?:all of florida|florida|statewide|florida theme parks & attractions)$/i.test(city));
   if(region==="disney-world")onDestinationsChange?.(["Walt Disney World"],region,interest);
   else onDestinationsChange?.(lodgingCities.slice(0,15),region,interest);
   if(surprise&&chosen.length){
     const links=new Set(chosen[0].coverage.map(c=>c.href));
     setResults({suggestions:suggestions.length?chosen:[],otherSuggestions:suggestions.length?[]:chosen,externalExactCount:suggestions.length,best:best.filter(e=>links.has(e.href)),related:[],surprise:true});
   }else if(surprise){
     const pool=best.length?best:related;const item=pool[Math.floor(Math.random()*pool.length)];
     setResults({suggestions:[],otherSuggestions:[],externalExactCount:0,best:item&&best.length?[item]:[],related:item&&!best.length?[item]:[],surprise:true});
   }else setResults({suggestions,otherSuggestions:alternatives,externalExactCount:suggestions.length,best,related,surprise:false});
 }
 function submitAdventure(surprise=false){
   const params=new URLSearchParams({region,interest:beyond?"any":interest,age:beyond?"any":age,budget:beyond?"any":budget,run:"1"});
   if(!beyond&&setting!=="any")params.set("setting",setting);
   if(!beyond&&payingGuests>0)params.set("guests",String(payingGuests));
   if(transport!=="any")params.set("transport",transport);
   if(activityDays>0)params.set("days",String(activityDays));
   if(surprise)params.set("surprise","1");
   const href="/plan-your-adventure?"+params.toString()+"#adventure-matches";
   if(variant==="home"){router.push(href,{scroll:false});return;}
   window.history.replaceState(null,"",href);
   jumpToMatches.current=true;
   discover(surprise);
   setEditing(false);
 }
 useEffect(()=>{
   if(variant==="planner"&&initial?.run&&!started.current){started.current=true;jumpToMatches.current=window.location.hash==="#adventure-matches";discover(Boolean(initial.surprise));}
   // Auto-run the incoming search exactly once. Later form submissions are explicit.
   // eslint-disable-next-line react-hooks/exhaustive-deps
 },[]);
 useEffect(()=>{
   if(!results||!jumpToMatches.current)return;
   jumpToMatches.current=false;
   let second=0;
   const frame=requestAnimationFrame(()=>{second=requestAnimationFrame(()=>{
     const target=document.getElementById("adventure-matches");
     if(target){target.focus({preventScroll:true});target.scrollIntoView({behavior:"auto",block:"start"});}
   });});
   return()=>{cancelAnimationFrame(frame);if(second)cancelAnimationFrame(second)};
 },[results]);
 function renderSuggestion(item:ExternalRecommendation,alternative=false){
   const officialDomain=new URL(item.sourceUrl).hostname.replace(/^www\./,"");
   const visitorHref=seaWorldAffiliateHref(item.sourceUrl);
   const affiliateVisitor=visitorHref!==item.sourceUrl;
   const links=item.coverage;
   return <article className="external-adventure-row" key={item.id}>
      <div className="external-adventure-main">
        <p className="adventure-result-city">{item.city} <span className="external-budget">{item.budget==="low"?"Free / affordable idea":item.budget==="ticketed"?"Ticketed attraction":"Check cost"}</span></p>
        <h4>{item.title}</h4>
        <p>{item.summary}</p>
        {age==="little"&&item.fit?<p className="adventure-fit-note"><strong>{item.fit.young==="excellent"?"Especially good for young kids":item.fit.young==="good"?"Good for young kids":"Consider your children’s interests"}</strong> · {item.fit.why}</p>:null}
        {setting!=="any"&&item.fit?<p className="adventure-result-note">{item.fit.setting==="mixed"?"Indoor and outdoor areas":item.fit.setting==="indoor"?"Indoor attraction":"Primarily outdoors"}{item.fit.setting!==setting&&item.fit.setting!=="mixed"?" · differs from your preference":""}</p>:null}
        {payingGuests>0&&item.admission?<p className="adventure-result-note"><strong>Admission estimate for {payingGuests} paying {payingGuests===1?"guest":"guests"}:</strong> {new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(payingGuests*item.admission.min)}{item.admission.max!==item.admission.min?"–"+new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(payingGuests*item.admission.max):""}. {item.admission.description} Check checkout total.</p>:null}
        {alternative&&!externalInterest(item)?<p className="adventure-result-note">Another activity in your area.</p>:null}
        {alternative&&!externalBudget(item)?<p className="adventure-result-note">May differ from your budget preference.</p>:null}
        <div className="adventure-place-actions"><a className="external-source-link" href={visitorHref} target="_blank" rel={affiliateVisitor?"sponsored noopener noreferrer":"noopener noreferrer"}>Official visitor information <span aria-hidden="true">↗</span> <small>({officialDomain}{affiliateVisitor?" · affiliate link":""})</small></a>{planner&&onCityPick?<a className="adventure-city-pick" href="#planner-stays" onClick={()=>onCityPick(item.city,item.id)}>Plan around {item.city} <span aria-hidden="true">→</span></a>:null}</div>
      </div>
      {links.length?<div className="external-coverage"><p>From AikenAdventures</p><div>{links.map(c=><a key={c.href} href={c.href} {...(c.href.startsWith("https://")?{target:"_blank",rel:"noopener noreferrer"}:{})} aria-label={c.title} title={c.title}>{c.kind==="pricing"?"Compare tickets":c.kind==="video"?"▶ Watch our video":"Read our guide"} <span aria-hidden="true">→</span></a>)}</div></div>:item.nearby.length?<div className="external-coverage nearby"><p>Explore nearby with us</p><div>{item.nearby.map(c=><a key={c.href} href={c.href} {...(c.href.startsWith("https://")?{target:"_blank",rel:"noopener noreferrer"}:{})} aria-label={c.title} title={c.title}>{c.kind==="video"?"▶ Related video":"Related guide"} <span aria-hidden="true">→</span></a>)}</div></div>:null}
   </article>;
 }
 function noteFor(item:AdventureItem,related:boolean){
   if(!related)return item.kind==="pricing"?"Compare current admission options and family ticket guidance.":age==="senior"&&ageMatch(item)?"Potential relaxed-paced outing; check accessibility and conditions.":age!=="any"&&ageMatch(item)?"Includes age-relevant ideas":undefined;
   const notes=[];
   if(!interestMatch(item))notes.push("Another activity in this area");
   if(!budgetMatch(item))notes.push(budget==="low"&&item.budgetIdea?"Potential low-cost ideas; check fees":budget==="low"?"Free or low-cost admission not confirmed":selectedRange?"Starting admission not confirmed within selected range":"Ticket options not confirmed");
   return notes.join(" · ");
 }
 function renderResult(item:AdventureItem,related=false){
   const note=noteFor(item,related);
   return item.kind==="video"&&item.videoId?<div className="adventure-result" key={item.key}><p className="adventure-result-city">{item.city}</p><VideoCard id={item.videoId} title={item.title}/>{note?<p className="adventure-result-note">{note}</p>:null}</div>:<article className="adventure-result" key={item.key}><p className="adventure-result-city">{item.city}</p><Link href={item.href} className="adventure-result-image"><img src={item.image} alt="" loading="lazy" decoding="async"/><span className="content-kind content-kind-article">{item.kind==="pricing"?"Pricing guide":item.section?"Guide section":"Read article"}</span></Link><h4><Link href={item.href}>{item.title}</Link></h4>{item.parentTitle?<p className="adventure-result-note">From {item.parentTitle}</p>:null}{note?<p className="adventure-result-note">{note}</p>:null}<Link className="text-link" href={item.href}>{item.kind==="pricing"?"Compare ticket prices":item.section?"Read this section":"Explore this guide"}</Link>{item.videoId?<a href={"https://www.youtube.com/watch?v="+item.videoId} target="_blank" rel="noopener noreferrer" className="text-link">Watch the video</a>:null}</article>;
 }
 const beyondArticles=results?.best.filter(e=>e.kind==="article")??[];
 const beyondVideos=results?.best.filter(e=>e.kind==="video")??[];
 const transportLabel=transport==="car"?"Driving":transport==="plane"?"Flying":transport==="ship"?"Cruising":transport==="local"?"Local day trip":"";
 const choices=[regionName,...(transportLabel?[transportLabel]:[]),...(activityDays>0?[activityDays===8?"8+ activity days":activityDays===1?"1 activity day":activityDays+" activity days"]:[]),...(beyond?[]:[age==="little"?"Children under 7":age==="older"?"School-age kids & teens":age==="senior"?"Relaxed pace":"Any ages",interests.find(i=>i.key===interest)?.label??"Anything fun",budget==="low"?"Free & low-cost":budget==="ticketed"?"Ticketed attractions":budget==="value"?"Lower-cost paid options":rangeLabels[budget]??"Any budget",...(setting!=="any"?[setting==="indoor"?"Prefer indoors":"Prefer outdoors"]:[]),...(payingGuests>0?[`${payingGuests} paying guests`]:[])])];
 const showFilters=!planner||!results||editing;
 const regionMap=<ToolSection title="Choose a region on the map" hint={regionName}><div className="adventure-map-card">
        {beyond?<svg viewBox="0 0 692 671" role="img" aria-label="Globe representing adventures beyond Florida" className="adventure-mini-map"><defs><linearGradient id="adventure-ocean" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#c6edea"/><stop offset="100%" stopColor="#6bc5c4"/></linearGradient></defs><circle cx="346" cy="330" r="260" fill="url(#adventure-ocean)" stroke="#fff3dd" strokeWidth="7"/><ellipse cx="346" cy="330" rx="155" ry="260" fill="none" stroke="#fff9e8" strokeOpacity=".8" strokeWidth="4"/><ellipse cx="346" cy="330" rx="260" ry="95" fill="none" stroke="#fff9e8" strokeOpacity=".72" strokeWidth="4"/><path d="M86 330h520M346 70v520M121 205h450M121 455h450" stroke="#fff9e8" strokeOpacity=".58" fill="none" strokeWidth="4"/><path d="M205 123l-43 58 25 44 55-5 18 56 55 21 37-47 27-54-36-41-70-14zM289 338l54 24 25 53-17 70-49 66-31-57 10-61-22-43zM406 145l71 9 46 47-14 56-43 25-18-38-36 10-33-65zM416 311l58 9 34 53-5 57-33 53-55-39-22-74zM516 470l52-10 20 49-43 24-34-24z" fill="#f9cd79" stroke="#fff3dd" strokeWidth="5" strokeLinejoin="round"/><circle cx="245" cy="236" r="20" fill="#ef7f5f" stroke="#fff" strokeWidth="6"/><circle cx="294" cy="345" r="20" fill="#ef7f5f" stroke="#fff" strokeWidth="6"/></svg>:<svg viewBox="0 0 692 671" role="group" aria-label="Florida map with selectable regions" className="adventure-mini-map">
          <defs><linearGradient id="adventure-land" x1="0" x2="1" y1="0" y2="1"><stop offset="0%" stopColor="#d4eadc"/><stop offset="100%" stopColor="#9dd0c6"/></linearGradient></defs>
          <path d={FLORIDA_PATH} fill="url(#adventure-land)" stroke="#fff3dd" strokeWidth="5" strokeLinejoin="round"/>
          {regions.filter(r=>r.x!==undefined&&r.y!==undefined).map(r=><g key={r.key} className={region===r.key||region==="disney-world"&&r.key==="central"?"adventure-pin active":"adventure-pin"} tabIndex={0} role="button" aria-label={"Choose "+r.label} aria-pressed={region===r.key} onClick={()=>chooseRegion(r.key)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();chooseRegion(r.key)}}}><title>{r.label}</title><circle cx={r.x} cy={r.y} r="27" fill="#123e5520"/><circle cx={r.x} cy={r.y} r="17" fill={region===r.key||region==="disney-world"&&r.key==="central"?"#ef7f5f":"#f9cd79"} stroke="#fff" strokeWidth="5"/></g>)}
        </svg>}
        <div className="adventure-map-caption"><small>{beyond?"From Florida to the world":"Tap a marker to choose a region"}</small><strong>{regionName}</strong><span>{beyond?`${regional.filter(e=>e.kind==="article").length} articles · ${regional.filter(e=>e.kind==="video").length} videos`:`${regionalSuggestions.length} sourced places · ${regional.length} family resources`}</span></div>
        <div className="adventure-map-actions"><button type="button" className="adventure-map-switch" onClick={()=>chooseRegion(beyond?"any":"beyond-florida")}>{beyond?"Explore Florida instead →":"Explore beyond Florida →"}</button>{!beyond?<Link className="adventure-map-detail" href="/florida#map">Full Florida map ↗</Link>:null}</div>
      </div></ToolSection>;
 return <section className={`section-wrap home-adventure-section ${planner?"planner-discover":"homepage-adventure-finder"}`} id="adventure-finder" aria-labelledby="adventure-finder-title">
  <div className="adventure-finder">
    <div className="adventure-finder-header"><div><p className="eyebrow">{planner?"Step 1 · Places to go":"Free family adventure planner"}</p><h2 id="adventure-finder-title">{planner?"Explore your destination":"Plan your next adventure in 4 easy steps"}</h2><p>{planner?"Discover places worth visiting, with practical tips from our family and official travel information.":"One quick search brings together attractions, hotels, ticket deals and things to pack for your next trip."}</p></div><span className="adventure-count"><strong>{beyond?regional.length:regionalSuggestions.length}</strong> {beyond?"family guides & videos":"places to explore"}</span></div>
    {!planner?<div className="adventure-benefits" aria-label="Four planning steps">{ADVENTURE_STEPS.map((step,i)=><span key={step.label}><b>{i+1}</b>{step.label}</span>)}</div>:null}
    {planner&&results?<div className="adventure-search-summary"><div><p>Your adventure choices</p><div className="adventure-choice-chips">{choices.map((label,i)=><span key={i}>{label}</span>)}</div></div><button className="adventure-edit" type="button" aria-expanded={editing} aria-controls="adventure-preferences" onClick={()=>setEditing(e=>!e)}>{editing?"Hide filters":"Edit choices"} <span aria-hidden="true">{editing?"−":"✎"}</span></button></div>:null}
    {showFilters&&!beyond?<div className="adventure-surprise-shortcut"><button className="button reverse" type="button" onClick={()=>submitAdventure(true)}>✦ Surprise me</button><span>Skip the questions and find a fun idea.</span></div>:null}
    <div className={`adventure-finder-body ${showFilters?"":"adventure-map-preview"}`}>
      {showFilters?<form id="adventure-preferences" className="adventure-form" onSubmit={e=>{e.preventDefault();submitAdventure();}}>
        <ToolSection id={sectionId+"-place"} title={ADVENTURE_STEPS[0].question} hint={regionName} number={planner?undefined:1} initialOpen nextId={sectionId+"-preferences"} nextLabel={ADVENTURE_STEPS[1].label}><div className="adventure-fields">
          <label>Choose destination<select value={region} onChange={e=>chooseRegion(e.target.value as Area)}><option value="any">Anywhere in Florida</option><option value="disney-world">Walt Disney World</option><option value="theme-parks">Florida Theme Parks &amp; Attractions</option>{regions.map(r=><option key={r.key} value={r.key}>{r.label}</option>)}<option value="beyond-florida">Beyond Florida</option></select>{beyond?<small className="adventure-region-tip">Choose a Florida area for personalized age, activity and budget filters.</small>:null}</label>
        </div></ToolSection>
        {regionMap}
        <ToolSection id={sectionId+"-preferences"} title={ADVENTURE_STEPS[1].question} hint={beyond?"Travel plans and duration (optional)":choices.slice(1).join(" · ")||"Age, interests, budget (optional)"} number={planner?undefined:2}><div className="adventure-fields">
          <label>Who’s coming along?<select disabled={beyond} value={age} onChange={e=>{setAge(e.target.value);setResults(null);}}><option value="any">Any ages</option><option value="little">Young children (under 7)</option><option value="older">School-age kids &amp; teens</option><option value="senior">Senior travelers / relaxed pace</option></select></label>
          <label>What sounds fun?<select disabled={beyond} value={interest} onChange={e=>{setInterest(e.target.value as "any"|AdventureInterest);setResults(null);}}>{interests.map(i=><option key={i.key} value={i.key}>{i.label}</option>)}</select></label>
          <label>What’s your budget?<select disabled={beyond} value={budget} onChange={e=>{setBudget(e.target.value);setResults(null);}}><option value="any">Any budget / not sure</option><option value="low">Free &amp; low-cost ideas</option><option value="value">Affordable paid attractions</option><option value="ticketed">Any ticketed attraction</option><optgroup label="Verified starting ticket price per person"><option value="under25">Under $25</option><option value="from25to50">$25–under $50</option><option value="from50to100">$50–under $100</option><option value="over100">$100+</option></optgroup></select><small className="adventure-region-tip">Optional. Ranges use verified starting admission, not total trip costs; other ideas may need a price check.</small></label>
        </div>
        <details className="adventure-optional" open={setting!=="any"||payingGuests>0||transport!=="any"||activityDays>0?true:undefined}><summary>More preferences (optional)</summary><div className="adventure-fields"><label>How many days do you want to plan activities?<select value={activityDays} onChange={e=>{setActivityDays(Number(e.target.value));setResults(null);}}><option value={0}>Not sure yet</option>{Array.from({length:7},(_,i)=>i+1).map(n=><option key={n} value={n}>{n===1?"1 day":n+" days"}</option>)}<option value={8}>8 or more days</option></select><small className="adventure-region-tip">Count the days you’d like to do things, not just the nights you’re away.</small></label><label>How are you getting there?<select value={transport} onChange={e=>{setTransport(e.target.value as Transport);setResults(null);}}><option value="any">Not sure yet</option><option value="car">Car / road trip</option><option value="plane">Flying</option><option value="ship">Cruise ship</option><option value="local">Local day trip</option></select></label>{!beyond?<><label>Indoor or outdoor?<select value={setting} onChange={e=>{setSetting(e.target.value as "any"|"indoor"|"outdoor");setResults(null);}}><option value="any">Either is fine</option><option value="indoor">Prefer indoors</option><option value="outdoor">Prefer outdoors</option></select></label><label>How many paying guests?<select value={payingGuests} onChange={e=>{setPayingGuests(Number(e.target.value));setResults(null);}}><option value={0}>Not sure yet</option>{Array.from({length:12},(_,i)=>i+1).map(n=><option key={n} value={n}>{n}</option>)}</select><small className="adventure-region-tip">Exclude children who qualify for free admission. Estimates appear where prices are verified.</small></label></>:null}</div></details>
        </ToolSection>
        <p className="adventure-finder-small">{beyond?"Beyond Florida shows all our own stories and videos.":"Choose the preferences that matter to you; leave the others at any. Always confirm attraction fees and age or accessibility requirements."}</p>
      </form>:null}
      {!showFilters?regionMap:null}
    </div>
    {showFilters?<div className="adventure-final-actions"><button className="button" type="submit" form="adventure-preferences">{beyond?"Explore beyond Florida":planner?"See my matches":"Build my adventure plan"} <span aria-hidden="true">→</span></button>{!planner?<p className="adventure-next-hint">Next: {ADVENTURE_STEPS[2].question} {ADVENTURE_STEPS[3].question}</p>:null}</div>:null}
    {planner&&region==="disney-world"&&disneyPicker?<div aria-label="Find the right Disney park">{disneyPicker}</div>:null}
    {planner&&region==="theme-parks"&&floridaPicker?<div aria-label="Find the right Florida theme park">{floridaPicker}</div>:null}
    {planner&&region==="theme-parks"?<div className="adventure-search-summary" style={{marginTop:16}}><div><p>Planning to visit Disney World?</p><span>Only comparing Disney? Narrow your results to the four Disney theme parks.</span></div><button type="button" className="adventure-edit" onClick={()=>chooseRegion("disney-world")}>Compare Disney parks →</button></div>:null}
    {results!==null&&beyond?<div className="adventure-results" id="adventure-matches" tabIndex={-1} aria-live="polite"><p className="eyebrow">From the Aikens · beyond Florida</p><ToolSection title="Read our travel guides" hint={beyondArticles.length+" articles"} initialOpen><p>These are our own articles about family adventures outside Florida.</p><div className="adventure-result-grid">{beyondArticles.slice(0,articleLimit).map(e=>renderResult(e))}</div>{beyondArticles.length>articleLimit?<button className="button reverse adventure-more-button" type="button" onClick={()=>setArticleLimit(n=>n+3)}>Show {Math.min(3,beyondArticles.length-articleLimit)} more articles →</button>:articleLimit>3?<button className="button reverse adventure-more-button" type="button" onClick={()=>setArticleLimit(3)}>Show fewer articles ↑</button>:null}</ToolSection><ToolSection title="Watch our adventures" hint={beyondVideos.length+" videos"}><div className="adventure-result-grid">{beyondVideos.slice(0,limit).map(e=>renderResult(e))}</div>{beyondVideos.length>limit?<button className="button reverse adventure-more-button" type="button" onClick={()=>setLimit(n=>n+3)}>Show {Math.min(3,beyondVideos.length-limit)} more videos →</button>:limit>3?<button className="button reverse adventure-more-button" type="button" onClick={()=>setLimit(3)}>Show fewer videos ↑</button>:null}<Link className="text-link" href="/videos/beyond-florida">Explore our Beyond Florida video hub</Link></ToolSection></div>:results!==null?<div className="adventure-results" id="adventure-matches" tabIndex={-1} aria-live="polite">
      <p className="eyebrow">{results.surprise?"A little adventure inspiration":results.externalExactCount+" sourced place"+(results.externalExactCount===1?"":"s")+" match your choices"}</p>
      <ToolSection title={results.surprise?"Your surprise adventure!":results.suggestions.length?"Places to explore":"Explore other ideas in "+regionName} hint={(results.suggestions.length||results.otherSuggestions.length)+" suggested places"} initialOpen>
      {(results.suggestions.length||results.otherSuggestions.length)?<p className="adventure-result-intro">Independent suggestions from official attraction and tourism websites. Links to our own content appear when we have a relevant match. Always confirm current details with the destination.</p>:null}
      {results.suggestions.length?<div className="external-adventure-list">{results.suggestions.slice(0,suggestionLimit).map(item=>renderSuggestion(item))}</div>:null}
      {!results.surprise&&results.suggestions.length>suggestionLimit?<button className="button reverse adventure-more-button" type="button" onClick={()=>setSuggestionLimit(n=>n+5)}>Show {Math.min(5,results.suggestions.length-suggestionLimit)} more suggested places →</button>:null}
      {!results.suggestions.length&&results.otherSuggestions.length?<div className="external-adventure-list">{results.otherSuggestions.slice(0,suggestionLimit).map(item=>renderSuggestion(item,true))}</div>:null}
      {!results.surprise&&!results.suggestions.length&&results.otherSuggestions.length>suggestionLimit?<button className="button reverse adventure-more-button" type="button" onClick={()=>setSuggestionLimit(n=>n+5)}>Show more regional places →</button>:null}
      </ToolSection>
      {planner&&!results.surprise?<AttractionPassRecommendations region={region} interest={interest} age={age} budget={budget} setting={setting} activityDays={activityDays}/>:null}
      <p className="external-region-link"><a className="text-link" href={resource.url} target="_blank" rel="noopener noreferrer">{resource.title} for even more ideas</a></p>
      {results.best.length||results.related.length?<ToolSection title="From our family’s adventures" hint={results.best.length?results.best.length+" guides, videos & ticket resources":"Other guides from this region"} initialOpen={results.surprise||!results.suggestions.length&&!results.otherSuggestions.length}>
      {!results.surprise&&age!=="any"&&results.best.length?<p className="adventure-result-intro">We prioritize content for your selected ages and travel preferences, without excluding other relevant outings.</p>:null}
      {results.best.length?<div className="adventure-result-grid">{results.best.slice(0,limit).map(item=>renderResult(item))}</div>:null}
      {!results.surprise&&results.best.length>limit?<button type="button" className="button reverse adventure-more-button" onClick={()=>setLimit(n=>n+3)}>Show {Math.min(3,results.best.length-limit)} more matches ({results.best.length-limit} remaining) →</button>:null}
      {results.related.length?<div className="adventure-related-results">
        {!results.surprise?<button type="button" aria-expanded={relatedOpen} className="adventure-related-toggle" onClick={()=>setRelatedOpen(open=>!open)}><span>{relatedOpen?"More ideas in ":"Explore more ideas in "}{regionName} ({results.related.length})</span><span aria-hidden="true">{relatedOpen?"−":"+"}</span></button>:null}
        {relatedOpen||results.surprise?<><p className="adventure-result-intro">These are other adventures in your selected region that may not match every preference. Check activities and costs before visiting.</p><div className="adventure-result-grid">{results.related.slice(0,relatedLimit).map(item=>renderResult(item,true))}</div>{!results.surprise&&results.related.length>relatedLimit?<button className="button reverse adventure-more-button" type="button" onClick={()=>setRelatedLimit(n=>n+3)}>Show {Math.min(3,results.related.length-relatedLimit)} more regional guides ({results.related.length-relatedLimit} remaining) →</button>:null}</>:null}
      </div>:null}
      </ToolSection>:null}
      {!results.best.length&&!results.related.length?<p>No exact AikenAdventures match yet. Explore the official suggestions above or the full Florida library.</p>:null}
      <Link className="text-link" href={guideHref}>Explore {regionName} guides</Link>
    </div>:null}
  </div>
 </section>;
}
