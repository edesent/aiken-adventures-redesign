import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EmailButton } from "@/components/email-button";
import { VideoCard } from "@/components/video-card";
import { posts, site } from "@/lib/content";
import { partnerData, photography, talent, viewerQuotes } from "@/lib/partners";

export const metadata: Metadata = {
  title: "Work With Us",
  description:
    "Partner with AikenAdventures: a Florida family travel channel with millions of views, past campaigns for destinations and attractions, and what those partners said.",
  alternates: { canonical: "/work-with-us" },
};

const EMAIL = { user: "anthony", domain: "aikenadventures.com" };

export default function WorkWithUsPage() {
  const { channel } = site;
  const { partners, services, mostWatched, mediaKitUrl } = partnerData;
  const stats = [
    { value: channel.totalViews, label: "video views on YouTube" },
    { value: channel.subscribers, label: "subscribers" },
    { value: channel.videoCount, label: `videos published since ${channel.since}` },
    { value: String(posts.length), label: "written guides on this site" },
  ];
  const quoted = partners.filter((partner) => partner.quote);
  const portfolio = [...new Map([...talent, ...photography].map((image) => [image.src, image])).values()];

  return (
    <>
      <header className="brand-hero">
        <div className="section-wrap brand-hero-inner">
          <div>
            <Breadcrumbs trail={[{ label: "Work With Us" }]} />
            <p className="hero-eyebrow">Brand partnerships</p>
            <h1 className="sticker sticker-md">Put your place in front of families planning a trip</h1>
            <p className="brand-lead">
              Are you a destination, accommodation, attraction, product, or service that loves to make it easier for
              families to enjoy making meaningful memories together? Then let&rsquo;s do this!
            </p>
            <div className="hero-buttons">
              <EmailButton {...EMAIL} subject="Partnership with AikenAdventures">
                Email Anthony
              </EmailButton>
              <a className="button large light" href={mediaKitUrl} target="_blank" rel="noopener noreferrer">
                View our media kit
              </a>
            </div>
            <p style={{ marginTop: 18, color: "inherit" }}>Business inquiries: <a href="mailto:anthony@aikenadventures.com" style={{ textDecoration: "underline", overflowWrap: "anywhere" }}>anthony@aikenadventures.com</a></p>
          </div>
          <div className="brand-photo">
            <Image src={site.about.image} alt="Anthony and Alaina Aiken with their two children" width={900} height={900} sizes="(max-width: 900px) 70vw, 380px" priority />
          </div>
        </div>
      </header>

      <section className="stats brand-stats" aria-label="AikenAdventures in numbers">
        <dl className="section-wrap stats-inner">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
        <p className="stats-source">YouTube figures as of {channel.statsAsOf}.</p>
      </section>

      <section className="section-wrap brand-split">
        <div>
          <p className="eyebrow">Who you&rsquo;d be working with</p>
          <h2>A Florida family other families plan their trips around</h2>
          <p>
            We are the Aikens, a Florida-based travel family with young children who are passionate about motivating
            families to make meaningful memories together through experiences. We do this by educating, equipping, and
            inspiring families to navigate new places with their young children.
          </p>
        </div>
        <div className="service-list">
          <h3>What we can make for you</h3>
          <ul>
            {services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>
      </section>

      {quoted.length ? (
        <section className="brand-quotes">
          <div className="section-wrap">
            <div className="section-heading on-dark">
              <p className="eyebrow">In their words</p>
              <h2>What partners said afterwards</h2>
            </div>
            <div className="quote-grid">
              {quoted.map((partner) => (
                <figure key={partner.name}>
                  <blockquote>{partner.quote}</blockquote>
                  <figcaption>{partner.quoteBy}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section-wrap">
        <div className="section-heading">
          <p className="eyebrow">Past partnership projects</p>
          <h2>Campaigns we&rsquo;ve filmed</h2>
          <p>Press play on any of them. This is the work a partnership gets you.</p>
        </div>
        <div className="campaign-list">
          {partners.map((partner) => (
            <article key={partner.name} className="campaign">
              <header>
                <p>{partner.place}</p>
                <h3>{partner.name}</h3>
                {partner.caseStudyUrl ? (
                  <a className="text-link" href={partner.caseStudyUrl} target="_blank" rel="noopener noreferrer">
                    Read the case study
                  </a>
                ) : null}
              </header>
              <div className="campaign-videos">
                {partner.videos.map((video) => (
                  <VideoCard key={video.id} id={video.id} title={video.title} variant="rail" />
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="shows">
        <div className="section-wrap">
          <div className="section-heading">
            <p className="eyebrow">What our audience watches most</p>
            <h2>Our most-watched videos</h2>
            <p>Parks, resorts and towns, toured with small children. That is what people come to us for.</p>
          </div>
          <div className="video-grid">
            {mostWatched.map((video) => (
              <VideoCard key={video.id} id={video.id} title={video.title} />
            ))}
          </div>
        </div>
      </section>

      {viewerQuotes.length ? (
        <section className="section-wrap">
          <div className="section-heading">
            <p className="eyebrow">The audience</p>
            <h2>What viewers are saying</h2>
          </div>
          <div className="viewer-quotes">
            {viewerQuotes.map((entry) => (
              <figure key={entry.quote.slice(0, 40)}>
                <blockquote>{entry.quote}</blockquote>
                {entry.by ? <figcaption>{entry.by}</figcaption> : null}
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      {portfolio.length ? (
        <section className="section-wrap portfolio">
          <div className="section-heading">
            <p className="eyebrow">Portfolio</p>
            <h2>Photography and on-camera talent</h2>
          </div>
          <div className="portfolio-grid">
            {portfolio.map((image) => (
              // eslint-disable-next-line @next/next/no-img-element -- 37 portfolio shots, already sized by WordPress
              <img key={image.src} src={image.src} alt="" width={image.width} height={image.height} loading="lazy" decoding="async" />
            ))}
          </div>
        </section>
      ) : null}

      <section className="section-wrap">
        <div className="brand-cta">
          <h2 className="sticker sticker-md">Let&rsquo;s do this</h2>
          <p>We&rsquo;re looking forward to working with you! Tell Anthony what you have in mind.</p>
          <div className="hero-buttons">
            <EmailButton {...EMAIL} subject="Partnership with AikenAdventures">
              Email Anthony
            </EmailButton>
            <a className="button large light" href={mediaKitUrl} target="_blank" rel="noopener noreferrer">
              View our media kit
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
