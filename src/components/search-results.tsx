"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import type { SearchEntry } from "@/lib/search-index";

export function SearchResults({ index }: { index: SearchEntry[] }) {
  const initial = useSearchParams().get("q") ?? "";
  const [query, setQuery] = useState(initial);

  const matches = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);

    if (!terms.length) {
      return [];
    }

    return index.filter((entry) => terms.every((term) => entry.haystack.includes(term)));
  }, [index, query]);

  return (
    <>
      <div className="search-box">
        <label htmlFor="search-query">Search all guides</label>
        <input
          id="search-query"
          type="search"
          value={query}
          autoFocus
          placeholder="Try “springs”, “Legoland”, or “packing”"
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <p className="search-status" role="status">
        {query.trim()
          ? `${matches.length} ${matches.length === 1 ? "guide" : "guides"} matching “${query.trim()}”`
          : `Search ${index.length} guides by place, park, or topic.`}
      </p>

      {matches.length ? (
        <ol className="search-list">
          {matches.map((entry) => (
            <li key={entry.slug}>
              <Link href={`/${entry.slug}`}>
                <Image src={entry.image} alt="" width={120} height={80} />
                <span>
                  <strong>{entry.title}</strong>
                  <small>Read article · {entry.categoryTitle}</small>
                  <em>{entry.excerpt}</em>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      ) : null}
    </>
  );
}
