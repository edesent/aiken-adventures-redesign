"use client";

import { useEffect, useState } from "react";
import type { ParkOffer } from "@/lib/park-guides";
import type { TicketPrice } from "@/lib/ticket-prices";

export function PriceButton({offer, quote, primary=false, merchantLabel}: {offer:ParkOffer; quote?:TicketPrice; primary?:boolean; merchantLabel?:string}) {
  const [fresh,setFresh]=useState(false);
  useEffect(()=>{
    const refresh=()=>setFresh(Boolean(quote && Number.isFinite(quote.amount) && quote.amount > 0 && quote.href===offer.href && quote.offerLabel===offer.label && Date.parse(quote.checkedAt)<=Date.now() && Date.now()<Date.parse(quote.expiresAt)));
    refresh();
    const timer=window.setInterval(refresh,15_000);
    window.addEventListener("focus",refresh);
    document.addEventListener("visibilitychange",refresh);
    return ()=>{window.clearInterval(timer);window.removeEventListener("focus",refresh);document.removeEventListener("visibilitychange",refresh);};
  },[quote,offer.href,offer.label]);
  const price=quote&&fresh?new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}).format(quote.amount):null;
  const checked=quote&&fresh?new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}).format(new Date(quote.checkedAt)):null;
  const label=merchantLabel ? (price ? `${merchantLabel} · from ${price}` : merchantLabel) : price ? `Buy now (from ${price})` : "Check current pricing";
  return <div style={{width:"100%"}}>
    {price && quote ? <div style={{marginBottom:12,fontSize:14,color:"var(--muted)"}}>
      <strong>{quote.description}</strong><br/>{quote.unit}. {quote.tax}
    </div>:null}
    <a className={`button ${primary?"deal-primary":"reverse"}`} href={offer.href} target="_blank" rel={offer.affiliate?"sponsored noopener noreferrer":"noopener noreferrer"} aria-label={`${label}: ${offer.label}${price&&quote?", "+quote.description+" "+quote.unit:""}`} style={{width:"100%"}}>{label}</a>
    {(price&&quote)||offer.affiliate?<div style={{fontSize:13,lineHeight:1.45,color:"#536675",marginTop:7}}>{price&&quote?<span>Checked {checked}. Price may change; confirm at checkout.</span>:null}{offer.affiliate?<span style={{display:"block",marginTop:price?3:0}}>We may earn a commission if you book through this link, at no extra cost to you.</span>:null}</div>:null}
  </div>;
}
