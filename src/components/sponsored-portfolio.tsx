import Link from "next/link";
import { VideoCard } from "@/components/video-card";
import { CampaignCover } from "@/components/campaign-cover";
import { caseStudies } from "@/lib/case-studies";
import { PricingDisclosure } from "@/components/pricing-disclosure";
import styles from "@/app/work-with-us/partnership-disclosures.module.css";

const groups = [
  {id:"integration",title:"YouTube brand integrations",description:"Build your service naturally into a story viewers already want to watch.",examples:[
    {slug:"dvc-rental-store",videoId:"qWz3f_5z3D4",image:"/images/portfolio/dvc-rental-lodge-family.webp",summary:"Animal Kingdom Lodge resort storytelling that explains the value of renting Disney Vacation Club points while showing the experience first-hand."}
  ]},
  {id:"social-posts",title:"Short-form social campaigns",description:"Purposeful vertical videos, compelling hooks and lifestyle storytelling for social platforms.",examples:[
    {slug:"groupon",image:"/images/campaign-groupon-seaworld.jpg",summary:"Seasonal family experiences, creative calls to action and attraction-focused short videos for multiple campaigns."},
    {slug:"shibumi-shade",image:"/images/portfolio/shibumi-beach-shade.webp",summary:"Outdoor shade in action: beach-day preparation, a real beach outing and the Park Vista shade in everyday family life."},
    {slug:"united-parks-seaworld",image:"/images/portfolio/seaworld-orca-ig.webp",summary:"A seasonal food festival and annual-pass message adapted for Instagram, YouTube Shorts and TikTok."}
  ]},
  {id:"product-stories",title:"Product demonstrations & lifestyle content",description:"Show real products in use, in relatable family settings, with original close-ups, demonstrations and creative photography.",examples:[
    {slug:"western-rise",image:"/images/portfolio/western-rise-apparel.webp",summary:"Apparel photography and a vertical Reel showing the fit and movement of travel trousers."},
    {slug:"tozo",image:"/images/campaign-tozo-product.jpg",summary:"Original short-form earbud demonstrations and real-world product use."},
    {slug:"b-duck",image:"/images/campaign-duck-family.jpg",summary:"Children's footwear and accessories styled for fun family lifestyle content."},
    {slug:"labebe",image:"/images/campaign-labebe-family.jpg",summary:"Children's rocking alpaca shown in a playful family setting."},
    {slug:"kiwifotos",image:"/images/portfolio/kiwifotos-grip-demo.webp",summary:"A magnetic smartphone camera grip demonstrated in a real travel environment."},
    {slug:"insta360",image:"/images/portfolio/insta360-go3-review.webp",summary:"A hands-on action-camera review and family POV filmmaking guide."},
    {slug:"carnival-cruise-line",image:"/images/campaign-carnival-family.jpg",summary:"Colorful family lifestyle imagery and an entertaining short-form merchandise feature."},
    {slug:"bulk-n-natural",image:"/images/portfolio/bulk-vivian-aisle-vertical.jpg",summary:"An engaging retail-store walkthrough that makes the products and visitor experience the focus."}
  ]},
  {id:"hospitality",title:"Resort stays & hospitality features",description:"Let prospective guests see the rooms, atmosphere and details that make a stay memorable.",examples:[
    {slug:"dvc-reservations",image:"https://i.ytimg.com/vi/fAGpAti1ikA/maxresdefault.jpg",summary:"Room tours, dining and Disney resort experiences across a multi-year portfolio."},
    {slug:"dvc-rental-store",image:"/images/portfolio/dvc-rental-lodge-family.webp",summary:"A family stay at Disney’s Animal Kingdom Lodge, with resort tours and practical vacation-planning content."},
    {slug:"floridas-historic-coast",image:"/images/portfolio/staug-2023-local-welcome-mural.jpg",summary:"Lifestyle imagery and destination storytelling featuring The Local, St. Augustine's vibrant retro pink boutique motel."},
    {slug:"jacksonville-pink-glamper",image:"/images/case-study-glamper-exterior-bright.jpg",summary:"Creative accommodation storytelling with original photography of a distinctive pink camper and outdoor living spaces."},
    {slug:"daytona-beach",image:"/images/portfolio/daytona-canva-collage.webp",summary:"Family weekend storytelling featuring The Daytona hotel and memorable local experiences."}
  ]},
  {id:"destination-features",title:"Attraction, destination & dining features",description:"First-hand family experiences that help travelers discover places, imagine their visit and plan with confidence.",examples:[
    {slug:"peppa-pig-legoland",image:"https://i.ytimg.com/vi/U168ruPumuU/maxresdefault.jpg",summary:"A detailed theme park walkthrough for families with preschoolers."},
    {slug:"panama-city-beach",image:"/images/portfolio/pcb-skywheel-ig.webp",summary:"A family destination itinerary featuring attractions and memorable experiences."},
    {slug:"busch-gardens",image:"/images/portfolio/busch-gardens-colorful-tower.webp",summary:"Theme park and coaster experiences with family-oriented travel advice."},
    {slug:"clearwater-marine-aquarium",summary:"A first-hand marine-life experience for families."},
    {slug:"cayman-islands-turtle-centre",summary:"A family cruise-port wildlife encounter and destination feature."},
    {slug:"margaritaville-ocho-rios",image:"/images/case-study-marg-menu.jpg",summary:"Beachfront dining and editorial hospitality imagery in Jamaica."},
    {slug:"kekes-breakfast-cafe",image:"/images/portfolio/kekes-breakfast-plate.webp",summary:"First-hand breakfast and restaurant storytelling in Sarasota."},
    {slug:"rapids-waterpark",image:"/images/portfolio/rapids-mega-mayhem-slide.jpg",summary:"Water park coverage featuring the Mega Mayhem dueling water coaster."},
    {slug:"weeki-wachee",image:"/images/portfolio/weeki-entrance-fountain-wide.jpg",summary:"Florida's historic mermaid show and springs experience."},
    {slug:"kanapaha-botanical-gardens",image:"/images/portfolio/kanapaha-gazebo-ig.webp",summary:"Cinematic garden and destination discovery."},
    {slug:"imag-history-science-center",image:"/images/portfolio/imag-exterior.webp",summary:"Hands-on family science and interactive Fort Myers experiences."},
    {slug:"carson-springs",summary:"Wildlife close-ups and conservation-focused storytelling."},
    {slug:"colonial-experience",summary:"Living history and interactive exploration in St. Augustine."},
    {slug:"edison-ford",image:"/images/portfolio/edison-estate.webp",summary:"Historic architecture and original estate cinematography."},
    {slug:"sample-mcdougald-house",image:"/images/portfolio/sample-house-exterior.webp",summary:"Historic-home interiors, grounds and local culture."},
    {slug:"airport-lanes",summary:"Indoor family entertainment and a refreshed bowling venue."},
    {slug:"wekiva-island",summary:"Seasonal family recreation and holiday festivities."}
  ]}
] as const;
const metrics: Record<string,[string,string]> = {
  "this-magic-moment-travel-planners": [
    "44,270",
    "Featured video views"
  ],
  "dvc-reservations": [
    "255,453",
    "Reported campaign views · Feb 2024"
  ],
  "dvc-rental-store": [
    "14,524",
    "YouTube views · 6 videos"
  ],
  "groupon": [
    "24",
    "Published placements · 3 campaigns"
  ],
  "shibumi-shade": [
    "6,931",
    "Combined short-form views"
  ],
  "united-parks-seaworld": [
    "3 platforms",
    "1,368 vertical campaign views"
  ],
  "western-rise": [
    "1 Reel + 4 photos",
    "Featured creative samples"
  ],
  "tozo": [
    "1,049",
    "Measured video views"
  ],
  "b-duck": [
    "707",
    "Measured video views"
  ],
  "labebe": [
    "13,552",
    "Measured video views"
  ],
  "kiwifotos": [
    "857",
    "Featured video views"
  ],
  "insta360": [
    "1,275",
    "Review video views"
  ],
  "carnival-cruise-line": [
    "23.7K",
    "Combined post and video views"
  ],
  "bulk-n-natural": [
    "1,904",
    "Combined video views"
  ],
  "floridas-historic-coast": [
    "8:49",
    "Average YouTube watch duration · first 3 weeks"
  ],
  "jacksonville-pink-glamper": [
    "824",
    "Destination video views"
  ],
  "daytona-beach": [
    "18 Stories",
    "Original weekend campaign"
  ],
  "peppa-pig-legoland": [
    "329K+",
    "Featured video views"
  ],
  "panama-city-beach": [
    "2,869",
    "Campaign video views"
  ],
  "busch-gardens": [
    "36,441",
    "Toddler guide video views"
  ],
  "clearwater-marine-aquarium": [
    "857",
    "Long-form video views"
  ],
  "cayman-islands-turtle-centre": [
    "972",
    "Featured YouTube video views"
  ],
  "margaritaville-ocho-rios": [
    "13,045",
    "Measured video views"
  ],
  "kekes-breakfast-cafe": [
    "1,885",
    "YouTube video views"
  ],
  "rapids-waterpark": [
    "14,738",
    "YouTube views · two videos"
  ],
  "weeki-wachee": [
    "814",
    "Featured video views"
  ],
  "kanapaha-botanical-gardens": [
    "6,056",
    "Gainesville itinerary views"
  ],
  "imag-history-science-center": [
    "23,406",
    "YouTube views · two videos"
  ],
  "carson-springs": [
    "6,056",
    "Gainesville itinerary views"
  ],
  "colonial-experience": [
    "51.7%",
    "Short viewed · first 40 days"
  ],
  "edison-ford": [
    "19,839",
    "Fort Myers itinerary views"
  ],
  "sample-mcdougald-house": [
    "13,092",
    "Pompano Beach itinerary views"
  ],
  "airport-lanes": [
    "242",
    "Featured Short views"
  ],
  "wekiva-island": [
    "408",
    "Featured Short views"
  ]
};
function AchievementBadge({slug}:{slug:string}){
  const metric=metrics[slug]; if(!metric)return null;
  return <div style={{borderRadius:8,padding:"7px 9px",background:"linear-gradient(135deg,#fff4d1,#ffdf9e)",color:"#10384d",border:"1px solid #f9e6ae"}}><div style={{fontSize:"clamp(.95rem,2.8vw,1.35rem)",fontWeight:900,lineHeight:1.12}}>{metric[0]}</div><div style={{fontSize:".68rem",fontWeight:700,lineHeight:1.25,marginTop:3}}>{metric[1]}</div></div>;
}

type Sample = (typeof groups)[number]["examples"][number];
function CreativeSample({sample}:{sample:Sample}){
  const entry=caseStudies.find(c=>c.slug===sample.slug);if(!entry)return null;
  const href="/work-with-us/case-studies/"+sample.slug;
  const image=("image" in sample?sample.image:undefined)??entry.campaignPhoto?.src??(entry.partner.videos.length?`https://i.ytimg.com/vi/${entry.partner.videos[0].id}/hqdefault.jpg`:undefined);
  return <div className={styles.caseGalleryCard}>
    {"videoId" in sample ? <VideoCard id={sample.videoId} title="Animal Kingdom Lodge: DVC Rental Store integration" meta="Example of a brand integrated into a helpful resort video"/> : <Link href={href} className={styles.caseGalleryThumb} aria-label={`View ${entry.partner.name} case study`}>{sample.slug==="groupon"?<CampaignCover slug="groupon"/>:image?<img src={image} alt="" width={640} height={360} loading="lazy"/>:<span>Case study</span>}</Link>}
    <strong className={styles.caseGalleryName}>{entry.partner.name}</strong>
    <AchievementBadge slug={sample.slug}/>
    <p style={{margin:"1px 4px",fontSize:".82rem",lineHeight:1.45}}>{sample.summary}</p>
    <Link className={styles.caseGalleryAction} href={href}>View case study →</Link>
  </div>;
}

export function SponsoredPortfolio(){
 return <section className="section-wrap">
   <div className="section-heading"><p className="eyebrow">Advertising &amp; brand storytelling</p><h2>Explore our sponsored content</h2><p>Choose the kind of creative work you would like to see. View counts are dated campaign or video totals rather than unique reach or ad-specific views; see each case study for the measurement details.</p></div>
   <div className={styles.cards}>
     <PricingDisclosure className={styles.card} id="examples" level={3} title="YouTube commercial placements" hint="2 examples · Tap to explore" photo="/images/portfolio/magic-moment-sponsor-opening.webp">
       <p>Original scripted and edited mid-roll advertisements, placed within relevant family travel videos. See exactly what a custom commercial can look like.</p>
       <div className={styles.caseGallery}>
         <div className={styles.caseGalleryCard}><VideoCard id="zCC5cnTvR4U" title="This Magic Moment Travel Planners" meta="Original YouTube mid-roll · Written and edited by Anthony Aiken" start={55} end={114} posterSrc="/images/portfolio/magic-moment-sponsor-opening.webp"/><AchievementBadge slug="this-magic-moment-travel-planners"/><Link className={styles.caseGalleryAction} href="/work-with-us/case-studies/this-magic-moment-travel-planners#original-advertisement">View case study →</Link></div>
         <div className={styles.caseGalleryCard}><VideoCard id="HYxZsuz5OKA" title="DVCReservations.com" meta="Original YouTube mid-roll · Written and edited by Anthony Aiken" start={98} end={130} posterSrc="/images/portfolio/dvc-original-ad.jpg"/><AchievementBadge slug="dvc-reservations"/><Link className={styles.caseGalleryAction} href="/work-with-us/case-studies/dvc-reservations#original-advertisement">View case study →</Link></div>
       </div>
     </PricingDisclosure>
     {groups.map(group=>{
       const first=group.examples[0];const entry=caseStudies.find(c=>c.slug===first.slug);
       const photo=("image" in first?first.image:undefined)??entry?.campaignPhoto?.src??(entry?.partner.videos.length?`https://i.ytimg.com/vi/${entry.partner.videos[0].id}/hqdefault.jpg`:undefined);
       const count=group.examples.length;
       return <PricingDisclosure key={group.id} id={group.id} level={3} className={styles.card} title={group.title} hint={`${count} ${count===1?"example":"examples"} · Tap to explore`} photo={photo}>
         <p>{group.description}</p>
         <div className={styles.caseGallery}>{group.examples.slice(0,4).map(sample=><CreativeSample key={sample.slug} sample={sample}/>)}</div>
         {count>4?<details className={styles.caseMore}><summary><span className={styles.seeMore}>See {count-4} more examples +</span><span className={styles.seeLess}>Show fewer examples −</span></summary><div className={styles.caseGallery}>{group.examples.slice(4).map(sample=><CreativeSample key={sample.slug} sample={sample}/>)}</div></details>:null}
       </PricingDisclosure>;
     })}
   </div>
 </section>;
}
