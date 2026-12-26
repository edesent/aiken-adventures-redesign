"use client";
import {useState,useRef} from "react";
import Link from "next/link";
import catalog from "../../content/good-neighbor-hotels.json";
import {Stay22HotelMap} from "@/components/stay22-hotel-map";
import {VisualResourceLink} from "@/components/visual-resource-link";
import {stay22Link,type StayDestination} from "@/lib/stay22";
import styles from "./good-neighbor-hotel-directory.module.css";

const campaign="disney-good-neighbor-hotels";
function areaOf(location:string){if(location.includes("Lake Buena Vista"))return "Lake Buena Vista";if(location.includes("Kissimmee")||location.includes("Celebration"))return "Celebration / Kissimmee";if(location==="International Drive")return "International Drive";return "Orlando";}
const destinations:StayDestination[]=[
 {name:"Walt Disney World area",address:"Walt Disney World Resort, Lake Buena Vista, Florida"},
 {name:"Lake Buena Vista",address:"Lake Buena Vista, Florida"},
 {name:"Celebration / Kissimmee",address:"Celebration, Florida"},
 {name:"International Drive",address:"International Drive, Orlando, Florida"},
 {name:"Orlando",address:"Orlando, Florida"}
];
export function GoodNeighborHotelDirectory(){
 const [query,setQuery]=useState("");
 const [category,setCategory]=useState("All");
 const [area,setArea]=useState("All");
 const [mapArea,setMapArea]=useState(destinations[0].name);
 const mapRef=useRef<HTMLDivElement>(null);
 const hotels=catalog.hotels.filter(h=>(category==="All"||h.category.split(", ").includes(category))&&(area==="All"||areaOf(h.location)===area)&&h.name.toLowerCase().includes(query.toLowerCase().trim()));
 return <section className={styles.directory} id="good-neighbor-hotel-directory" aria-labelledby="good-neighbor-heading">
   <p className="eyebrow">Find the best fit for your family's stay</p>
   <h2 id="good-neighbor-heading">All {catalog.hotels.length} Disney Good Neighbor hotels</h2>
   <p>Source: <a className="text-link" href={catalog.source} target="_blank" rel="noopener noreferrer">Disney’s official Good Neighbor hotel directory</a>, checked Dec. 26, 2026. The property classifications below are the directory’s categories, not independent price ratings. Confirm hotel status, rates and amenities for your dates.</p>
   <div ref={mapRef} id="good-neighbor-map"><Stay22HotelMap destinations={destinations} campaign={campaign} selectedCity={mapArea} onCityChange={setMapArea}/></div>
   <div className={styles.tip}><strong>Compare your nightly budget on the live map.</strong><p>Try a target of under $125, $125–$199, or $200+ per night, then compare the total with fees and parking included. These are planning ranges, not quoted hotel rates. The map also includes other nearby hotels, so verify the property name against the directory.</p></div>
   <div className={styles.filters}>
     <label>Search hotel name<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. Fairfield, Rosen, Hilton"/></label>
     <label>Hotel category<select value={category} onChange={e=>setCategory(e.target.value)}>{["All","Standard","Suites","Premium","Resort"].map(x=><option key={x}>{x}</option>)}</select></label>
     <label>Area<select value={area} onChange={e=>setArea(e.target.value)}>{["All",...destinations.slice(1).map(d=>d.name)].map(x=><option key={x}>{x}</option>)}</select></label>
   </div>
   <p className={styles.count} aria-live="polite">{hotels.length} of {catalog.hotels.length} hotels</p>
   <div className={styles.list}>{hotels.map(h=>{
     const neighborhood=areaOf(h.location);
     const location=destinations.find(d=>d.name===neighborhood)??destinations[0];
     const directoryHref="https://www.wdwgoodneighborhotels.com/"+h.slug;
     return <article className={styles.hotel} key={h.slug}>
       <p className="eyebrow">{h.category} · {h.location}</p>
       <h3>{h.name}</h3>
       <div className={styles.actions}>
         <a className="button" href={stay22Link(location.address,campaign,h.name)} target="_blank" rel="sponsored noopener noreferrer">Compare nightly rates ↗</a>
         <a className="text-link" href={directoryHref} target="_blank" rel="noopener noreferrer">Official hotel details ↗</a>
         <button type="button" className={styles.mapButton} onClick={()=>{setMapArea(neighborhood);mapRef.current?.scrollIntoView({block:"start",behavior:"smooth"});}}>Show area on map</button>
       </div>
     </article>
   })}</div>
   {hotels.length===0?<p>No hotels match those filters. Try another area, category or name.</p>:null}
   <p className={styles.note}>Rate links use our Stay22 booking partner and may earn us a commission at no extra cost to you. A provider may show nearby alternatives when the exact property is unavailable. Always confirm the hotel name, check-in dates, occupancy, fees and final total before booking.</p>
   <Link className="button reverse" href="/parks/disney-world#resort-hotels">Back to all Disney lodging options</Link>
 </section>;
}
