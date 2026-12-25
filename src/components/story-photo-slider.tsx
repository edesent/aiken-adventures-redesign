"use client";

import { useRef, useState } from "react";

type StoryPhoto = { src: string; alt: string };

export function StoryPhotoSlider({ photos, label }: { photos: StoryPhoto[]; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function move(index: number) {
    const el = track.current;
    if (!el) return;
    const target = (index + photos.length) % photos.length;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: target * el.clientWidth, behavior: reducedMotion ? "instant" : "smooth" });
    setActive(target);
  }

  return (
    <section aria-label={label} aria-roledescription="carousel" style={{
      margin: "20px 0 28px",
      borderRadius: 16,
      padding: "10px",
      background: "var(--sky-soft)",
      border: "1px solid var(--line)",
      overflow: "hidden",
    }}>
      <div ref={track} tabIndex={0} aria-label={label + " – swipe or use the arrow keys"}
        onScroll={() => {
          const el = track.current;
          if (el?.clientWidth) setActive(Math.max(0, Math.min(photos.length - 1, Math.round(el.scrollLeft / el.clientWidth))));
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(active + (event.key === "ArrowRight" ? 1 : -1));
          }
        }}
        style={{ display: "flex", overflowX: "auto", scrollSnapType: "x mandatory", scrollbarWidth: "none", borderRadius: 10, background: "var(--paper)" }}>
        {photos.map((photo, index) => (
          <div key={photo.src} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${photos.length}`}
            style={{ flex: "0 0 100%", minWidth: 0, scrollSnapAlign: "start", height: "clamp(210px, 44vw, 340px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img src={photo.src} alt={photo.alt || `${label}, photo ${index + 1}`} loading={index === 0 ? "eager" : "lazy"} decoding="async"
              style={{ display: "block", width: "100%", height: "100%", objectFit: "contain", borderRadius: 0 }} />
          </div>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginTop: 8 }}>
        <button type="button" aria-label="Previous photo" onClick={() => move(active - 1)} style={arrowStyle}>←</button>
        <span aria-live="polite" style={{ color: "var(--blue-dark)", fontSize: 13, fontWeight: 700, textAlign: "center" }}>
          {active + 1} / {photos.length} · Swipe to explore
        </span>
        <button type="button" aria-label="Next photo" onClick={() => move(active + 1)} style={arrowStyle}>→</button>
      </div>
    </section>
  );
}

const arrowStyle = {
  border: "1px solid var(--line)", borderRadius: 999, minWidth: 44, minHeight: 44,
  background: "#fff", color: "var(--blue-dark)", fontSize: 23, fontWeight: 700,
  cursor: "pointer", flexShrink: 0,
} as const;
