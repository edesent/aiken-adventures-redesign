"use client";

import { useEffect, useRef, useState } from "react";

type Quote = { quote: string; by?: string; sourceUrl?: string };

export function ViewerTestimonials({ quotes, variant="viewer" }: { quotes: Quote[]; variant?:"viewer"|"partner" }) {
  const partner=variant==="partner";
  const label=partner?"Partner testimonials":"Viewer testimonials";
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [slideHeight, setSlideHeight] = useState<number | undefined>(undefined);
  const current = useRef(0);
  const count = quotes.length;

  const move = (index: number, smooth = true) => {
    const el = track.current;
    if (!el || count < 1) return;
    const next = (index + count) % count;
    current.current = next;
    setActive(next);
    el.scrollTo({ left: next * el.clientWidth, behavior: smooth ? "smooth" : "instant" });
  };

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (partner || reduced.matches || paused || interacting || count < 2) return;
    const interval = window.setInterval(() => {
      const el = track.current;
      if (!el || document.hidden) return;
      const next = (current.current + 1) % count;
      current.current = next;
      setActive(next);
      el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
    }, 8000);
    return () => window.clearInterval(interval);
  }, [partner, paused, interacting, count]);

  useEffect(() => {
    const el = track.current;
    const slide = el?.children.item(active) as HTMLElement | null;
    if (!slide) return;
    const measure = () => setSlideHeight(Math.ceil(slide.getBoundingClientRect().height));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(slide);
    return () => observer.disconnect();
  }, [active, count]);

  if (!count) return null;
  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}
      onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)} onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setInteracting(false);
      }} style={{ borderRadius: 22, background: partner?"#fff":"#fff5e4", border: partner?"1px solid #e4ecef":"1px solid #f3dfcf", overflow: "hidden" }}>
      <div ref={track} tabIndex={0} aria-label={"Swipe through "+label.toLowerCase()}
        onScroll={() => {
          const el = track.current;
          if (el && el.clientWidth > 0) {
            const index = Math.max(0, Math.min(count - 1, Math.round(el.scrollLeft / el.clientWidth)));
            current.current = index;
            setActive(index);
          }
        }}
        onTouchStart={() => setPaused(true)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            setPaused(true);
            move(current.current + (event.key === "ArrowRight" ? 1 : -1), !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
          }
        }}
        style={{ display:"flex", alignItems:"flex-start", height:slideHeight, overflowX:"auto", overflowY:"hidden", scrollSnapType:"x mandatory", scrollbarWidth:"none", overscrollBehaviorX:"contain" }}>
        {quotes.map((entry, index) => (
          <figure key={index} role="group" aria-roledescription="slide" aria-label={`${index+1} of ${count}`}
            style={{ flex:"0 0 100%", minWidth:0, margin:0, boxSizing:"border-box", scrollSnapAlign:"start",
              display:"flex",flexDirection:"column",justifyContent:"center", minHeight:230, padding:"clamp(24px,5vw,54px)", color:"#153f55" }}>
            <span aria-hidden="true" style={{ color:"#d66545", fontSize:"3.75rem",lineHeight:".75",fontFamily:"Georgia,serif" }}>“</span>
            <blockquote style={{ margin:"14px 0 18px",fontSize:"clamp(1.1rem,2.5vw,1.8rem)",fontWeight:partner?400:650,lineHeight:1.45,overflowWrap:"anywhere" }}>{entry.quote}</blockquote>
            {entry.by ? <figcaption style={{ fontSize:partner?"1rem":".93rem",color:partner?"#a84429":"#4b6271",fontWeight:partner?800:600,fontFamily:partner?"var(--condensed)":undefined }}>{entry.by}</figcaption> : null}
            {entry.sourceUrl ? <a href={entry.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-link" style={{alignSelf:"flex-start",marginTop:16,fontSize:".93rem"}}>Read full comment on YouTube</a> : null}
          </figure>
        ))}
      </div>
      {count>1?<div style={{ display:"flex",justifyContent:"center",alignItems:"center",flexWrap:"wrap",gap:12,padding:"0 16px 18px" }}>
        <button type="button" aria-label="Previous testimonial" className="button light" onClick={() => {setPaused(true);move(current.current-1,!window.matchMedia("(prefers-reduced-motion: reduce)").matches);}}>←</button>
        <span style={{ fontSize:".88rem",fontWeight:700,color:"#153f55" }}>{active+1} / {count}</span>
        <button type="button" aria-label="Next testimonial" className="button light" onClick={() => {setPaused(true);move(current.current+1,!window.matchMedia("(prefers-reduced-motion: reduce)").matches);}}>→</button>
        {!partner?<button type="button" aria-label={paused ? "Resume automatic rotation" : "Pause automatic rotation"} className="button light" onClick={() => setPaused(!paused)}>{paused ? "Play" : "Pause"}</button>:<span style={{fontSize:".82rem",color:"#456576",fontWeight:700}}>Swipe to see more</span>}
      </div>:null}
    </div>
  );
}
