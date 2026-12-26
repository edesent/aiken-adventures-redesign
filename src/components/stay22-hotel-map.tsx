"use client";
import {useState} from "react";
import "./stay22-hotel-map.css";
import type {StayDestination} from "@/lib/stay22";
import {stay22Link,stay22MapUrl} from "@/lib/stay22";
import {VisualResourceLink} from "@/components/visual-resource-link";

type Props={destinations:StayDestination[];campaign:string;hotels?:[string,string][];selectedCity?:string;onCityChange?:(city:string)=>void;onDestinationSearch?:(destination:string)=>void};
export function Stay22HotelMap({destinations,campaign,hotels=[],selectedCity,onCityChange,onDestinationSearch}:Props){
 const [choice,setChoice]=useState("");
 const [destinationQuery,setDestinationQuery]=useState("");
 const [loaded,setLoaded]=useState(false);
 const location=(selectedCity!==undefined?destinations.find(d=>d.name===selectedCity):destinations.find(d=>d.address===choice))??destinations[0];
 if(!location)return null;
 const slug=campaign.slice(0,100);
 return <section className="stay22-card" aria-labelledby="stay22-heading">
   <div className="stay22-title">
     <span className="stay22-icon" aria-hidden="true"><svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2.8"><path d="M7 35V16l12-6 11 7 11-5v19l-11 6-11-7-12 5Z" strokeLinejoin="round"/><path d="M19 10v20m11-13v20"/><path d="M26 9c0-4 3-7 7-7s7 3 7 7c0 5-7 12-7 12S26 14 26 9Z" fill="#ffd98b" stroke="#153f55"/><circle cx="33" cy="9" r="2" fill="#153f55" stroke="none"/></svg></span>
     <div><p className="eyebrow">Make a weekend of it</p><h2 id="stay22-heading">{destinations.length>1?"Find your family’s stay":`Find a place to stay near ${location.name}`}</h2></div>
   </div>
   <p>Compare nearby hotels and vacation rentals, choose dates and view current prices on our interactive map.</p>
   {onDestinationSearch?<form className="stay22-location" onSubmit={e=>{e.preventDefault();const query=destinationQuery.trim();if(!query)return;onDestinationSearch(query);setLoaded(true);}}><label htmlFor="stay22-world-search">Search anywhere in the world</label><input id="stay22-world-search" value={destinationQuery} onChange={e=>setDestinationQuery(e.target.value)} placeholder="City and country, e.g. Paris, France" required maxLength={120}/><button className="button" type="submit" disabled={!destinationQuery.trim()}>Explore hotels →</button><small>Or choose one of the places we’ve featured below.</small></form>:null}
   {destinations.length>1?<label className="stay22-location">{onDestinationSearch?"Featured & searched destinations":"Choose your destination"}<select value={location.address} onChange={e=>{setChoice(e.target.value);const destination=destinations.find(d=>d.address===e.target.value);if(destination)onCityChange?.(destination.name);}}>{destinations.map(d=><option key={d.name} value={d.address}>{d.name}</option>)}</select></label>:null}
   {loaded?<div className="stay22-map-viewport"><iframe key={location.address} title={`Hotels and vacation rentals near ${location.name}, powered by Stay22`} src={stay22MapUrl(location,slug)} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div>:<div className="stay22-map-placeholder">
     <div className="stay22-map-illustration" aria-hidden="true"><i/><i/><i/><i/><b>⌖</b></div>
     <div><strong>Explore stays near {location.name}</strong><p>Open the live map to see nearby options.</p><button className="button" type="button" onClick={()=>setLoaded(true)}>Show hotel map →</button></div>
   </div>}
   <a className="text-link stay22-search" href={stay22Link(location.address,slug)} target="_blank" rel="sponsored noopener noreferrer">Compare hotel prices near {location.name} ↗</a>
   {hotels.length?<details className="stay22-recommendations"><summary>Check rates for the hotels in this guide <span>({hotels.length})</span></summary><ul>{hotels.map(([name,area])=><li key={name}><a href={stay22Link(area,slug,name)} target="_blank" rel="sponsored noopener noreferrer"><span>{name}<small>{area}</small></span><b>Compare rates ↗</b></a></li>)}</ul><p>Booking partners may show similar nearby options if a specific property is unavailable.</p></details>:null}
   <p className="stay22-disclosure">Affiliate disclosure: We may earn a commission on eligible bookings at no additional cost to you. Maps and hotel listings are provided by Stay22; opening the map connects to its service. <a href="https://www.stay22.com/privacy" target="_blank" rel="noopener noreferrer">Privacy information</a>. Confirm final rates and availability with the booking provider.</p>
 </section>;
}
