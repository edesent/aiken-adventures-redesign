"use client";

import { useState } from "react";

type VideoCardProps = {
  id: string;
  title: string;
  /** Small line under the title: "2 days ago · 640 views". */
  meta?: string;
  /** Sticker in the corner of the poster, e.g. "New". */
  flag?: string;
  variant?: "card" | "feature" | "rail" | "list";
  eager?: boolean;
  /** Optional bounded clip of the original published video. */
  start?: number;
  end?: number;
  posterSrc?: string;
  anchorId?: string;
};

/**
 * Poster that turns into the real player on click. YouTube's player is heavy,
 * so nothing from youtube.com loads until someone actually presses play.
 */
export function VideoCard({ id, title, meta, flag, variant = "card", eager = false, start, end, posterSrc, anchorId }: VideoCardProps) {
  const [playing, setPlaying] = useState(false);
  const large = variant === "feature";
  const [poster, setPoster] = useState(posterSrc ?? `https://i.ytimg.com/vi/${id}/${large ? "maxresdefault" : "sddefault"}.jpg`);

  return (
    <article id={anchorId} className={`vcard vcard-${variant}${playing ? " vcard-playing" : ""}`}>
      <div className="vcard-frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${start !== undefined ? `&start=${Math.max(0,Math.floor(start))}` : ""}${end !== undefined ? `&end=${Math.floor(end)}` : ""}`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- YouTube already
                serves posters at the right size; next/image would only re-bill them. */}
            <img
              src={poster}
              alt=""
              loading={eager ? "eager" : "lazy"}
              decoding="async"
              onError={() => {
                if (!poster.includes("hqdefault")) setPoster(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`);
              }}
            />
            <span className="vcard-play" aria-hidden="true" />
            <span className="content-kind content-kind-video" aria-hidden="true">▶ WATCH VIDEO</span>
            {flag ? <span className="vcard-flag">{flag}</span> : null}
          </button>
        )}
      </div>
      <div className="vcard-body">
        <h3>{title}</h3>
        {meta ? <p>{meta}</p> : null}
      </div>
    </article>
  );
}
