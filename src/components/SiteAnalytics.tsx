"use client";

import { useEffect, useState } from "react";

type Consent = "granted" | "denied";
const storageKey = "site-analytics-consent-v1";

export default function SiteAnalytics({measurementId, privacyHref}: {measurementId:string;privacyHref?:string}) {
  const [choice, setChoice] = useState<Consent | null | undefined>(undefined);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(storageKey); } catch {}
    setChoice(saved === "granted" || saved === "denied" ? saved : null);
  }, []);

  useEffect(() => {
    if (choice !== "granted" && choice !== "denied") return;
    const w = window as unknown as Window & {dataLayer?:unknown[];gtag?:(...args:unknown[])=>void;[key:string]:unknown};
    const disabledKey = "ga-disable-" + measurementId;
    w[disabledKey] = choice === "denied";
    if (choice === "denied") {
      w.gtag?.("consent", "update", {analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
      return;
    }
    if (document.getElementById("site-analytics-tag")) {
      w.gtag?.("consent", "update", {analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
      return;
    }
    w.dataLayer = w.dataLayer || [];
    w.gtag = function() { w.dataLayer!.push(arguments); };
    w.gtag("consent", "default", {analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
    w.gtag("consent", "update", {analytics_storage:"granted"});
    w.gtag("js", new Date());
    w.gtag("config", measurementId, {allow_google_signals:false,allow_ad_personalization_signals:false});
    const tag = document.createElement("script");
    tag.id = "site-analytics-tag";
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
    document.head.appendChild(tag);
  }, [choice, measurementId]);

  function decide(value: Consent) {
    try { localStorage.setItem(storageKey, value); } catch {}
    setChoice(value);
    setOpen(false);
  }

  if (choice === undefined) return null;
  const buttonStyle = {border:"1px solid #31566b",borderRadius:6,padding:"8px 12px",fontSize:"0.88rem",fontWeight:600,cursor:"pointer"};
  return choice === null || open ? (
    <aside aria-label="Website analytics preferences" style={{position:"fixed",zIndex:90,bottom:12,left:12,right:12,maxWidth:410,background:"#fff",color:"#153042",border:"1px solid #b7c9d3",borderRadius:12,padding:16,boxShadow:"0 4px 20px #0002"}}>
      <strong>Help us improve this website</strong>
      <p style={{fontSize:"0.9rem",margin:"8px 0 12px"}}>With your permission, we use Google Analytics to understand visits and improve the site. You can decline optional analytics or change your choice anytime. {privacyHref ? <a href={privacyHref} style={{textDecoration:"underline"}}>Privacy policy.</a> : null}</p>
      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
        <button type="button" style={{...buttonStyle,background:"#31566b",color:"#fff"}} onClick={()=>decide("granted")}>Allow analytics</button>
        <button type="button" style={{...buttonStyle,background:"#fff",color:"#153042"}} onClick={()=>decide("denied")}>Decline</button>
      </div>
    </aside>
  ) : (
    <button type="button" onClick={()=>setOpen(true)} style={{...buttonStyle,position:"fixed",bottom:10,left:10,zIndex:80,background:"#fff",color:"#153042",fontSize:"0.72rem"}}>Analytics settings</button>
  );
}
