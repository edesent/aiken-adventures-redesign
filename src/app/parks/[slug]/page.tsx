import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { VideoCard } from "@/components/video-card";
import { PriceButton } from "@/components/price-button";
import { priceForOffer } from "@/lib/ticket-prices";
import { getParkGuide, parkGuides } from "@/lib/park-guides";
import styles from "./park-guide.module.css";

type Props = { params: Promise<{slug:string}> };

export function generateStaticParams() {
  return parkGuides.map(({slug}) => ({slug}));
}

export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {slug}=await params;
  const park=getParkGuide(slug);
  if(!park) return {};
  return {title:park.name+" Tickets, Prices & Family Guide",description:"Compare "+park.name+" ticket options, family planning tips and AikenAdventures videos.",alternates:{canonical:"/parks/"+slug}};
}

export default async function ParkGuidePage({params}:Props) {
  const {slug}=await params;
  const park=getParkGuide(slug);
  if(!park) notFound();
  const related=parkGuides.filter(p => p.group===park.group && p.slug!==park.slug);
  const relatedVideos=related.filter(p=>p.featured).slice(0,3);
  return (
    <div className={styles.shell}>
      <Breadcrumbs trail={[{label:"Ticket Deals",href:"/best-deals-attraction-tickets"},{label:park.name}]} />
      <header className={styles.header}>
        <p className="eyebrow">AikenAdventures · family travel guide</p>
        <h1 className="sticker sticker-md">{park.name}</h1>
        <p>Find the right admission for your family, compare actual ticket options and plan your next adventure.</p>
      </header>
      {park.featured ? <div className={styles.hero}>
        <VideoCard id={park.featured.id} title={park.featured.title} variant="feature" eager />
        <p className={styles.notice}>Our video reflects the visit when it was filmed. Check the links below for current prices and policies.</p>
      </div> : <p className={styles.notice}>We do not have a verified dedicated video for this attraction on this page yet. See related AikenAdventures videos below.</p>}
      <div className={styles.jump}><a className="button large" href="#tickets">Compare ticket prices</a></div>
      <section className={styles.block} id="tickets">
        <p className="eyebrow">Compare before you book</p>
        <h2>{park.name} ticket prices &amp; options</h2>
        <p>Prices vary by date, age, residency, promotions and ticket package. Verified starting prices are displayed with their last check time; when unavailable or outdated, use the seller link to check current pricing. Compare the same dates and inclusions.</p>
        <p className={styles.notice}>Disclosure: Some links are affiliate links. If you buy through them, we may earn a commission at no extra cost to you.</p>
        <div className={styles.offers}>
          {park.offers.map((offer,index)=><article key={offer.href+offer.label} className={styles.offer}>
            <h3>{offer.label}</h3><p>{offer.note}</p>
            <PriceButton offer={offer} quote={priceForOffer(park.slug,offer)} primary={index===0} />
          </article>)}
        </div>
        <p className={styles.notice}>Check availability, ticket validity, taxes, cancellation rules and included amenities before purchase.</p>
      </section>
      <section className={styles.block}>
        <h2>What to budget for</h2>
        <ul className={styles.tips}>{park.tips.map(tip=><li key={tip}>{tip}</li>)}</ul>
        {park.stroller ? <><h3>Traveling with little ones?</h3><p>Staying in the Orlando area or flying into Orlando International Airport? Compare stroller rentals through Kingdom Strollers. Confirm delivery or pickup eligibility for your location.</p><a className="button reverse" href="https://www.kingdomstrollers.com/?ref=mwuynmf" target="_blank" rel="sponsored noopener noreferrer">Check stroller rentals</a></>:null}
      </section>
      {related.length ? <section className={styles.block}><h2>Plan another nearby adventure</h2><div className={styles.related}>{related.map(p=><Link key={p.slug} href={"/parks/"+p.slug}>{p.name}</Link>)}</div></section>:null}
      <section className={styles.block}>
        <p className="eyebrow">More adventures with the Aikens</p>
        <h2>{park.playlist ? park.playlist.title : "Related AikenAdventures videos"}</h2>
        {park.playlist ? <>
          <iframe className={styles.playlist} title={park.playlist.title} loading="lazy" src={"https://www.youtube-nocookie.com/embed/videoseries?list="+park.playlist.id} allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          <a className="text-link" href={"https://www.youtube.com/playlist?list="+park.playlist.id} target="_blank" rel="noopener noreferrer">Watch the playlist on YouTube</a>
        </> : <>{relatedVideos.length ? <div className="video-grid">{relatedVideos.map(p=>p.featured ? <VideoCard key={p.slug} id={p.featured.id} title={p.featured.title}/> : null)}</div>:null}<p><a className="text-link" href="https://www.youtube.com/@AikenAdventures" target="_blank" rel="noopener noreferrer">Explore our channel</a></p></>}
      </section>
      <div className={styles.related}><Link href="/best-deals-attraction-tickets">All park ticket guides</Link><Link href="/work-with-us">Work with us</Link></div>
    </div>
  );
}
