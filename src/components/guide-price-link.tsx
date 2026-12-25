"use client";

import Link from "next/link";
import {useEffect,useState} from "react";
import type {TicketPrice} from "@/lib/ticket-prices";

export function GuidePriceLink({href,quotes}:{href:string;quotes:TicketPrice[]}) {
  const [quote,setQuote]=useState<TicketPrice|undefined>();
  useEffect(()=>{
    const refresh=()=>setQuote(quotes.filter(q=>Date.parse(q.checkedAt)<=Date.now()&&Date.now()<Date.parse(q.expiresAt)).sort((a,b)=>a.amount-b.amount)[0]);
    refresh(); const timer=window.setInterval(refresh,15000);
    window.addEventListener("focus",refresh);
    return ()=>{window.clearInterval(timer);window.removeEventListener("focus",refresh)};
  },[quotes]);
  const price=quote?new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}).format(quote.amount):null;
  return <div style={{width:"100%"}}><Link href={href} className="button deal-primary" style={{width:"100%"}}>{price?`Find tickets starting at ${price}`:"Find tickets & pricing"}</Link>{quote?<p style={{fontSize:12,marginTop:8,color:"var(--muted)"}}>{quote.description}; {quote.unit}. Price may change.</p>:null}</div>
}
