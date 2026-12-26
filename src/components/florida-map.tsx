"use client";

import Image from "next/image";
import Link from "next/link";
import { VideoCard } from "@/components/video-card";
import { useMemo, useState } from "react";
import { FLORIDA_PATH, FLORIDA_VIEWBOX } from "@/lib/florida-shape";
import { REGIONS, type Place, type RegionKey } from "@/lib/places";

type FloridaMapProps = {
  places: Place[];
  /** Pin opened on first paint. */
  initial?: string;
  kind?: "article" | "video";
};

/**
 * Every city guide pinned where it actually is. Pins are real buttons, so the
 * map works from the keyboard, and the same places are listed underneath for
 * anyone who would rather read than aim at a dot.
 */
export function FloridaMap({ places, initial = "Orlando", kind = "article" }: FloridaMapProps) {
  const noun = kind === "video" ? "video" : "guide";
  const [region, setRegion] = useState<RegionKey | "all">("all");
  const [activeName, setActiveName] = useState(initial);
  const active = places.find((place) => place.name === activeName) ?? places[0];

  const counts = useMemo(() => {
    const tally = new Map<string, number>();
    for (const place of places) tally.set(place.region, (tally.get(place.region) ?? 0) + place.guides.length);
    return tally;
  }, [places]);

  const visible = region === "all" ? places : places.filter((place) => place.region === region);
  const totalGuides = places.reduce((sum, place) => sum + place.guides.length, 0);
  const { width, height } = FLORIDA_VIEWBOX;

  function pickRegion(next: RegionKey | "all") {
    setRegion(next);
    if (next !== "all" && active.region !== next) {
      const first = places.find((place) => place.region === next);
      if (first) setActiveName(first.name);
    }
  }

  return (
    <div className="fmap">
      <div className="fmap-chips" role="group" aria-label="Filter by region">
        <button type="button" aria-pressed={region === "all"} onClick={() => pickRegion("all")}>
          All of Florida <span>{totalGuides}</span>
        </button>
        {REGIONS.map((entry) => (
          <button key={entry.key} type="button" aria-pressed={region === entry.key} disabled={kind === "video" && !(counts.get(entry.key) ?? 0)} onClick={() => pickRegion(entry.key)}>
            {entry.label} <span>{counts.get(entry.key) ?? 0}</span>
          </button>
        ))}
      </div>

      <div className="fmap-stage">
        <div className="fmap-canvas">
          <svg viewBox={`-14 -6 ${width + 28} ${height + 20}`} role="group" aria-label={`Map of Florida with a pin for each place we have a ${noun} for`}>
            <path className="fmap-shadow" d={FLORIDA_PATH} transform="translate(5 7)" />
            <path className="fmap-land" d={FLORIDA_PATH} />
            {places.map((place) => {
              const dimmed = region !== "all" && place.region !== region;
              const isActive = place.name === active.name;
              const r = 5 + Math.min(place.guides.length, 6) * 0.9;

              return (
                <g
                  key={place.name}
                  className={`fmap-pin${isActive ? " is-active" : ""}${dimmed ? " is-dim" : ""}`}
                  transform={`translate(${place.x} ${place.y})`}
                  role="button"
                  tabIndex={dimmed ? -1 : 0}
                  aria-label={`${place.name}: ${place.guides.length} ${place.guides.length === 1 ? noun : noun+"s"}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveName(place.name)}
                  onMouseEnter={() => setActiveName(place.name)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setActiveName(place.name);
                    }
                  }}
                >
                  <circle className="fmap-hit" r={13} />
                  {isActive ? <circle className="fmap-ring" r={r + 7} /> : null}
                  <circle className="fmap-dot" r={r} />
                </g>
              );
            })}
            {/* Drawn last so the label always sits above neighbouring pins. */}
            <g className="fmap-label" transform={`translate(${active.x} ${active.y})`} aria-hidden="true">
              <text
                x={active.x > width - 190 ? -16 : 16}
                y={5}
                textAnchor={active.x > width - 190 ? "end" : "start"}
              >
                {active.name}
              </text>
            </g>
          </svg>
        </div>

        <aside className="fmap-panel" aria-live="polite">
          <p className="fmap-panel-region">{REGIONS.find((entry) => entry.key === active.region)?.label}</p>
          <h3>{active.name}</h3>
          <ul>
            {active.guides.map((guide) => (
              <li key={guide.slug}>
                {kind==="video" && guide.videoId ? <VideoCard id={guide.videoId} title={guide.title} variant="list" /> :
                  <Link href={`/${guide.slug}`}>
                    <span className="fmap-thumb"><Image src={guide.image} alt="" fill sizes="120px" /></span>
                    <span><small className="map-article-type">Read article</small>{guide.title}</span>
                  </Link>
                }
              </li>
            ))}
          </ul>
          {kind==="video"?active.playlistIds?.map((pid,index)=><p key={pid}><a className="text-link" href={`https://www.youtube.com/playlist?list=${pid}`} target="_blank" rel="noopener noreferrer">Full original playlist{active.playlistIds!.length>1?` ${index+1}`:""} →</a></p>):null}
        </aside>
      </div>

      <ul className="fmap-list" aria-label={`Places with a ${noun}`}>
        {visible.map((place) => (
          <li key={place.name}>
            <button
              type="button"
              className={place.name === active.name ? "is-active" : undefined}
              onClick={() => setActiveName(place.name)}
            >
              {place.name}
              <span>{place.guides.length}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
