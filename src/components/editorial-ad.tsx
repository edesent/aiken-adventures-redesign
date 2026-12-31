"use client";

import { useEffect, useRef } from "react";

const PUBLISHER = "ca-pub-4509113601963586";
const SLOT = "7901546755";

export function EditorialAd() {
  const slot = useRef<HTMLModElement>(null);
  useEffect(() => {
    const element = slot.current;
    if (!element || element.dataset.adRequested || element.dataset.adsbygoogleStatus) return;
    // Google's published European consent and US opt-out messages control its ad requests.
    // Auto ads are disabled in AdSense; only this editorial placement requests a display ad.
    if (!document.getElementById("aiken-editorial-adsense")) {
      const script = document.createElement("script");
      script.id = "aiken-editorial-adsense";
      script.async = true;
      script.crossOrigin = "anonymous";
      script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + PUBLISHER;
      document.head.appendChild(script);
    }
    const google = window as Window & { adsbygoogle?: unknown[] };
    try {
      element.dataset.adRequested = "true";
      (google.adsbygoogle = google.adsbygoogle || []).push({});
    } catch {
      // Do not retry the same element or interrupt the reading experience.
    }
  }, []);

  return (
    <section aria-label="Advertisement" style={{margin:"2rem auto",width:"min(100% - 2rem, 970px)",textAlign:"center"}}>
      <p style={{fontSize:"0.72rem",letterSpacing:"0.08em",color:"#52636d",textTransform:"uppercase",margin:"0 0 0.5rem"}}>Advertisement</p>
      <ins ref={slot} className="adsbygoogle" style={{display:"block",width:"100%"}} data-ad-client={PUBLISHER} data-ad-slot={SLOT} data-ad-format="horizontal" data-full-width-responsive="false" />
    </section>
  );
}
