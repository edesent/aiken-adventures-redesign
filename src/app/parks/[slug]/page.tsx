import type { Metadata } from "next";
import Image from "next/image";
import { getPost } from "@/lib/content";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DiscoveryCarousels } from "@/components/article-hub-footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DisneyParkMatcher } from "@/components/disney-park-matcher";
import { VideoCard } from "@/components/video-card";
import { ParkResultArtwork } from "@/components/park-result-artwork";
import { PriceButton } from "@/components/price-button";
import { PricingDisclosure } from "@/components/pricing-disclosure";
import { ResidentPassOptions } from "@/components/resident-pass-options";
import { VisualResourceLink } from "@/components/visual-resource-link";
import { FloridaMultiParkSection } from "@/components/florida-multipark";
import { priceForOffer, ticketPrices } from "@/lib/ticket-prices";
import { WildFloridaPackages } from "@/components/wild-florida-packages";
import { parkBookingAdvice } from "@/lib/park-booking-advice";
import { seaWorldAffiliateHref } from "@/lib/seaworld-affiliate";
import { getParkGuide, parkGuides, disneyThemeParkSlugs, disneyWaterParkSlugs, isDisneyThemePark, universalThemeParkSlugs, isUniversalThemePark, type ParkGuide } from "@/lib/park-guides";
import styles from "./park-guide.module.css";

type Props = { params: Promise<{slug:string}>; searchParams?: Promise<{park?:string|string[]}> };

export function generateStaticParams() {
  return parkGuides.map(({slug}) => ({slug}));
}

export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {slug}=await params;
  const park=getParkGuide(slug);
  if(!park) return {};
  return {title:park.name+" Tickets, Prices & Family Guide",description:"Compare "+park.name+" ticket options, family planning tips and AikenAdventures videos.",alternates:{canonical:"/parks/"+slug}};
}

export default async function ParkGuidePage({params,searchParams}:Props) {
  const {slug}=await params;
  const park=getParkGuide(slug);
  if(!park) notFound();
  if(park.slug==="universal-orlando") return <UniversalPricingPage/>;
  const waterPark=["aquatica-orlando","volcano-bay","legoland-water-park","typhoon-lagoon","blizzard-beach","adventure-island"].includes(park.slug);
  const related=parkGuides.filter(p => p.group===park.group && p.slug!==park.slug);
  const isUnited=park.group==="United Parks";
  const parkAnnualOffers=isUnited?park.offers.filter(offer=>/annual pass/i.test(offer.label)).map(offer=>({parkSlug:park.slug,offer})):[];
  const dayOffers=isUnited?park.offers.filter(offer=>!/annual pass/i.test(offer.label)):park.offers;
  const disneyHub=park.slug==="disney-world";
  const query=disneyHub&&searchParams?await searchParams:undefined;
  const selectedDisneyPark=typeof query?.park==="string"&&disneyThemeParkSlugs.includes(query.park)?getParkGuide(query.park):undefined;
  const disneyIndividual=isDisneyThemePark(park.slug);
  const disneyWaterGuide=getParkGuide("typhoon-lagoon");
  const universalHub=park.slug==="universal-orlando";
  const universalIndividual=isUniversalThemePark(park.slug);
  const legolandHub=park.slug==="legoland";
  const legolandWaterIndividual=park.slug==="legoland-water-park";
  const resortWaterGuide=getParkGuide(universalHub?"volcano-bay":"legoland-water-park");
  return (
    <>
    <div className={styles.shell}>
      <Breadcrumbs trail={[{label:"Ticket Deals",href:"/best-deals-attraction-tickets"},{label:park.name}]} />
      <header className={styles.header}>
        <p className="eyebrow">AikenAdventures · family travel guide</p>
        <h1 className="sticker sticker-md">{park.name}</h1>
        <p>Find the right admission for your family, compare actual ticket options and plan your next adventure.</p><p className={styles.notice}>Some booking links are affiliate links; we may earn a commission on eligible purchases at no extra cost to you.</p>
      </header>
      {disneyHub ? <DisneyParkMatcher/> : null}
      <div className={styles.jump}><a className="button large" href="#tickets">Compare ticket prices</a>{(disneyHub || universalHub || legolandHub) ? <a className="button reverse" href="#water-parks" style={{marginLeft:8}}>Water park tickets</a>:null}{disneyHub?<a className="button reverse" href="#resort-hotels" style={{marginLeft:8}}>Compare lodging</a>:null}</div>
      <PricingDisclosure className={styles.block} id="tickets" eyebrow="Compare before you book" title={disneyHub?"Disney World theme park tickets & pricing":park.name+" admission & ticket prices"} hint="Compare available admission, ticket sellers and verified starting prices." media={<ParkResultArtwork slug={park.slug} name={park.name}/>}>
        <p>Prices vary by date, age, residency, promotions and ticket package. Verified starting prices are displayed with their last check time; when unavailable or outdated, use the seller link to check current pricing. Compare the same dates and inclusions.</p>
        <p className={styles.notice}>Disclosure: Some links are affiliate links. If you buy through them, we may earn a commission at no extra cost to you.</p>
        {disneyHub && selectedDisneyPark ? <div className={styles.offer}><p className="eyebrow">Your selected Disney park</p><h3>{selectedDisneyPark.name} ticket options</h3><p>For a one-day ticket, select {selectedDisneyPark.name} and your visit date with the seller. Shared multi-day and Park Hopper offers may cover multiple parks; verify inclusions.</p><div className={styles.offers}>{selectedDisneyPark.offers.map((offer,index)=><article key={offer.label} className={styles.offer}><h4>{offer.label}</h4><p>{offer.note}</p><PriceButton offer={offer} quote={priceForOffer(selectedDisneyPark.slug,offer)} primary={index===0}/></article>)}</div><Link className="text-link" href={"/parks/"+selectedDisneyPark.slug}>Explore {selectedDisneyPark.name} →</Link></div>:null}
        {disneyHub && selectedDisneyPark ? null : disneyIndividual ? <div className={styles.offer}><h3>Compare all Walt Disney World tickets</h3><p>For {park.name}, use our shared Disney World pricing guide to select dates, the park, single-park or Park Hopper tickets. Individual park admission prices vary by date and selection.</p><Link className="button large" href={"/parks/disney-world?park="+park.slug+"#tickets"}>Find Disney World tickets & pricing</Link></div>:universalIndividual ? <div className={styles.offer}><h3>Compare all Universal Orlando theme park tickets</h3><p>Choose a ticket that specifically includes {park.name}, and compare the same dates and number of parks. Some ticket types exclude Epic Universe.</p><Link className="button large" href="/parks/universal-orlando#tickets">Find Universal Orlando tickets &amp; pricing</Link></div>:legolandWaterIndividual ? <div className={styles.offer}><h3>Compare LEGOLAND Water Park admission</h3><p>Use our shared resort guide to select a package explicitly including the water park.</p><Link className="button large" href="/parks/legoland#water-parks">Find LEGOLAND water park tickets</Link></div>:park.slug==="wild-florida" ? <WildFloridaPackages quotes={ticketPrices.filter(q=>q.park==="wild-florida")}/> : <><div className={styles.offers}>
          {dayOffers.slice(0,2).map((offer,index)=><article key={offer.href+offer.label} className={styles.offer}>
            <h3>{offer.label}</h3><p>{offer.note}</p>
            <PriceButton offer={offer} quote={priceForOffer(park.slug,offer)} primary={index===0} />
          </article>)}
        </div>
        {dayOffers.length>2?<PricingDisclosure level={3} className={styles.ticketMore} title={`Compare ${dayOffers.length-2} more ticket option${dayOffers.length===3?"":"s"}`} hint="See additional sellers, admission types and packages."><div className={styles.offers}>{dayOffers.slice(2).map(offer=><article key={offer.href+offer.label} className={styles.offer}><h3>{offer.label}</h3><p>{offer.note}</p><PriceButton offer={offer} quote={priceForOffer(park.slug,offer)}/></article>)}</div></PricingDisclosure>:null}
        <p className={styles.notice}>Check availability, ticket validity, taxes, cancellation rules and included amenities before purchase.</p></>}
        {disneyHub ? <p>Compare tickets for all four theme parks, Magic Kingdom, EPCOT, Hollywood Studios and Animal Kingdom. One-day prices can vary by both date and park; multi-day tickets and Park Hopper add-ons work differently.</p>:null}
        {universalHub ? <p>Compare Universal Studios Florida, Islands of Adventure and Epic Universe. The displayed one-day base quote for Universal Studios Florida or Islands of Adventure does not represent the price of an Epic Universe ticket; select the parks you want and compare ticket inclusions. For Volcano Bay, see the water park options below.</p>:null}
        {legolandHub ? <p>Check whether your chosen ticket includes the theme park, SEA LIFE or the water park. See dedicated water park options below.</p>:null}
      </PricingDisclosure>
      <ParkBookingAdvice slug={park.slug}/>
      {disneyHub&&park.featured?<PricingDisclosure className={styles.block} photo={`https://i.ytimg.com/vi/${park.featured.id}/hqdefault.jpg`} title="Watch our Disney World park comparison" hint="See how our family compares the parks."><VideoCard id={park.featured.id} title={park.featured.title} variant="feature"/><p className={styles.notice}>Our video reflects the visit when it was filmed. Check the links above for current prices and policies.</p></PricingDisclosure>:null}
      {isUnited ? <FloridaMultiParkSection parkAnnualOffers={parkAnnualOffers}/> : null}
      {park.slug!=="discovery-cove"?<ResidentPassOptions group={park.group}/>:null}
      {disneyHub && disneyWaterGuide ? <PricingDisclosure className={styles.block} id="water-parks" photo="/images/parks/typhoon-lagoon.webp" eyebrow="Separate admission or eligible add-on" title="Disney water park tickets & pricing" hint="Compare Typhoon Lagoon and Blizzard Beach admission and combinations.">
        <p>Compare standalone tickets for either Blizzard Beach or Typhoon Lagoon when the park is open. These do not include admission to the four Disney theme parks. If you&rsquo;re visiting the theme parks too, compare the water park add-on options above.</p>
        <div className={styles.offers}>
          {disneyWaterGuide.offers.map((offer,index)=><article key={offer.href+offer.label} className={styles.offer}>
            <h3>{offer.label}</h3><p>{offer.note}</p><PriceButton offer={offer} quote={priceForOffer(disneyWaterGuide.slug,offer)} primary={index===1} />
          </article>)}
        </div>
        <div className={styles.related}>{disneyWaterParkSlugs.map(waterSlug=>{const guide=getParkGuide(waterSlug);return guide?<Link key={waterSlug} href={"/parks/"+waterSlug}>{guide.name} pricing guide & videos</Link>:null})}</div>
      </PricingDisclosure>:null}
      {(universalHub || legolandHub) && resortWaterGuide ? <PricingDisclosure className={styles.block} id="water-parks" media={<ParkResultArtwork slug={resortWaterGuide.slug} name={resortWaterGuide.name}/>} eyebrow="Water park admission & combinations" title={resortWaterGuide.name+" tickets & pricing"} hint="Check water park admission, resort combos and family tips.">
        <p>{universalHub ? "Compare admission and multi-park options that specifically include Volcano Bay, and confirm opening dates before you book." : "Compare LEGOLAND resort ticket options that explicitly include the water park. Theme park or SEA LIFE admission alone does not necessarily include the water park."}</p>
        {resortWaterGuide.featured ? <VideoCard id={resortWaterGuide.featured.id} title={resortWaterGuide.featured.title} /> : null}
        <div className={styles.offers}>{resortWaterGuide.offers.map((offer,index)=><article key={offer.href+offer.label} className={styles.offer}>
          <h3>{offer.label}</h3><p>{offer.note}</p><PriceButton offer={offer} quote={priceForOffer(resortWaterGuide.slug,offer)} primary={index===0} />
        </article>)}</div>
        <ul className={styles.tips}>{resortWaterGuide.tips.map(tip=><li key={tip}>{tip}</li>)}</ul>
        <div className={styles.related}><Link href={"/parks/"+resortWaterGuide.slug}>{resortWaterGuide.name} guide &amp; videos</Link></div>
      </PricingDisclosure>:null}
      {universalHub ? <section className={styles.block} id="theme-parks">
        <p className="eyebrow">Choose your adventure</p>
        <h2>Explore each Universal Orlando theme park</h2>
        <p>Choose the park you want to visit, explore our available family videos and return to the shared ticket comparison to select the correct admission.</p>
        <div className={styles.offers}>{universalThemeParkSlugs.map(universalSlug=>{const guide=getParkGuide(universalSlug);return guide?<article key={universalSlug} className={styles.offer}>{guide.featured?<VideoCard id={guide.featured.id} title={guide.featured.title}/>:null}<h3>{guide.name}</h3><Link className="button reverse" href={"/parks/"+guide.slug}>Explore {guide.name}</Link></article>:null})}</div>
      </section>:null}
      <PricingDisclosure className={styles.block} photo="https://i.ytimg.com/vi/iaMGAg4lEKI/hqdefault.jpg" title="What to budget for" hint="Plan for the whole day: parking, food, lockers and family extras.">
        <ul className={styles.tips}>{park.tips.map(tip=><li key={tip}>{tip}</li>)}</ul>
        {park.stroller ? <><h3>Traveling with little ones?</h3><p>Staying in the Orlando area or flying into Orlando International Airport? Compare stroller rentals through Kingdom Strollers. Confirm delivery or pickup eligibility for your location.</p><a className="button reverse" href="https://www.kingdomstrollers.com/?ref=mwuynmf" target="_blank" rel="sponsored noopener noreferrer">Check stroller rentals</a></>:null}
      </PricingDisclosure>
      {!disneyHub && !universalHub && related.length ? <PricingDisclosure className={styles.block} media={<ParkResultArtwork slug={related[0].slug} name={related[0].name}/>} title={park.group==="Other Florida attractions"?"Explore more Florida attractions":"Plan another nearby adventure"} hint="More park and attraction pricing guides."><div className={styles.related}>{related.map(p=><Link key={p.slug} href={"/parks/"+p.slug}>{p.name}</Link>)}</div></PricingDisclosure>:null}
      {park.slug==="peppa-pig"||legolandHub?<LegoResortOptions/>:null}
      {!disneyHub&&park.featured?<PricingDisclosure className={styles.block} photo={`https://i.ytimg.com/vi/${park.featured.id}/hqdefault.jpg`} title="See our family’s visit before you go" hint="Watch the original AikenAdventures park video."><VideoCard id={park.featured.id} title={park.featured.title} variant="feature"/><p className={styles.notice}>Our video reflects the visit when it was filmed. Check above for current prices and policies.</p></PricingDisclosure>:null}
      {disneyHub ? <><DisneyResortOptions/><DisneyDiscovery/></> : park.slug==="peppa-pig" ? <PeppaVideoInvite/> : waterPark ? <WaterParkDiscovery parkSlug={park.slug}/> : <ParkVideoInvite park={park}/>}
      <div className={styles.related}><Link href="/best-deals-attraction-tickets">All park ticket guides</Link><Link href="/work-with-us">Work with us</Link></div>
    </div>
    {!disneyHub&&!waterPark?<DiscoveryCarousels first="videos"/>:null}
    </>
  );
}

function DisneyDiscovery() {
  const videoHref="/videos/theme-parks#video-park-disney-world";
  const articleHref="/category/themeparkguides#park-guides-disney-world";
  const article=getPost("genius-tips-for-taking-toddlers-to-disney-world");
  return <>
    <section className={styles.block} id="playlist">
      <Link href={videoHref} className="park-pricing-hero" aria-label="Explore our Disney World videos">
        <Image src="https://i.ytimg.com/vi/qLzfJ69i-Iw/hqdefault.jpg" alt="AikenAdventures family visiting Magic Kingdom with a toddler" fill sizes="(max-width:800px) 90vw, 760px"/>
      </Link>
      <p className="eyebrow">See the magic with our family</p>
      <h2>Explore our Disney World videos</h2>
      <p>Watch park tours, ride recommendations, family experiences and tips for visiting Disney World with kids.</p>
      <Link className="button park-pricing-button" href={videoHref}>Browse Disney videos →</Link>
    </section>
    <section className={styles.block} id="disney-articles">
      <Link href={articleHref} className="park-pricing-hero" aria-label="Explore our Disney World articles">
        <Image src={article?.image||"https://i.ytimg.com/vi/eZtr1CoOxOI/hqdefault.jpg"} alt="The Aiken family's Disney World toddler travel guide" fill sizes="(max-width:800px) 90vw, 760px"/>
      </Link>
      <p className="eyebrow">Prefer to read?</p>
      <h2>Discover our Disney World articles</h2>
      <p>Read our firsthand park guides, travel tips, accessibility advice and practical ideas for making memories with your family.</p>
      <Link className="button park-pricing-button" href={articleHref}>Browse Disney articles →</Link>
    </section>
  </>;
}

function WaterParkDiscovery({parkSlug}:{parkSlug:string}) {
  const videoHref="/videos/theme-parks#video-park-water-parks";
  const articleHref="/tag/playlist-florida-water-parks";
  const article=getPost("visiting-disney-worlds-typhoon-lagoon-with-a-small-child");
  const heroId=parkSlug==="typhoon-lagoon"?"vF4VdR3eSRc":parkSlug==="legoland-water-park"?"e83dBQK4fGE":parkSlug==="aquatica-orlando"?"eO4aLZF-ZZM":"vF4VdR3eSRc";
  return <>
    <section className={styles.block} id="playlist">
      <Link href={videoHref} className="park-pricing-hero" aria-label="Explore our Florida Water Parks videos">
        <Image src={`https://i.ytimg.com/vi/${heroId}/hqdefault.jpg`} alt="AikenAdventures Florida water park video thumbnail" fill sizes="(max-width:800px) 90vw, 760px"/>
      </Link>
      <p className="eyebrow">Make a splash with our family</p>
      <h2>Explore our Florida Water Parks videos</h2>
      <p>Watch family experiences at water parks and splash-filled resorts across Florida.</p>
      <Link className="button park-pricing-button" href={videoHref}>Browse water park videos →</Link>
    </section>
    {article?<section className={styles.block} id="water-park-articles">
      <Link href={articleHref} className="park-pricing-hero" aria-label="Explore our Florida water park articles">
        <Image src={article.image} alt="AikenAdventures Florida water park article" fill sizes="(max-width:800px) 90vw, 760px"/>
      </Link>
      <p className="eyebrow">Prefer to read?</p>
      <h2>Discover our water park articles</h2>
      <p>Find firsthand water park experiences and family travel advice.</p>
      <Link className="button park-pricing-button" href={articleHref}>Browse water park articles →</Link>
    </section>:null}
  </>;
}

/** A ticket-first resort page: select a park, then compare the actual sellers. */
function UniversalPricingPage() {
  const groups=["universal-studios-florida","islands-of-adventure","epic-universe","volcano-bay"];
  const hotelOffer=getParkGuide("universal-orlando")?.offers.find(offer=>offer.href.includes("undercovertourist"));
  const merchant=(href:string)=>href.includes("groupon.com")||href.includes("groupon.com%")?"Groupon":href.includes("undercovertourist")?"Undercover Tourist":"Universal official tickets";
  return <>
    <div className={styles.shell}>
      <Breadcrumbs trail={[{label:"Pricing Guides",href:"/best-deals-attraction-tickets"},{label:"Universal Orlando Resort"}]}/>
      <header className={styles.header}>
        <p className="eyebrow">AikenAdventures · pricing guide</p>
        <h1 className="sticker sticker-md">Universal Orlando Resort</h1>
        <p>Choose the parks your family wants to visit and compare ticket sources for the same dates.</p>
      </header>
      <PricingDisclosure className={styles.block} photo="/images/parks/islands-of-adventure-park-art.jpg" eyebrow="Important details for your visit" title="Before you purchase Universal tickets" hint="Check opening dates, ticket inclusions and the cost of extras.">
        <p>Epic Universe and Volcano Bay require tickets that specifically include them. As of December 25, 2026, <a href="https://www.universalorlando.com/web/en/us/theme-parks/volcano-bay" target="_blank" rel="noopener noreferrer">Universal lists Volcano Bay as temporarily closed for maintenance</a>, with reopening planned by April 1, 2027. Check current park hours before buying. Budget for ride restrictions, parking, lockers and optional Express upgrades.</p>
        <p>Compare final prices including taxes and fees. A verified one-day base price for Universal Studios Florida or Islands of Adventure does not represent the price of Epic Universe or Volcano Bay admission.</p>
        <p>If you&rsquo;re staying in the Orlando area with little ones, <a href="https://www.kingdomstrollers.com/?ref=mwuynmf" target="_blank" rel="sponsored noopener noreferrer">compare stroller rentals</a>.</p>
        <p className={styles.notice}>Some ticket links are affiliate links. We may earn a commission at no extra cost to you. Confirm all prices, inclusions and restrictions before booking.</p>
      </PricingDisclosure>
      <ResidentPassOptions group="Universal Orlando"/>
      <PricingDisclosure className={styles.block} id="tickets" eyebrow="Choose your park" title="Compare Universal Orlando tickets" hint="Select the park and compare available ticket sellers." media={<ParkResultArtwork slug="universal-orlando" name="Universal Orlando Resort"/>}><p className={styles.notice}>Select a park below. Volcano Bay is temporarily closed for maintenance with reopening planned by April 1, 2027; confirm the calendar. Some ticket links are affiliate links, and we may earn a commission at no extra cost to you.</p>
        <div className={styles.universalTicketList}>
          {groups.map(slug=>{
            const guide=getParkGuide(slug);
            if(!guide)return null;
            return <PricingDisclosure key={slug} level={3} id={slug==="volcano-bay"?"water-parks":slug} media={<ParkResultArtwork slug={guide.slug} name={guide.name}/>} title={guide.name} hint="Open to compare ticket sellers and current prices.">
              <div className={styles.universalTicketSources}>
                {guide.offers.map((offer,index)=><PriceButton key={offer.href} offer={offer} quote={priceForOffer(guide.slug,offer)} primary={index===0} merchantLabel={merchant(offer.href)}/>)}
              </div>
            </PricingDisclosure>;
          })}
          <PricingDisclosure level={3} title="Entertainment.com member offers" hint="Compare potential membership savings.">
            <p>Entertainment lists an exclusive Universal Orlando Resort offer, with estimated savings of $40. Membership is required; exact ticket prices, eligible parks and dates are shown through the member offer, not publicly confirmed.</p>
            <div className={styles.universalTicketSources}>
              <a className="button deal-primary" href="https://www.anrdoezrs.net/click-100656272-15482517" target="_blank" rel="sponsored noopener noreferrer">Entertainment membership</a>
              <a className="button reverse" href="https://member.entertainment.com/offers/50362539" target="_blank" rel="noopener noreferrer">Existing member offer</a>
            </div>
          </PricingDisclosure>
          <PricingDisclosure level={3} id="hotels" title="Universal hotels & vacation packages" hint="Compare lodging plus park tickets.">
            <p>Compare on-site hotel and ticket bundles for your dates. Undercover Tourist currently advertises an extra $10 per qualifying ticket with a two-night resort stay; selected five-night packages also have advertised savings. Universal offers seasonal hotel and package deals. Restrictions and availability vary.</p>
            <div className={styles.universalTicketSources}>
              {hotelOffer?<a className="button deal-primary" href={hotelOffer.href} target="_blank" rel="sponsored noopener noreferrer">Undercover Tourist packages</a>:null}
              <a className="button reverse" href="https://www.universalorlando.com/web/en/us/places-to-stay/hotels/special-offers" target="_blank" rel="noopener noreferrer">Universal hotel offers</a>
            </div>
          </PricingDisclosure>
        </div>
      </PricingDisclosure>
      <ParkBookingAdvice slug="universal-orlando"/>
      <div className={styles.related}><Link href="/best-deals-attraction-tickets">All park pricing guides</Link></div>
    </div>
    <DiscoveryCarousels first="videos"/>
  </>;
}

/** Real partner link from both hosted DVC Rental Store videos, alongside our
 * established website-specific Undercover Tourist CJ tracking destination. */
function DisneyResortOptions(){
  const hotelHref="https://www.anrdoezrs.net/click-100656272-11556282?url="+encodeURIComponent("https://www.undercovertourist.com/orlando/hotels/");
  const dvcHref="https://dvcrentalstore.com/?utm_source=partner&utm_campaign=aikenadventures";
  return <PricingDisclosure className={styles.block} id="resort-hotels" photo="/images/portfolio/dvc-reservations-animal-kingdom-pool.webp" eyebrow="Where to stay · lodging" title="Find the best deal on your Disney World stay" hint="Compare Disney resorts, Good Neighbor hotels, DVC rentals and vacation bundles.">
    <p>Start with your travel dates, room needs, number of guests and the parks you want to visit. The cheapest nightly rate is not always the cheapest vacation. Compare the complete cost of lodging, taxes, resort fees, parking, transportation, breakfast and admission for the same dates.</p>
    <div className={styles.offers}>
      <article className={styles.offer}>
        <h3>Walt Disney World Good Neighbor Hotels</h3>
        <p>Disney recognizes these independently operated hotels as meeting its Good Neighbor standards. They offer transportation to Disney theme parks, although a fee may apply. They can be a practical option for families who want extra room, breakfast or other amenities at a lower total cost. Check the hotel’s own shuttle schedule, parking, resort fees, breakfast and cancellation conditions.</p>
        <p><strong>Important:</strong> Good Neighbor status alone does not guarantee Early Theme Park Entry or the benefits of staying at a Disney Resort hotel. Verify your exact hotel on Disney’s current eligible-hotel list before booking.</p>
        <VisualResourceLink href="/disney-world-good-neighbor-hotels-guide" title="Explore all 42 Good Neighbor hotels" description="Find hotel locations and compare nightly rates on our interactive map." label="AikenAdventures lodging guide" photo="/images/portfolio/magic-moment-disney-castle.webp"/>
        <p><a className="text-link" href="https://disneyworld.disney.go.com/resorts/good-neighbor-hotels/" target="_blank" rel="noopener noreferrer">Disney’s official overview ↗</a></p>
        <p><a className="text-link" href="https://disneyworld.disney.go.com/guest-services/early-entry/" target="_blank" rel="noopener noreferrer">Check Early Entry eligibility</a></p>
      </article>
      <article className={styles.offer}>
        <h3>Stay at a Disney Resort hotel</h3>
        <p>Compare Value, Moderate and Deluxe resorts, especially when an official room or package promotion aligns with your trip. Disney Resort hotel guests receive standard theme park parking and onsite transportation; eligible guests with admission receive 30-minute Early Theme Park Entry through 2027. Some Deluxe hotel and Villa stays qualify for extended evening hours on select nights. Consider the time saved and the convenience of returning to the room for a midday break.</p>
        <a className="button reverse" href="https://disneyworld.disney.go.com/special-offers/" target="_blank" rel="noopener noreferrer">Shop official Disney hotel deals →</a>
        <p><a className="text-link" href="https://disneyworld.disney.go.com/resort-hotels-benefits/" target="_blank" rel="noopener noreferrer">Compare Disney hotel benefits</a></p>
      </article>
      <article className={styles.offer}>
        <h3>DVC Rental Store</h3>
        <p>Rent Disney Vacation Club points without buying a membership. DVC Rental Store hosted our family at Animal Kingdom Lodge in October 2024. At the time, we compared $760 through DVC Rental Store with $1,620 direct through Disney for the same two-night villa stay. Rates and availability vary; this is a historical comparison, not a current quote. Compare room type, cancellation terms and payment deadlines carefully.</p>
        <VisualResourceLink href={dvcHref} affiliate title="Explore DVC Rental Store" description="Compare Disney Vacation Club point rentals for your dates." label="Our hosted stay" photo="/images/portfolio/dvc-reservations-animal-kingdom-pool.webp"/>
        <p className={styles.notice}>Please mention AikenAdventures when you inquire. <Link href="/work-with-us/case-studies/dvc-rental-store">See our hosted stay.</Link></p>
      </article>
      <article className={styles.offer}>
        <h3>Undercover Tourist hotel &amp; ticket bundles</h3>
        <p>Compare room-only and hotel-plus-ticket packages using the same dates and ticket inclusions. In December 2026, Undercover Tourist listed savings up to 30% on selected resort stays from January 3 through April 29, 2027. Offers depend on availability and conditions. Compare the final price with separate hotel and ticket bookings, and with Disney’s own special offers.</p>
        <VisualResourceLink href={hotelHref} affiliate kind="hotel" title="Compare Undercover Tourist hotel deals" description="Find current options for lodging or eligible ticket packages." label="Booking partner"/>
        <p className={styles.notice}>We may earn a commission on qualifying purchases at no extra cost to you.</p>
      </article>
    </div>
    <div className={styles.offer} style={{marginTop:12}}><h3>Compare other nearby hotels and vacation rentals</h3><p>Use our interactive hotel map to compare locations and rates near Walt Disney World. For bigger families, a suite or vacation rental with a kitchen may reduce both lodging and meal costs. Account for travel time, parking, cleaning fees and cancellation policies.</p><Link className="button" href="/plan-your-adventure?region=disney-world#planner-stays">Find nearby places to stay →</Link></div>
  </PricingDisclosure>;
}

function LegoResortOptions(){
  return <PricingDisclosure className={styles.block} id="resort-hotels" photo="/images/parks/legoland-park-art.jpg" eyebrow="Stay close to the fun" title="Compare LEGOLAND resort hotels" hint="Compare room-only deals with hotel-and-ticket packages.">
    <p>Groupon currently lists room-only stays at LEGOLAND Hotel, Pirate Island Hotel and LEGOLAND Beach Retreat. Compare the total cost with LEGOLAND's own hotel-plus-ticket packages; the Groupon room offer does not include admission, and parking and taxes may be extra.</p>
    <div className={styles.universalTicketSources}>
      <a className="button deal-primary" href="https://www.kqzyfj.com/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Fga-bk-legoland-florida-resort-2" target="_blank" rel="sponsored noopener noreferrer">Check Groupon hotel deals</a>
      <a className="button reverse" href="https://www.legoland.com/florida/places-to-stay/" target="_blank" rel="noopener noreferrer">Official LEGOLAND hotel offers</a>
    </div>
  </PricingDisclosure>;
}

function PeppaVideoInvite(){
  const href="/videos/theme-parks#video-park-legoland-peppa-pig";
  return <section className={styles.block} id="playlist">
    <Link href={href} className="park-pricing-hero" aria-label="Watch our Peppa Pig and LEGOLAND videos">
      <Image src="https://i.ytimg.com/vi/m8oUiQRNaEk/hqdefault.jpg" alt="AikenAdventures' Perfect Day at Peppa Pig Theme Park video thumbnail" fill sizes="(max-width:800px) 90vw, 760px"/>
    </Link>
    <p className="eyebrow">See the park with us</p>
    <h2>Explore our Peppa Pig videos</h2>
    <p>Watch our family&rsquo;s firsthand Peppa Pig trips, tips and adventures at neighboring LEGOLAND.</p>
    <Link className="button park-pricing-button" href={href}>Browse theme park videos →</Link>
  </section>;
}

/** Each pricing guide offers a short, park-relevant path to the video hub
 * rather than duplicating an entire playlist already organized there. */
function ParkVideoInvite({park}:{park:ParkGuide}){
  const lego=["legoland","peppa-pig"].includes(park.slug);
  const sea=["seaworld-orlando","busch-gardens-tampa","discovery-cove"].includes(park.slug);
  const group=lego?"legoland-peppa-pig":sea?"seaworld-busch-gardens":isDisneyThemePark(park.slug)?"disney-world":isUniversalThemePark(park.slug)?"universal-orlando":"other-than-theme-parks";
  const heroIds:Record<string,string>={"legoland":"mRU3fD9ubjw","seaworld-orlando":"WFNO9eLgYik","busch-gardens-tampa":"CTJDEay-13M"};
  const defaults:Record<string,string>={"legoland-peppa-pig":"U168ruPumuU","seaworld-busch-gardens":"WFNO9eLgYik","disney-world":"qLzfJ69i-Iw","universal-orlando":"fJvte9U7pd4","other-than-theme-parks":"X-yNT_3ZtX4"};
  const heroId=heroIds[park.slug]||park.featured?.id||defaults[group];
  const href=`/videos/theme-parks#video-park-${group}`;
  const hasDedicated=!!(heroIds[park.slug]||park.featured);
  return <section className={styles.block} id="playlist">
    <Link href={href} className="park-pricing-hero" aria-label="Explore our related theme park videos">
      <Image src={`https://i.ytimg.com/vi/${heroId}/hqdefault.jpg`} alt={hasDedicated?`AikenAdventures ${park.name} video thumbnail`:"AikenAdventures related Florida attraction video thumbnail"} fill sizes="(max-width:800px) 90vw, 760px"/>
    </Link>
    <p className="eyebrow">See the adventures with us</p>
    <h2>{hasDedicated?`Explore our ${park.name} videos`:"Explore related Florida theme park videos"}</h2>
    <p>Find more family adventures, park experiences and practical tips in our theme park video hub.</p>
    <Link className="button park-pricing-button" href={href}>Browse theme park videos →</Link>
  </section>;
}


function ParkBookingAdvice({slug}:{slug:string}){
 const sections=parkBookingAdvice[slug];if(!sections?.length)return null;
 return <PricingDisclosure className={styles.block} id="booking-advice" photo={getParkGuide(slug)?.featured?`https://i.ytimg.com/vi/${getParkGuide(slug)?.featured?.id}/hqdefault.jpg`:"/images/portfolio/busch-gardens-family-walk.webp"} eyebrow="Our family’s ticket-buying advice" title="How to get the most value from your visit" hint="Our firsthand advice for comparing tickets, packages and extras.">
   {sections.map(([title,copy,links])=><div key={title} style={{borderTop:"1px solid #d3e1e5",padding:"16px 0 8px"}}><h3>{title}</h3><p>{copy}</p>{links?.length?<div className={styles.related}>{links.map(([label,url])=>{if(url.startsWith("/"))return <Link key={url} href={url}>{label}</Link>;const href=seaWorldAffiliateHref(url);return <a key={url} href={href} target="_blank" rel={href!==url?"sponsored noopener noreferrer":"noopener noreferrer"}>{label}{href!==url?" (affiliate link)":""}</a>})}</div>:null}</div>)}
   <p className={styles.notice}>Offers, fees, park access and discounts can change. Compare current prices and inclusions in the ticket comparison sections; we may earn a commission from qualifying affiliate purchases.</p>
 </PricingDisclosure>;
}
