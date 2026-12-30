"use client";
import {useEffect,useState} from "react";
import {FloridaParkMatcher} from "@/components/florida-park-matcher";
import {DisneyParkMatcher,type DisneyPlanSelection} from "@/components/disney-park-matcher";
import {PricingDisclosure} from "@/components/pricing-disclosure";
import {HomeDisclosure} from "@/components/home-disclosure";
import "./planner-cards.css";
import {AdventureFinder,ADVENTURE_STEPS,type AdventureFilters,type Area} from "@/components/adventure-finder";
import type {AdventureItem} from "@/lib/adventure-index";
import type {RegionKey} from "@/lib/places";
import type {ExternalRecommendation} from "@/lib/external-adventures";
import {destinationsForStay} from "@/lib/stay22";
import {Stay22HotelMap} from "@/components/stay22-hotel-map";
import {CityDealWidget} from "@/components/city-deal-widget";
import type {CityDealGroup} from "@/lib/city-deals";
import {ParkDayPlanner,type PlannerPark} from "@/components/park-day-planner";
import {JourneyPrep,prepHero} from "@/components/journey-prep";
import Link from "next/link";
import {floridaPlannerCities,beyondPlannerCities,normalizeAdventureCities} from "@/lib/adventure-destinations";

const STEP_IDS=["planner-discover","planner-tickets","planner-stays","planner-prep"] as const;
function stepForHash(hash:string){
 const id=hash.replace(/^#/,"");
 if(id==="adventure-finder")return 0;
 if(["planner-park-match","park-day-planner","planner-known-park"].includes(id))return 1;
 return STEP_IDS.findIndex(step=>step===id);
}

type Region={key:RegionKey;label:string;x?:number;y?:number;count:number};
type Props={entries:AdventureItem[];regions:Region[];recommendations:ExternalRecommendation[];resources:Record<RegionKey|"any",{title:string;url:string}>;initial:AdventureFilters;parks:PlannerPark[];cityDeals:CityDealGroup[]};
function startingCities(region:Area,recs:ExternalRecommendation[]){
 if(region==="beyond-florida")return beyondPlannerCities;
 if(region==="disney-world")return ["Walt Disney World"];
 if(region==="any")return floridaPlannerCities;
 const subset=recs.filter(r=>region==="theme-parks"?r.interests.includes("theme")||r.interests.includes("waterpark"):r.region===region);
 const cities=normalizeAdventureCities(subset.map(r=>r.city)).slice(0,15);
 return cities.length?cities:floridaPlannerCities;
}
export function AdventurePlan({entries,regions,recommendations,resources,initial,parks,cityDeals}:Props){
 const [area,setArea]=useState<Area>(initial.region);
 const [activeStep,setActiveStep]=useState(0);
 useEffect(()=>{
   const selectFromHash=()=>{const step=stepForHash(window.location.hash);if(step>=0)setActiveStep(step);};
   selectFromHash();
   window.addEventListener("hashchange",selectFromHash);
   return ()=>window.removeEventListener("hashchange",selectFromHash);
 },[]);
 const [disneySelection,setDisneySelection]=useState<DisneyPlanSelection|null>(null);
 const [hasResults,setHasResults]=useState(Boolean(initial.run));
 const [tripInterest,setTripInterest]=useState<AdventureFilters["interest"]>(initial.interest);
 const [preferences,setPreferences]=useState<AdventureFilters>(initial);
 const [attraction,setAttraction]=useState("");
 const [cities,setCities]=useState(()=>startingCities(initial.region,recommendations));
 const [selected,setSelected]=useState("");
 const [searchedDestinations,setSearchedDestinations]=useState<string[]>([]);
 const worldwide=area==="beyond-florida";
 const featured=destinationsForStay("plan-your-adventure",cities,"floridaguides");
 const locations=worldwide?[...featured,...searchedDestinations.filter(name=>!featured.some(d=>d.name===name)).map(name=>({name,address:name}))]:featured;
 const city=locations.find(d=>d.name===selected)?.name??locations[0]?.name??"";
 const localGroups:CityDealGroup[]=locations.flatMap(d=>{
   const group=cityDeals.find(g=>g.city===d.name);
   if(worldwide)return [{city:d.name,attractions:[],activities:"https://www.stay22.com/allez/getyourguide?"+new URLSearchParams({aid:"aikenadventures",address:d.address,campaign:"plan-your-adventure"}),groupon:group?.groupon??"https://www.kqzyfj.com/click-100656272-15736243?url="+encodeURIComponent("https://www.groupon.com/"),entertainment:"https://www.anrdoezrs.net/click-100656272-15482517"}];
   return group?[group]:[];
 });
 const searchDestination=(destination:string)=>{
   const name=destination.trim();if(!name)return;
   const existing=locations.find(d=>d.name.toLowerCase()===name.toLowerCase());
   const chosen=existing?.name??name;
   setSearchedDestinations(prev=>existing?prev:[...new Set([...prev,chosen])]);setSelected(chosen);
 };
 const changeArea=(next:Area)=>{
   setHasResults(false);setArea(next);setAttraction("");setPreferences(p=>({...p,region:next,interest:next==="beyond-florida"?"any":p.interest,age:next==="beyond-florida"?"any":p.age}));setSearchedDestinations([]);if(next!==area)setDisneySelection(null);
   const nextCities=startingCities(next,recommendations);
   setCities(nextCities);setSelected(nextCities[0]??"");
 };
 const updateCities=(next:string[],region:Area,interest:AdventureFilters["interest"])=>{
   setHasResults(true);setTripInterest(interest);setAttraction("");
   const normal=normalizeAdventureCities(next);
   const nextCities=normal.length?normal:startingCities(region,recommendations);
   setArea(region);setCities(nextCities);setSelected(nextCities[0]??"");
 };
 const parkMode=area==="disney-world"||area==="theme-parks";
 const matchedPark=parkMode&&disneySelection?parks.find(p=>p.slug===disneySelection.slug):undefined;
 const showStroller=!worldwide&&(parkMode||tripInterest==="theme"||tripInterest==="waterpark");
 const prepContext={...preferences,region:area,interest:tripInterest,park:matchedPark?.slug,attraction,city,childAges:disneySelection?.childAges};
 const areaName=area==="beyond-florida"?"Beyond Florida":area==="any"?"Anywhere in Florida":area==="disney-world"?"Walt Disney World":area==="theme-parks"?"Florida theme parks & attractions":regions.find(r=>r.key===area)?.label??"Florida";
 const chooseCity=(next:string,attractionId?:string)=>{
   if(attractionId)setAttraction(attractionId);
   const names=normalizeAdventureCities([next]);if(!names.length)return;
   setCities(prev=>[...new Set([...prev,...names])]);setSelected(names[0]);
 };
 return <div className="home-editorial adventure-plan-page">
   <header className="section-wrap planner-masthead-wrap">
      <div className="planner-masthead">
        <p className="eyebrow">AikenAdventures · free trip planning</p>
        <h1>Plan your next adventure in 4 easy steps</h1>
        <p>Find places to go, things to do, hotels to stay and packing tips tailored to your family.</p>
        <span className="planner-current-area">Exploring: {areaName}</span>
      </div>
      <nav className="planner-journey-nav" aria-label="Explore all four planning steps">
        {ADVENTURE_STEPS.map((step,i)=><a key={step.label} href={"#"+STEP_IDS[i]} aria-current={activeStep===i?"step":undefined} onClick={()=>setActiveStep(i)}><b>{i+1}</b><span><strong>{step.label}</strong><small>{step.question}</small></span></a>)}
      </nav>
   </header>
   <div className="section-wrap planner-card-deck">
      <p className="planner-card-prompt"><span className="planner-prompt-mobile">Your choices carry from one step to the next. Open the card you need whenever you're ready.</span><span className="planner-prompt-desktop">Choose a step above or continue below. Your choices carry through your plan.</span></p>
      <div className="planner-card-grid" data-active-step={activeStep}>
        <HomeDisclosure id="planner-discover" theme="articles" eyebrow={"Step 1 · "+ADVENTURE_STEPS[0].label} title={ADVENTURE_STEPS[0].question} description={area==="disney-world"?"Explore our Disney World guides, videos and tips. Find your park and compare tickets in Step 2.":area==="theme-parks"?"Discover Florida theme park guides and videos. Find your family’s best park match in Step 2.":`Find memorable places to visit ${area==="any"?"across Florida":worldwide?"beyond Florida":"in "+areaName}, with our guides and videos.`} action={area==="disney-world"?"Discover Disney tips":area==="theme-parks"?"Explore theme park guides":hasResults?"See your adventure ideas":"Choose your adventure"} aliases={["adventure-finder"]} initiallyOpen={Boolean(initial.run)} media={<img src="/images/portfolio/historic-coast-vivian-castillo.jpg" alt="" loading="lazy"/>}>
          <AdventureFinder entries={entries} regions={regions} recommendations={recommendations} resources={resources} variant="planner" initial={initial} onDestinationsChange={updateCities} onRegionChange={changeArea} onCityPick={chooseCity} onPlanPreferences={setPreferences}/>
        </HomeDisclosure>
        <HomeDisclosure id="planner-tickets" theme="pricing" eyebrow={"Step 2 · "+ADVENTURE_STEPS[1].label} title={ADVENTURE_STEPS[1].question} description={matchedPark?`Your park match is ${disneySelection?.parkLabel||matchedPark.name}. Compare admission for your family using your quiz choices.`:parkMode?"Discover which park fits your family, or choose the park you already want to visit and compare admission.":worldwide?"Browse tours, attractions and experiences worldwide with our booking partners.":`Find attraction deals and checked starting prices near ${city||areaName}.`} aliases={["planner-park-match","park-day-planner","planner-known-park"]} action={matchedPark?`Compare ${disneySelection?.parkLabel||matchedPark.name} tickets`:parkMode?"Find my park & compare prices":worldwide?"Browse experiences":"Compare ticket deals"} media={<img src="/images/portfolio/busch-gardens-colorful-tower.webp" alt="" loading="lazy"/>}>
        <section className="planner-stage planner-stage-body" aria-label="Attraction tickets and experiences">
     {parkMode?<><HomeDisclosure id="planner-park-match" theme="planner" eyebrow="Find your family’s best match" title={area==="disney-world"?"Which Disney park is right for us?":"Which Florida park is right for us?"} description="Not sure where to go? Compare parks by your family’s ages and favorite things to do, then carry your choice into the ticket calculator." action="Find my perfect park" media={<img src={area==="disney-world"?"/images/portfolio/magic-moment-disney-castle.webp":"/images/portfolio/peppa-rainbow-entrance.jpg"} alt="" loading="lazy"/>}>{area==="disney-world"?<DisneyParkMatcher pricingTarget="#park-day-planner" onPlanPark={setDisneySelection}/>:<FloridaParkMatcher pricingTarget="#park-day-planner" onPlanPark={selection=>{setDisneySelection(selection);if(selection.destination)chooseCity(selection.destination)}}/>}</HomeDisclosure><div style={{marginTop:14}}><PricingDisclosure id="planner-known-park" className="planner-ticket-disclosure" title="I already know my park" hint={matchedPark?`Compare ${disneySelection?.parkLabel||matchedPark.name} admission for your family.`:"Choose your park, family size and ticket options."} level={3}><ParkDayPlanner key={area} parks={area==="disney-world"?parks.filter(p=>p.group==="Walt Disney World"):parks} disneySelection={parkMode?disneySelection:null}/></PricingDisclosure></div></>:<CityDealWidget groups={localGroups} selectedCity={city} onCityChange={setSelected} browseOnly={worldwide}/>}
     {showStroller?<div className="planner-stroller-offer"><div><p className="eyebrow">Traveling with little ones?</p><h3>Leave the stroller at home</h3><p>Staying in the Orlando area? Compare stroller rentals from Kingdom Strollers, with delivery to eligible hotels and resorts. Check delivery locations and rental terms for your trip.</p></div><a className="button" href="https://www.kingdomstrollers.com/?ref=mwuynmf" target="_blank" rel="sponsored noopener noreferrer">Compare stroller rentals →</a><small>Affiliate link: we may earn a commission at no extra cost to you.</small></div>:null}
     <div className="planner-finish"><span>Planning somewhere else? Change your choices to explore more destinations.</span><a href="#planner-discover">Back to step 1 ↑</a></div>
        </section>
        </HomeDisclosure>
        <HomeDisclosure id="planner-stays" theme="planner" eyebrow={"Step 3 · "+ADVENTURE_STEPS[2].label} title={ADVENTURE_STEPS[2].question} description={worldwide?"Choose any destination worldwide and compare hotels and vacation rentals on the map.":`Compare hotel locations and prices near ${city||areaName}, or choose another destination from your plan.`} action="Find nearby hotels" media={<img src="/images/portfolio/staug-2023-local-tropical-lobby.jpg" alt="" loading="lazy"/>}>
        <section className="planner-stage planner-stage-body" aria-label="Find a place to stay">
      <div className="planner-city-status" aria-live="polite"><strong>{city}</strong><span>{parkMode?matchedPark?"Your park choice is "+(disneySelection?.parkLabel||matchedPark.name)+". Compare nearby hotels, or review your admission options in Step 2.":"Choose where to stay, or select a park in Step 2 to personalize your hotel search.":"Change the destination here, and your attraction deals in Step 2 will update too."}</span></div>
      <Stay22HotelMap destinations={locations} campaign="plan-your-adventure" selectedCity={city} onCityChange={setSelected} onDestinationSearch={worldwide?searchDestination:undefined}/>
      {area==="disney-world"||matchedPark?.group==="Walt Disney World"?<PricingDisclosure title="Ways to save on Disney resorts" hint="DVC rentals, resort packages and Good Neighbor hotels." level={3}><DisneyStayExtras/></PricingDisclosure>:null}
      <p className="adventure-result-note"><Link className="text-link" href="/eight-things-to-look-for-when-booking-a-hotel">8 things we check when booking a family hotel →</Link></p>
        </section>
        </HomeDisclosure>
        <HomeDisclosure id="planner-prep" theme="videos" eyebrow={"Step 4 · "+ADVENTURE_STEPS[3].label} title={ADVENTURE_STEPS[3].question} description="Find trip-specific travel tips, packing checklists and the essentials that help our family make more memories." action="See my travel essentials" media={<img src={prepHero(prepContext)} alt="" loading="lazy"/>}>
          <JourneyPrep context={prepContext}/>
        </HomeDisclosure>
      </div>
      <nav className="planner-step-controls" aria-label="Previous and next planning steps">
        {activeStep>0?<a className="button light" href={"#"+STEP_IDS[activeStep-1]} onClick={()=>setActiveStep(activeStep-1)}>← {ADVENTURE_STEPS[activeStep-1].label}</a>:<span/>}
        <span className="planner-step-count" aria-live="polite">Step {activeStep+1} of {ADVENTURE_STEPS.length}</span>
        {activeStep<ADVENTURE_STEPS.length-1?<a className="button" href={"#"+STEP_IDS[activeStep+1]} onClick={()=>setActiveStep(activeStep+1)}>{ADVENTURE_STEPS[activeStep+1].label} →</a>:<span/>}
      </nav>
   </div>
 </div>;
}


function DisneyStayExtras(){
 const dvcHref="https://dvcrentalstore.com/?utm_source=partner&utm_campaign=aikenadventures";
 const hotelHref="https://www.anrdoezrs.net/click-100656272-11556282?url="+encodeURIComponent("https://www.undercovertourist.com/orlando/hotels/");
 return <section className="planner-disney-stays" aria-label="More ways to save on Disney resorts">
   <p className="eyebrow">Insider ways to stay for less</p><h3>Dreaming of a Disney resort?</h3><p>Compare these two ways to stay on Disney property before you book. Look at the same dates, room types, taxes and cancellation rules.</p>
   <div className="planner-disney-grid">
     <article><img src="/images/portfolio/dvc-rental-lodge-family.webp" alt="Our family during our Animal Kingdom Lodge stay" loading="lazy"/><div><p className="eyebrow">Our family tried it</p><h4>Disney Deluxe Resorts for less</h4><p>Rent Disney Vacation Club points through DVC Rental Store without a membership. For our hosted Animal Kingdom Lodge stay in 2024, we compared $760 for two nights with $1,620 direct through Disney. Rates and room availability vary.</p><a className="button" href={dvcHref} target="_blank" rel="sponsored noopener noreferrer">Compare DVC rentals →</a><p className="planner-partner-note">Our partner link. Mention AikenAdventures when you inquire.</p></div></article>
     <article><img src="/images/content/2022-10-15-20-18-13-adcc304910.webp" alt="" loading="lazy"/><div><p className="eyebrow">Hotels &amp; tickets</p><h4>Compare Disney resort packages</h4><p>Undercover Tourist is our favorite source for discounted Disney World tickets. You can often save even more by booking your park tickets, hotel stay and rental car together. Compare the total for your dates, and remember that Disney offers hotels for a range of budgets.</p><a className="button" href={hotelHref} target="_blank" rel="sponsored noopener noreferrer">Compare resort deals →</a><p className="planner-partner-note">Affiliate link: we may earn a commission at no added cost.</p></div></article>
   </div>
   <p><Link className="text-link" href="/disney-world-good-neighbor-hotels-guide">Compare all Disney Good Neighbor hotels &amp; nightly rates →</Link></p>
 </section>;
}
