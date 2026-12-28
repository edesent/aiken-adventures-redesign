"use client";

import Link from "next/link";
import {useEffect,useState} from "react";
import type {TicketPrice} from "@/lib/ticket-prices";

export function GuidePriceLink({href,quotes,compact=false,caption}:{href:string;quotes:TicketPrice[];compact?:boolean;caption?:string}) {
  const [quote,setQuote]=useState<TicketPrice|undefined>();
  useEffect(()=>{
    const refresh=()=>{const eligible=quotes.filter(q=>Number.isFinite(q.amount)&&q.amount>0&&Date.parse(q.checkedAt)<=Date.now()&&Date.now()<Date.parse(q.expiresAt)&&!/annual pass|seasonal pass|all.day dining|admission not included|add-on|upgrade alone|Florida ID required|residency proof required|Florida resident|membership required|child combo/i.test(q.offerLabel+" "+q.description)&&!/^\s*(?:weekday\s+|regular\s+)?child\s+age/i.test(q.description)&&!/child ages?\s+\d+\s*(?:[–-]\s*\d+)?\s*;/i.test(q.description));const day=eligible.filter(q=>!/(?:[2-9]|two|three|four)[ -]day (?:package|ticket)|multi.attraction pass/i.test(q.description));setQuote((day.length?day:eligible).sort((a,b)=>a.amount-b.amount)[0]);};
    refresh(); const timer=window.setInterval(refresh,15000);
    window.addEventListener("focus",refresh);
    return ()=>{window.clearInterval(timer);window.removeEventListener("focus",refresh)};
  },[quotes]);
  const packageOnly=Boolean(quote&&/(?:[2-9]|two|three|four)[ -]day (?:package|ticket)|multi.attraction pass/i.test(quote.description));
  const checked=quote?new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",month:"short",day:"numeric",year:"numeric"}).format(new Date(quote.checkedAt)):null;
  const price=quote?new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}).format(quote.amount):null;
  if(compact) return <div className="homepage-price-link"><p className="homepage-price-caption" title={quote?`${quote.description}; ${quote.unit}. Price may change.`:caption??"Compare current ticket options."}>{quote?`${quote.description}; ${quote.unit}.`:caption??"Compare current ticket options."}</p><Link href={href} className="button deal-primary" aria-label={price?`Find tickets starting at ${price}: ${quote?.description}`:"Find tickets and pricing"}>{price?`${packageOnly?"Package":"Tickets"} from ${price}`:"Find tickets & pricing"}</Link></div>;
  return <div style={{width:"100%"}}><Link href={href} className="button deal-primary" style={{width:"100%"}}>{price?`${packageOnly?"Package":"Find tickets"} starting at ${price}`:"Find tickets & pricing"}</Link>{quote?<p style={{fontSize:12,marginTop:8,color:"var(--muted)"}}>{quote.description}; {quote.unit}. Checked {checked}. Price may change.</p>:null}</div>
}
