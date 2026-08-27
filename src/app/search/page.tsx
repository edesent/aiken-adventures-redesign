import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SearchResults } from "@/components/search-results";
import { searchIndex } from "@/lib/search-index";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Search",
  description: `Search every ${site.name} travel guide.`,
};

export default function SearchPage() {
  return (
    <div className="section-wrap search-page">
      <Breadcrumbs trail={[{ label: "Search" }]} />
      <p className="eyebrow">Search</p>
      <h1>Find a guide</h1>
      <Suspense fallback={<p className="search-status">Loading search…</p>}>
        <SearchResults index={searchIndex} />
      </Suspense>
    </div>
  );
}
