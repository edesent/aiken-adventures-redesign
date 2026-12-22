import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArticleBody } from "@/components/article-body";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DealButtons } from "@/components/ticket-deals";
import { site } from "@/lib/content";
import { DEALS_PATH, deals } from "@/lib/deals";

export const metadata: Metadata = {
  title: "Best Deals on Florida Theme Park & Attraction Tickets",
  description:
    "The best prices the Aiken family has found on tickets for Disney World, Universal, Legoland, SeaWorld, Busch Gardens, Kennedy Space Center and more.",
  alternates: { canonical: DEALS_PATH },
};

export default function DealsPage() {
  const { intro, parks, outro } = deals;

  return (
    <>
      <header className="archive-header">
        <div className="section-wrap archive-header-inner">
          <Breadcrumbs trail={[{ label: "Ticket Deals" }]} />
          <p className="eyebrow">Theme parks and attractions</p>
          <h1 className="sticker sticker-md">Best deals on park tickets</h1>
          <p className="archive-description">
            A full menu of the best ticket prices we have found for the major Florida theme parks and attractions.
            Tap a park to jump to its deals.
          </p>
          <nav className="show-jump" aria-label="Jump to a park">
            {parks.map((park) => (
              <a key={park.id} href={`#${park.id}`}>
                {park.name}
              </a>
            ))}
          </nav>
          <p className="disclosure">{site.affiliateDisclosure}</p>
        </div>
      </header>

      <div className="section-wrap deals-wrap">
        {intro ? (
          <section className="deal-intro" aria-label="Save on everything">
            <ArticleBody html={intro} />
          </section>
        ) : null}

        <div className="deal-list">
          {parks.map((park) => (
            <section key={park.id} id={park.id} className={`deal${park.image ? "" : " deal-plain"}`}>
              <div className="deal-media">
                {park.image ? (
                  <Image src={park.image} alt={park.name} fill sizes="(max-width: 900px) 100vw, 360px" />
                ) : (
                  <span aria-hidden="true">{park.name}</span>
                )}
              </div>
              <div className="deal-body">
                <h2>{park.name}</h2>
                <DealButtons park={park} />
                <ArticleBody html={park.html} />
              </div>
            </section>
          ))}
        </div>

        {outro ? (
          <aside className="deal-outro">
            <ArticleBody html={outro} />
            <Link className="button" href="/best-deals-for-florida-family-travel">
              Multi-attraction passes
            </Link>
          </aside>
        ) : null}
      </div>
    </>
  );
}
