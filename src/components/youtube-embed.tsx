"use client";

import { useState } from "react";

type YoutubeEmbedProps = {
  videoId: string;
  title: string;
  caption: string;
};

/**
 * Click-to-load facade. The imported posts carry up to a dozen videos each, so
 * mounting real iframes up front would pull several megabytes of YouTube player
 * per article. The poster stays a static image until someone presses play.
 */
export function YoutubeEmbed({ videoId, title, caption }: YoutubeEmbedProps) {
  const [playing, setPlaying] = useState(false);
  /* maxresdefault is a true 16:9 frame but only exists for newer uploads. */
  const [poster, setPoster] = useState(`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`);
  const label = title || "Watch on YouTube";

  return (
    <figure className="video-figure">
      <div className="video-frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
            title={label}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${label}`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- YouTube already
                serves these posters at the right size; routing 213 of them through
                next/image would bill optimizations for no gain. */}
            <img
              src={poster}
              alt=""
              loading="lazy"
              decoding="async"
              onError={() => setPoster(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`)}
            />
            <span className="video-play" aria-hidden="true" />
            {title ? <span className="video-title">{title}</span> : null}
          </button>
        )}
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
