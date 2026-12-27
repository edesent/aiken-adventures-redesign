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
       <VisualResourceLink kind="hotel" affiliate href={stay22Link(location.address,campaign,h.name)} title={h.name} description={h.category+" · "+h.location} label="Compare nightly rates"/>
       <div className={styles.actions}>
         <a className="text-link" href={directoryHref} target="_blank" rel="noopener noreferrer">Official hotel details ↗</a>
         <button type="button" className={styles.mapButton} onClick={()=>{setMapArea(neighborhood);mapRef.current?.scrollIntoView({block:"start",behavior:"smooth"});}}>Show area on map</button>
       </div>
     </article>
   })}</div>
   {hotels.length===0?<p>No hotels match those filters. Try another area, category or name.</p>:null}
   <p className={styles.note}>Rate links use our Stay22 booking partner and may earn us a commission at no extra cost to you. A provider may show nearby alternatives when the exact property is unavailable. Always confirm the hotel name, check-in dates, occupancy, fees and final total before booking.</p>
   <div className={styles.tip}><h3>Want to compare other hotels near Disney World?</h3><p>The map below shows available nearby hotels and vacation rentals, including properties that are not Disney Good Neighbor hotels. Use the verified directory above if Good Neighbor status is important to you.</p><p>Try a nightly budget of under $125, $125–$199, or $200+ and compare the total including fees and parking. These are planning ranges, not hotel rate quotes.</p></div>
   <div ref={mapRef} id="good-neighbor-map"><Stay22HotelMap destinations={destinations} campaign={campaign} selectedCity={mapArea} onCityChange={setMapArea}/></div>
   <Link className="button reverse" href="/parks/disney-world#resort-hotels">Back to all Disney lodging options</Link>
 </section>;
}
