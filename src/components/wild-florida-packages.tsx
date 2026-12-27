"use client";
import {PricingDisclosure} from "@/components/pricing-disclosure";
import {useEffect,useState} from "react";
import type {TicketPrice} from "@/lib/ticket-prices";

const groups=[
 {title:"Safari, BBQ & souvenir photos",intro:"All four Groupon packages include the safari and Alligator Park. Choose the exact package on the seller’s page.",match:"wild-florida-4-8",cta:"Compare safari packages on Groupon",affiliate:true},
 {title:"Alligator Park & extras",intro:"For a smaller adventure, choose admission with feed or lunch. These listed Groupon options do not include an airboat ride.",match:"wild-florida-5",cta:"Compare Alligator Park packages on Groupon",affiliate:true},
 {title:"Official safari, airboat & adventure packages",intro:"Compare direct admission, resident rates, airboat trips and the larger bundles. Check availability on the official booking page; reservations are required for tours.",match:"wildfloridairboats.com/tickets",cta:"Check official tickets & availability",affiliate:false}
];
const money=(n:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}).format(n);
export function WildFloridaPackages({quotes}:{quotes:TicketPrice[]}){
 const [now,setNow]=useState(0);
 useEffect(()=>{const update=()=>setNow(Date.now());update();const timer=window.setInterval(update,15000);window.addEventListener("focus",update);return()=>{window.clearInterval(timer);window.removeEventListener("focus",update)};},[]);
 const pretty=(q:TicketPrice)=>q.offerLabel==="Compare safari offers"?"Safari package for one":q.offerLabel==="Compare gator park & airboat options"?"Alligator Park and feed for one":q.offerLabel.replace(/^Official /,"");
 return <div style={{display:"grid",gap:20}}>{groups.map((g,index)=>{
   const rows=quotes.filter(q=>q.source.endsWith(g.match));
   if(!rows.length)return null;
   return <PricingDisclosure key={g.match} level={3} eyebrow={g.affiliate?"Groupon deals":"Book direct"} title={g.title} hint={`${rows.length} package option${rows.length===1?"":"s"} to compare`} initialOpen={index===0}><p>{g.intro}</p>
    <div style={{display:"grid",gap:0,margin:"12px 0 18px"}}>{rows.map(q=>{
      const fresh=now>0&&Date.parse(q.checkedAt)<=now&&now<Date.parse(q.expiresAt);
      return <div key={q.offerLabel} style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) auto",gap:12,borderTop:"1px solid #d4e3e9",padding:"12px 0",alignItems:"start"}}>
        <div><strong>{pretty(q)}</strong>{fresh?<p style={{fontSize:".9rem",margin:"5px 0",color:"var(--muted)"}}>{q.description}</p>:null}</div>
        <div style={{textAlign:"right",whiteSpace:"nowrap"}}>{fresh?<><strong style={{fontSize:"1.25rem",color:"#ac421c"}}>{money(q.amount)}</strong><br/><small>{q.unit}</small></>:<small>Check seller</small>}</div>
      </div>;
    })}</div>
    <a href={rows[0].href} className="button deal-primary" target="_blank" rel={g.affiliate?"sponsored noopener noreferrer":"noopener noreferrer"}>{g.cta}</a>{g.affiliate?<p style={{fontSize:13,lineHeight:1.45,color:"#536675",margin:"7px 0 0"}}>We may earn a commission if you book through this link, at no extra cost to you.</p>:null}
   </PricingDisclosure>;
 })}<p style={{fontSize:".9rem",color:"var(--muted)"}}>Prices shown are the latest verified public listings, before optional coupons. Taxes, fees, age restrictions and booking availability may vary. No current Groupon airboat package was confirmed; compare official tours above. An Entertainment.com Wild Florida deal was not found when checked.</p></div>
}
