import Image from "next/image";
import Link from "next/link";
import { DEALS_PATH, deals, type ParkDeal } from "@/lib/deals";
import { parkGuides, parkPath } from "@/lib/park-guides";

/** Buttons that go straight to the ticket seller through the family's own links. */
export function DealButtons({ park, limit = 3 }: { park: ParkDeal; limit?: number }) {
  return (
    <div className="deal-buttons">
      {park.links.slice(0, limit).map((link, index) => (
        <a
          key={link.vendor}
          className={`button${index === 0 ? " deal-primary" : " reverse"}`}
          href={link.href}
          target="_blank"
          rel={link.affiliate === false ? "noopener noreferrer" : "sponsored noopener noreferrer"}
        >
          {link.vendor}
        </a>
      ))}
    </div>
  );
}

/** Homepage strip: the parks with a photo, each one click from the seller. */
export function TicketStrip() {
  const featured = deals.parks.filter((park) => park.image && park.links.length).slice(0, 6);

  if (!featured.length) {
    return null;
  }

  return (
    <section className="ticket-strip" aria-labelledby="ticket-strip-heading">
      <div className="section-wrap">
        <div className="section-heading split">
          <div>
            <p className="eyebrow">Before you pay gate price</p>
            <h2 id="ticket-strip-heading">Park tickets for less</h2>
            <p>Pick a park for our video guide and compare current tickets, passes and packages.</p>
          </div>
          <Link className="button large" href={DEALS_PATH}>
            All {parkGuides.length} park guides
          </Link>
        </div>
        <div className="ticket-grid">
          {featured.map((park) => (
            <article key={park.id} className="ticket-card">
              <Link href={parkPath(park.id)} className="ticket-card-image" tabIndex={-1} aria-hidden="true">
                <Image src={park.image!} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 400px" />
              </Link>
              <div className="ticket-card-body">
                <h3>
                  <Link href={parkPath(park.id)}>{park.name}</Link>
                </h3>
                <Link className="button deal-primary" href={parkPath(park.id)}>View ticket guide</Link>
              </div>
            </article>
          ))}
        </div>
        <p className="ticket-note">
          Some of these are affiliate links. If you buy through one we may earn a commission, at no extra cost to you.
        </p>
      </div>
    </section>
  );
}

/** Sidebar / end-of-article prompt. Shows the article's own park when it has one. */
export function TicketPrompt({ park }: { park?: ParkDeal }) {
  return (
    <div className="aside-card ticket-prompt">
      <h2>{park ? `${park.name} tickets` : "Park tickets for less"}</h2>
      <p>
        {park
          ? "Compare current admission options before you book."
          : "Disney, Universal, LEGOLAND, SeaWorld and more. Compare current ticket options."}
      </p>
      {park ? <DealButtons park={park} limit={2} /> : null}
      <Link className={park ? "text-link" : "button deal-primary"} href={DEALS_PATH}>
        {park ? "All ticket deals" : "See ticket deals"}
      </Link>
    </div>
  );
}
