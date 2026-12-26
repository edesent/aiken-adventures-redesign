"use client";

import { useEffect, useState, type ReactNode } from "react";

type ArchiveCard = { slug: string; card: ReactNode };

const LIMIT = 3;

function shuffledIndices(length: number) {
  const indices = Array.from({ length }, (_, index) => index);
  // Fisher–Yates: choose without replacement, never repeat a card in one row.
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices.slice(0, LIMIT);
}

export function RollingArticles({ candidates }: { candidates: ArchiveCard[] }) {
  const [indices, setIndices] = useState(() =>
    Array.from({ length: Math.min(LIMIT, candidates.length) }, (_, index) => index)
  );

  useEffect(() => {
    const refresh = () => setIndices(shuffledIndices(candidates.length));
    // Run only on the client so every arrival can get a new selection without
    // invalidating the cached homepage or risking a hydration mismatch.
    const initial = window.setTimeout(refresh, 0);
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) refresh();
    };
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.clearTimeout(initial);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [candidates.length]);

  if (!candidates.length) return null;

  return (
    <section className="section-wrap" aria-labelledby="rolling-articles-heading">
      <div className="section-heading split">
        <div>
          <p className="eyebrow">Explore something different</p>
          <h2 id="rolling-articles-heading">From the archives</h2>
          <p>Rediscover family adventures, favorite places and practical travel tips. A fresh mix every visit.</p>
        </div>
        <button className="button light" type="button" onClick={() => setIndices(shuffledIndices(candidates.length))}>
          Show me more
        </button>
      </div>
      <div className="card-grid" aria-live="polite">
        {indices.map(index => {
          const entry = candidates[index];
          return entry ? <div key={entry.slug} style={{display:"contents"}}>{entry.card}</div> : null;
        })}
      </div>
    </section>
  );
}
