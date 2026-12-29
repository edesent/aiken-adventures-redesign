import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ParkMediaCarousel } from "@/components/park-media-carousel";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DisneyParkMatcher } from "@/components/disney-park-matcher";
import { VideoCard } from "@/components/video-card";
import { ParkResultArtwork } from "@/components/park-result-artwork";
import { PriceButton } from "@/components/price-button";
import { ParkTicketQuickLook } from "@/components/park-ticket-quick-look";
import { ParkAccessibilityGuide } from "@/components/park-accessibility-guide";
import { PricingDisclosure } from "@/components/pricing-disclosure";
import { ResidentPassOptions } from "@/components/resident-pass-options";
import { VisualResourceLink } from "@/components/visual-resource-link";
import { FloridaMultiParkSection } from "@/components/florida-multipark";
import { priceForOffer, ticketPrices } from "@/lib/ticket-prices";
import { WildFloridaPackages } from "@/components/wild-florida-packages";
import { parkBookingAdvice } from "@/lib/park-booking-advice";
import { AdviceInlineText, parkAdviceLinks } from "@/components/advice-inline-links";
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
    <div className={styles.shell} style={{paddingBottom:24}}>
      <Breadcrumbs trail={[{label:"Ticket Deals",href:"/best-deals-attraction-tickets"},{label:park.name}]} />
      <header className={styles.header}>
        <div className={styles.headingArt}><ParkResultArtwork slug={park.slug} name={park.name} fallbackSrc={park.featured?`https://i.ytimg.com/vi/${park.featured.id}/hqdefault.jpg`:undefined}/></div>
        <p className="eyebrow">AikenAdventures · family travel guide</p>
        <h1 className="sticker sticker-md">{park.name}</h1>
        <p>Find the right admission for your family, compare actual ticket options and plan your next adventure.</p>
      </header>
      <ParkTicketQuickLook slug={park.slug} rows={park.offers.map(offer=>({offer,quote:priceForOffer(park.slug,offer)}))}/>
      {disneyHub ? <DisneyParkMatcher collapsible/> : null}
      {(disneyHub||legolandHub)?<nav aria-label="Other planning options" style={{display:"flex",justifyContent:"center",gap:"10px 20px",flexWrap:"wrap",margin:"12px 0 18px"}}><a className="text-link" href="#water-parks">Water park tickets →</a>{disneyHub?<a className="text-link" href="#resort-hotels">Compare lodging →</a>:null}</nav>:null}
      <PricingDisclosure className={styles.block} id="tickets" initialOpen={Boolean(disneyHub&&selectedDisneyPark)} eyebrow="Compare before you book" title={disneyHub?"Disney World theme park tickets & pricing":park.name+" admission & ticket prices"} hint="Compare available admission, ticket sellers and verified starting prices.">
        {disneyHub ? null : disneyIndividual || universalIndividual || legolandWaterIndividual ? <><ParkSpecificOffers park={park}/><div style={{marginTop:20}}><Link className="button reverse" href={disneyIndividual?"/parks/disney-world#tickets":universalIndividual?"/parks/universal-orlando#tickets":"/parks/legoland#tickets"}>{disneyIndividual?"Compare pricing for all Disney World parks →":universalIndividual?"Compare pricing for all Universal Orlando parks →":"Compare pricing for all LEGOLAND resort parks →"}</Link><p className={styles.finePrint}>Opens the full resort pricing guide on a separate page.</p></div></>:park.slug==="wild-florida" ? <WildFloridaPackages quotes={ticketPrices.filter(q=>q.park==="wild-florida")}/> : <><div className={styles.offers}>
          {dayOffers.slice(0,2).map((offer,index)=><article key={offer.href+offer.label} className={styles.offer}>
            <h3>{offer.label}</h3><p>{offer.note}</p>
            <PriceButton offer={offer} quote={priceForOffer(park.slug,offer)} primary={index===0} />
          </article>)}
        </div>
        {dayOffers.length>2?<PricingDisclosure level={3} className={styles.ticketMore} title={`Compare ${dayOffers.length-2} more ticket option${dayOffers.length===3?"":"s"}`} hint="See additional sellers, admission types and packages."><div className={styles.offers}>{dayOffers.slice(2).map(offer=><article key={offer.href+offer.label} className={styles.offer}><h3>{offer.label}</h3><p>{offer.note}</p><PriceButton offer={offer} quote={priceForOffer(park.slug,offer)}/></article>)}</div></PricingDisclosure>:null}
        <p className={styles.notice}>Check availability, ticket validity, taxes, cancellation rules and included amenities before purchase.</p></>}
        {disneyHub ? <><p>Disney World has four theme parks: Magic Kingdom, EPCOT, Hollywood Studios and Animal Kingdom. A one-day ticket is priced according to the park and date you choose. If you plan to spend several days at Disney World, compare multi-day tickets. Only pay extra for Park Hopper if you want to visit more than one Disney theme park on the same day.</p><div className={styles.universalTicketList}>{disneyThemeParkSlugs.map(parkSlug=>{const guide=getParkGuide(parkSlug);if(!guide)return null;return <PricingDisclosure key={parkSlug} level={3} id={"ticket-"+parkSlug} title={guide.name+" ticket options"} initialOpen={selectedDisneyPark?.slug===guide.slug} hint={selectedDisneyPark?.slug===guide.slug?"Your selected park · compare its current admission options.":"Compare the current park-specific admission options."}><ParkSpecificOffers park={guide}/><Link className="text-link" href={"/parks/"+guide.slug}>Full {guide.name} pricing & planning guide →</Link></PricingDisclosure>})}</div></>:null}
        {disneyHub ? <ResortCityPASSOffer park={park}/> : null}
        {universalHub ? <p>Compare Universal Studios Florida, Islands of Adventure and Epic Universe. The displayed one-day base quote for Universal Studios Florida or Islands of Adventure does not represent the price of an Epic Universe ticket; select the parks you want and compare ticket inclusions. For Volcano Bay, see the water park options below.</p>:null}
        {legolandHub ? <p>Check whether your chosen ticket includes the theme park, SEA LIFE or the water park. See dedicated water park options below.</p>:null}
        <p className={styles.finePrint}>Prices vary by date, ages, residency and package. Verified starting prices show the last check time; if a price is unavailable or outdated, use the seller link. Compare the same dates and inclusions.</p>
      </PricingDisclosure>
      {park.slug==="peppa-pig"?<p className={styles.notice}><strong>Taking a preschooler?</strong> <Link className="text-link" href="/peppa-pig-theme-park-with-a-preschooler">Read what our first Peppa Pig visit taught us about the rides, play areas and how much time to plan →</Link></p>:null}
      <ParkBookingAdvice slug={park.slug}/>
      {isUnited ? <FloridaMultiParkSection parkAnnualOffers={parkAnnualOffers}/> : null}
      {park.slug!=="discovery-cove"?<ResidentPassOptions group={park.group}/>:null}
      {disneyHub && disneyWaterGuide ? <PricingDisclosure className={styles.block} id="water-parks" eyebrow="Separate admission or eligible add-on" title="Disney water park tickets & pricing" hint="Compare Typhoon Lagoon and Blizzard Beach admission and combinations.">
        <p>Compare standalone tickets for either Blizzard Beach or Typhoon Lagoon when the park is open. These do not include admission to the four Disney theme parks. If you&rsquo;re visiting the theme parks too, compare the water park add-on options above.</p>
        <div className={styles.offers}>
          {disneyWaterGuide.offers.map((offer,index)=><article key={offer.href+offer.label} className={styles.offer}>
            <h3>{offer.label}</h3><p>{offer.note}</p><PriceButton offer={offer} quote={priceForOffer(disneyWaterGuide.slug,offer)} primary={index===1} />
          </article>)}
        </div>
        <div className={styles.related}>{disneyWaterParkSlugs.map(waterSlug=>{const guide=getParkGuide(waterSlug);return guide?<Link key={waterSlug} href={"/parks/"+waterSlug}>{guide.name} pricing guide & videos</Link>:null})}</div>
      </PricingDisclosure>:null}
      {(universalHub || legolandHub) && resortWaterGuide ? <PricingDisclosure className={styles.block} id="water-parks" eyebrow="Water park admission & combinations" title={resortWaterGuide.name+" tickets & pricing"} hint="Check water park admission, resort combos and family tips.">
        <p>{universalHub ? "Compare admission and multi-park options that specifically include Volcano Bay, and confirm opening dates before you book." : "Compare LEGOLAND resort ticket options that explicitly include the water park. Theme park or SEA LIFE admission alone does not necessarily include the water park."}</p>
        {legolandHub?<LegoWaterParkPlanning/>:null}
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
      <ParkAccessibilityGuide slug={park.slug}/>
      <PricingDisclosure className={styles.block} title="What to budget for" hint={disneyHub||disneyIndividual?"Tickets, parking, food and planning your day.":"Plan for the whole day: parking, food, lockers and family extras."}>
        {disneyHub||disneyIndividual?<><p>Don’t forget to also consider the following when pricing your theme park vacation:</p><ul className={styles.tips}>
          <li>Compare date-based one-park-per-day tickets versus Park Hopper tickets to make sure that you are getting the best value for what you want to accomplish each day.</li>
          <li>It’s helpful to know that children under 3 do not need theme park admission, but be sure to also check age-based rates for older children.</li>
          <li>Don’t forget to budget separately for parking, food, optional Lightning Lane and stroller rental.</li>
          <li>Always check ride height limits so that you know how many rides your children can enjoy within any given park.</li>
          <li>Finally, review show times and character meet-and-greet times and make dining reservations to plan your day efficiently and reduce walking.</li>
        </ul></>:<ul className={styles.tips}>{park.tips.map(tip=>legolandHub&&tip==="Compare pass tiers and parking benefits."?<li key={tip} id="parking"><strong>Parking:</strong> Standard parking starts at $35 plus tax per car; covered parking starts at $50 plus tax. Standard parking is about a 5–10 minute walk from the entrance. Rates vary by date. Buy parking separately from your admission ticket or at the toll booth. We usually purchase annual passes; check whether your pass includes standard parking before paying again. <a className="text-link" href="https://me-llflorida.na.tickets.legoland.com/packageList/keyword/Extras%20Parking%20and%20Transport?l=en" target="_blank" rel="noopener noreferrer">Buy standard or covered parking ↗</a> · <a className="text-link" href="https://florida-support.legoland.com/hc/en-us/articles/23687677465757-Do-I-need-to-pay-for-parking-if-I-m-an-Annual-Passholder-at-LEGOLAND-Florida" target="_blank" rel="noopener noreferrer">Check pass parking benefits ↗</a><p className={styles.finePrint}>Official starting prices checked Dec 26, 2026.</p></li>:<li key={tip}>{tip}</li>)}</ul>}
        {park.stroller ? <><h3>Traveling with little ones?</h3><p>Staying in the Orlando area or flying into Orlando International Airport? Compare stroller rentals through Kingdom Strollers. Confirm delivery or pickup eligibility for your location.</p><a className="button reverse" href="https://www.kingdomstrollers.com/?ref=mwuynmf" target="_blank" rel="sponsored noopener noreferrer">Check stroller rentals</a><p className={styles.finePrint}>We may earn a commission if you book through this link, at no extra cost to you.</p></>:null}
      </PricingDisclosure>
      {disneyHub||disneyIndividual?<PricingDisclosure className={styles.block} title="Surviving Disney: our essentials kit" hint="A few supplies that can make your Disney park day easier and more enjoyable.">
        <p>After many visits to Disney World with our children, we’ve learned that a little preparation can make all the difference. We’ve put together a list of our favorite park-day essentials, from comfortable walking shoes and ponchos to portable phone chargers, water bottles and supplies for those traveling with little ones. These are the things we recommend packing so you can spend less time worrying and more time making memories together.</p>
        <Link className="button reverse" href="/surviving-disney-essentials-kit">Explore our Surviving Disney essentials →</Link>
      </PricingDisclosure>:null}
      {!disneyHub && !universalHub && related.length ? <PricingDisclosure className={styles.block} title={park.group==="Other Florida attractions"?"Explore more Florida attractions":"Plan another nearby adventure"} hint="More park and attraction pricing guides."><div className={styles.related}>{related.map(p=><Link key={p.slug} href={"/parks/"+p.slug}>{p.name}</Link>)}</div></PricingDisclosure>:null}
      {park.slug==="peppa-pig"||legolandHub?<LegoResortOptions/>:null}
      {disneyHub?<DisneyResortOptions/>:null}
    </div>
    <ParkMediaCarousel slug={park.slug}/>
    <div className={styles.shell} style={{paddingTop:8}}>
      <div className={styles.related}><Link href="/best-deals-attraction-tickets">All park ticket guides</Link><Link href="/work-with-us">Work with us</Link></div>
    </div>
    </>
  );
}

/** A ticket-first resort page: select a park, then compare the actual sellers. */
/** Resort-wide package, separate from single-day park-specific tickets. */
function ResortCityPASSOffer({park}:{park:ParkGuide}){
 const offer=park.offers.find(o=>o.href.includes("14557052"));
 if(!offer)return null;
 return <PricingDisclosure level={3} title={offer.label} hint="Compare a multi-day resort ticket, not a one-day price."><p>{offer.note}</p><p className={styles.finePrint}>We may earn a commission on qualifying purchases at no extra cost to you.</p><PriceButton offer={offer} quote={priceForOffer(park.slug,offer)} merchantLabel="CityPASS"/></PricingDisclosure>;
}
function ParkSpecificOffers({park}:{park:ParkGuide}){
 const disney=isDisneyThemePark(park.slug);
 const universal=isUniversalThemePark(park.slug);
 return <>
 <p>{disney?<>If you're spending the day at <strong>{park.name}</strong>, start with a one-day ticket for that park and your visit date. If you plan to visit Disney World over several days, take a look at multi-day tickets, too. A Park Hopper ticket lets you visit more than one Disney theme park on the same day, so you may not need that extra expense if you're spending the whole day in one park.</>:universal?<>Choose a ticket that specifically includes <strong>{park.name}</strong>. A ticket to another Universal park does not automatically include this one. Check the included parks and the number of days.</>:<>Choose a LEGOLAND resort ticket that specifically includes the water park. Theme Park admission alone does not include it.</>}</p>
 {park.slug==="legoland-water-park"?<LegoWaterParkPlanning/>:null}
 <div className={styles.offers}>{park.offers.map((offer,index)=>{
  const merchant=offer.href.includes("11556282")?"Undercover Tourist":offer.href.includes("15736243")?"Groupon":offer.href.includes("14557052")?"CityPASS":disney?"Disney official tickets":universal?"Universal official tickets":"LEGOLAND official tickets";
  return <article key={offer.label+offer.href} className={styles.offer}><h3>{disney?park.name+" · "+merchant:offer.label}</h3><p>{offer.note}</p><PriceButton offer={offer} quote={priceForOffer(park.slug,offer)} primary={index===0} merchantLabel={merchant}/></article>
 })}</div>
 </>;
}

/** Keep the family-tested water park guide available wherever its tickets are compared. */
function LegoWaterParkPlanning(){
  return <div className={styles.offer} style={{margin:"14px 0"}}>
    <h3>Planning your family's water park day?</h3>
    <p>We usually make the water park the main event, stopping for a few theme park rides on the way in and out. Our family guide includes finding shade, play areas for little kids, the lazy river, lunch and what to pack.</p>
    <VisualResourceLink href="/legoland-florida-water-park-with-kids-perfect-day" title="Read our LEGOLAND Water Park family guide" description="Our firsthand advice for making the most of the day with small children." label="Learn more" photo="/images/article-sections/legoland-water-park-entrance.webp"/>
    <p><strong>Seasonal closure:</strong> LEGOLAND lists February 13, 2027 as the planned reopening date. <a className="text-link" href="https://florida-support.legoland.com/hc/en-us/articles/115000830051-When-is-the-LEGOLAND-Florida-Water-Park-open-or-closed" target="_blank" rel="noopener noreferrer">Check operating dates ↗</a>.</p>
    <p>There is no water park-only ticket because it is inside the theme park. A regular theme park ticket can be upgraded for $30 plus tax per person on the day of your visit at the water park admission windows, when available. Compare that with a combo ticket or eligible annual pass. <a className="text-link" href="https://florida-support.legoland.com/hc/en-us/articles/115000610492-How-much-does-it-cost-to-add-LEGOLAND-Water-Park-admission-to-my-LEGOLAND-Florida-ticket" target="_blank" rel="noopener noreferrer">Official upgrade details ↗</a>.</p>
    <p className={styles.finePrint}>Official seasonal and upgrade information checked December 28, 2026. Prices, availability and operating dates may change.</p>
  </div>;
}

function UniversalPricingPage() {
  const groups=["universal-studios-florida","islands-of-adventure","epic-universe","volcano-bay"];
  const resortGuide=getParkGuide("universal-orlando");
  const hotelOffer=resortGuide?.offers.find(offer=>offer.href.includes("undercovertourist"));
  const merchant=(href:string)=>href.includes("groupon.com")||href.includes("groupon.com%")?"Groupon":href.includes("undercovertourist")?"Undercover Tourist":"Universal official tickets";
  return <>
    <div className={styles.shell} style={{paddingBottom:24}}>
      <Breadcrumbs trail={[{label:"Pricing Guides",href:"/best-deals-attraction-tickets"},{label:"Universal Orlando Resort"}]}/>
      <header className={styles.header}>
        <div className={styles.headingArt}><ParkResultArtwork slug="universal-orlando" name="Universal Orlando Resort"/></div>
        <p className="eyebrow">AikenAdventures · pricing guide</p>
        <h1 className="sticker sticker-md">Universal Orlando Resort</h1>
        <p>Choose the parks your family wants to visit and compare ticket sources for the same dates.</p>
      </header>
      {resortGuide?<ParkTicketQuickLook slug={resortGuide.slug} rows={resortGuide.offers.map(offer=>({offer,quote:priceForOffer(resortGuide.slug,offer)}))}/>:null}
      <PricingDisclosure className={styles.block} eyebrow="Important details for your visit" title="Before you purchase Universal tickets" hint="Check opening dates, ticket inclusions and the cost of extras.">
        <p>Epic Universe and Volcano Bay require tickets that specifically include them. As of December 25, 2026, <a href="https://www.universalorlando.com/web/en/us/theme-parks/volcano-bay" target="_blank" rel="noopener noreferrer">Universal lists Volcano Bay as temporarily closed for maintenance</a>, with reopening planned by April 1, 2027. Check current park hours before buying. Budget for ride restrictions, parking, lockers and optional Express upgrades.</p>
        <p>Compare final prices including taxes and fees. A verified one-day base price for Universal Studios Florida or Islands of Adventure does not represent the price of Epic Universe or Volcano Bay admission.</p>
        <p>If you&rsquo;re staying in the Orlando area with little ones, <a href="https://www.kingdomstrollers.com/?ref=mwuynmf" target="_blank" rel="sponsored noopener noreferrer">compare stroller rentals</a>.</p>
        <p className={styles.notice}>Some ticket links are affiliate links. We may earn a commission at no extra cost to you. Confirm all prices, inclusions and restrictions before booking.</p>
      </PricingDisclosure>
      <ResidentPassOptions group="Universal Orlando"/>
      <PricingDisclosure className={styles.block} id="tickets" eyebrow="Choose your park" title="Compare Universal Orlando tickets" hint="Select the park and compare available ticket sellers."><p className={styles.finePrint}>Confirm Volcano Bay’s reopening calendar before purchasing.</p>
        <div className={styles.universalTicketList}>
          {groups.map(slug=>{
            const guide=getParkGuide(slug);
            if(!guide)return null;
            return <PricingDisclosure key={slug} level={3} id={slug==="volcano-bay"?"water-parks":slug} title={guide.name} hint="Open to compare ticket sellers and current prices.">
              <div className={styles.universalTicketSources}>
                {guide.offers.map((offer,index)=><div key={offer.href}>{offer.href.includes("11556282")?<p>{offer.note}</p>:null}<PriceButton offer={offer} quote={priceForOffer(guide.slug,offer)} primary={index===0} merchantLabel={merchant(offer.href)}/></div>)}
              </div>
            </PricingDisclosure>;
          })}
          {resortGuide?<ResortCityPASSOffer park={resortGuide}/>:null}
          <PricingDisclosure level={3} title="Entertainment.com member offers" hint="Compare potential membership savings.">
            <p>Entertainment lists an exclusive Universal Orlando Resort offer, with estimated savings of $40. Membership is required; exact ticket prices, eligible parks and dates are shown through the member offer, not publicly confirmed.</p>
            <div className={styles.universalTicketSources}>
              <a className="button deal-primary" href="https://www.anrdoezrs.net/click-100656272-15482517" target="_blank" rel="sponsored noopener noreferrer">Entertainment membership</a>
              <a className="button reverse" href="https://member.entertainment.com/offers/50362539" target="_blank" rel="noopener noreferrer">Existing member offer</a>
            </div><p className={styles.finePrint}>We may earn a commission if you join Entertainment.com through our link, at no extra cost to you.</p>
          </PricingDisclosure>
          <PricingDisclosure level={3} id="hotels" title="Universal hotels & vacation packages" hint="Compare lodging plus park tickets.">
            <p>One of the reasons we like Undercover Tourist is that you can often find extra savings when you book your hotel and theme park tickets together. Undercover Tourist currently advertises an extra $10 per qualifying ticket with a two-night resort stay, and selected five-night packages also offer savings. Take a look at Universal’s own seasonal hotel offers, too, so you can compare the whole cost of your vacation. Restrictions and availability vary.</p>
            <div className={styles.universalTicketSources}>
              {hotelOffer?<a className="button deal-primary" href={hotelOffer.href} target="_blank" rel="sponsored noopener noreferrer">Undercover Tourist packages</a>:null}
              <a className="button reverse" href="https://www.universalorlando.com/web/en/us/places-to-stay/hotels/special-offers" target="_blank" rel="noopener noreferrer">Universal hotel offers</a>
            </div>{hotelOffer?<p className={styles.finePrint}>We may earn a commission if you book through our Undercover Tourist link, at no extra cost to you.</p>:null}
          </PricingDisclosure>
        </div>
      </PricingDisclosure>
      <ParkAccessibilityGuide slug="universal-orlando"/>
      <ParkBookingAdvice slug="universal-orlando"/>
    </div>
    <ParkMediaCarousel slug="universal-orlando"/>
    <div className={styles.shell} style={{paddingTop:8}}>
      <div className={styles.related}><Link href="/best-deals-attraction-tickets">All park pricing guides</Link></div>
    </div>
  </>;
}

/** Real partner link from both hosted DVC Rental Store videos, alongside our
 * established website-specific Undercover Tourist CJ tracking destination. */
function DisneyResortOptions(){
  const hotelHref="https://www.anrdoezrs.net/click-100656272-11556282?url="+encodeURIComponent("https://www.undercovertourist.com/orlando/hotels/");
  const dvcHref="https://dvcrentalstore.com/?utm_source=partner&utm_campaign=aikenadventures";
  return <PricingDisclosure className={styles.block} id="resort-hotels" eyebrow="Where to stay · lodging" title="Find the best deal on your Disney World stay" hint="Compare Disney resorts, Good Neighbor hotels, DVC rentals and vacation bundles.">
    <p>Start with your travel dates, room needs, number of guests and the parks you want to visit. The cheapest nightly rate is not always the cheapest vacation. Compare the complete cost of lodging, taxes, resort fees, parking, transportation, breakfast and admission for the same dates.</p>
    <div className={styles.offers}>
      <article className={styles.offer}>
        <h3>Undercover Tourist hotel &amp; ticket bundles</h3>
        <p>Undercover Tourist is usually where we look first when planning a Disney vacation because, in our experience, we often find the best deals there. Some of the greatest savings can come when you bundle your park and attraction tickets with your hotel stay and a rental car, if your family actually needs one. In December 2026, Undercover Tourist listed savings up to 30% on selected resort stays from January 3 through April 29, 2027. Offers depend on availability and conditions. Before you book, compare the cost of your whole vacation with buying everything separately and with Disney’s own special offers.</p>
        <VisualResourceLink href={hotelHref} affiliate kind="hotel" title="Compare Undercover Tourist hotel deals" description="Find current options for lodging or eligible ticket packages." label="Booking partner"/>
        <p className={styles.notice}>We may earn a commission on qualifying purchases at no extra cost to you.</p>
      </article>
      <article className={styles.offer}>
        <h3>DVC Rental Store</h3>
        <p>Rent Disney Vacation Club points without buying a membership. DVC Rental Store hosted our family at Animal Kingdom Lodge in October 2024. At the time, we compared $760 through DVC Rental Store with $1,620 direct through Disney for the same two-night villa stay. Rates and availability vary; this is a historical comparison, not a current quote. Compare room type, cancellation terms and payment deadlines carefully.</p>
        <VisualResourceLink href={dvcHref} affiliate title="Explore DVC Rental Store" description="Compare Disney Vacation Club point rentals for your dates." label="Our hosted stay" photo="/images/portfolio/dvc-reservations-animal-kingdom-pool.webp"/>
        <p className={styles.notice}>Please mention AikenAdventures when you inquire. <Link href="/work-with-us/case-studies/dvc-rental-store">See our hosted stay.</Link></p>
      </article>
      <article className={styles.offer}>
        <h3>Walt Disney World Good Neighbor Hotels</h3>
        <p>Disney recognizes these independently operated hotels as meeting its Good Neighbor standards. They offer transportation to Disney theme parks, although a fee may apply. They can be a practical option for families who want extra room, breakfast or other amenities at a lower total cost. Check the hotel’s own shuttle schedule, parking, resort fees, breakfast and cancellation conditions.</p>
        <p><strong>Important:</strong> Good Neighbor status alone does not guarantee Early Theme Park Entry or the benefits of staying at a Disney Resort hotel. Verify your exact hotel on Disney’s current eligible-hotel list before booking.</p>
        <VisualResourceLink href="/disney-world-good-neighbor-hotels-guide" title="Explore all 42 Good Neighbor hotels" description="Browse the verified hotel list and compare rates for individual properties." label="AikenAdventures lodging guide" photo="/images/portfolio/magic-moment-disney-castle.webp"/>
        <p><a className="text-link" href="https://disneyworld.disney.go.com/resorts/good-neighbor-hotels/" target="_blank" rel="noopener noreferrer">Disney’s official overview ↗</a></p>
        <p><a className="text-link" href="https://disneyworld.disney.go.com/guest-services/early-entry/" target="_blank" rel="noopener noreferrer">Check Early Entry eligibility</a></p>
      </article>
      <article className={styles.offer}>
        <h3>Stay at a Disney Resort hotel</h3>
        <p>Compare Value, Moderate and Deluxe resorts, especially when an official room or package promotion aligns with your trip. Disney Resort hotel guests receive standard theme park parking and onsite transportation; eligible guests with admission receive 30-minute Early Theme Park Entry through 2027. Some Deluxe hotel and Villa stays qualify for extended evening hours on select nights. Consider the time saved and the convenience of returning to the room for a midday break.</p>
        <a className="button reverse" href="https://disneyworld.disney.go.com/special-offers/" target="_blank" rel="noopener noreferrer">Shop official Disney hotel deals →</a>
        <p><a className="text-link" href="https://disneyworld.disney.go.com/resort-hotels-benefits/" target="_blank" rel="noopener noreferrer">Compare Disney hotel benefits</a></p>
      </article>
    </div>
    <div className={styles.offer} style={{marginTop:12}}><h3>Compare other nearby hotels and vacation rentals</h3><p>Use our interactive hotel map to compare locations and rates near Walt Disney World. For bigger families, a suite or vacation rental with a kitchen may reduce both lodging and meal costs. Account for travel time, parking, cleaning fees and cancellation policies.</p><Link className="button" href="/plan-your-adventure?region=disney-world#planner-stays">Find nearby places to stay →</Link></div>
  </PricingDisclosure>;
}

function LegoResortOptions(){
  return <PricingDisclosure className={styles.block} id="resort-hotels" eyebrow="Stay close to the fun" title="Compare LEGOLAND resort hotels" hint="Compare room-only deals with hotel-and-ticket packages.">
    <p>Groupon currently lists room-only stays at LEGOLAND Hotel, Pirate Island Hotel and LEGOLAND Beach Retreat. Compare the total cost with LEGOLAND's own hotel-plus-ticket packages; the Groupon room offer does not include admission, and parking and taxes may be extra.</p>
    <div className={styles.universalTicketSources}>
      <a className="button deal-primary" href="https://www.kqzyfj.com/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Fga-bk-legoland-florida-resort-2" target="_blank" rel="sponsored noopener noreferrer">Check Groupon hotel deals</a><p className={styles.finePrint}>We may earn a commission if you book through this link, at no extra cost to you.</p>
      <a className="button reverse" href="https://www.legoland.com/florida/places-to-stay/" target="_blank" rel="noopener noreferrer">Official LEGOLAND hotel offers</a>
    </div>
  </PricingDisclosure>;
}

function ParkBookingAdvice({slug}:{slug:string}){
 const sections=parkBookingAdvice[slug];if(!sections?.length)return null;
 const inlineLinks=parkAdviceLinks(slug);
 return <PricingDisclosure className={styles.block} id="booking-advice" eyebrow="Our family’s ticket-buying advice" title="How to get the most value from your visit" hint="Our family’s experiences and practical advice for planning your day.">
   <p className={styles.finePrint}>Some of the links in our advice are affiliate links; we may earn a commission at no extra cost to you.</p>
   {sections.map(([title,copy,links])=><div key={title} style={{borderTop:"1px solid #d3e1e5",padding:"16px 0 8px"}}><h3>{title}</h3>{copy.split("\n\n").map((paragraph,index)=><p key={index}><AdviceInlineText text={paragraph} links={inlineLinks}/></p>)}{links?.length?<div className={styles.related}>{links.map(([label,url])=>{if(url.startsWith("/"))return <Link key={url} href={url}>{label}</Link>;const href=seaWorldAffiliateHref(url);return <a key={url} href={href} target="_blank" rel={href!==url?"sponsored noopener noreferrer":"noopener noreferrer"}>{label}{href!==url?" (affiliate link)":""}</a>})}</div>:null}</div>)}
   <p className={styles.notice}>Offers, fees, park access and discounts can change. Compare current prices and inclusions in the ticket comparison sections; we may earn a commission from qualifying affiliate purchases.</p>
 </PricingDisclosure>;
}
