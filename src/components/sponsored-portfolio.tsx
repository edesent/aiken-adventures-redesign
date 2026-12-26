import Link from "next/link";
import { VideoCard } from "@/components/video-card";
import { caseStudies } from "@/lib/case-studies";

const groups = [
  {id:"integration",title:"YouTube brand integrations",description:"Build your service naturally into a story viewers already want to watch.",examples:[
    {slug:"dvc-rental-store",videoId:"qWz3f_5z3D4",image:"/images/portfolio/dvc-rental-lodge-family.webp",summary:"Animal Kingdom Lodge resort storytelling that explains the value of renting Disney Vacation Club points while showing the experience first-hand."}
  ]},
  {id:"social-posts",title:"Short-form social campaigns",description:"Purposeful vertical videos, compelling hooks and lifestyle storytelling for social platforms.",examples:[
    {slug:"groupon",image:"/images/campaign-groupon-seaworld.jpg",summary:"Seasonal family experiences, creative calls to action and attraction-focused short videos for multiple campaigns."},
    {slug:"shibumi-shade",image:"/images/portfolio/shibumi-beach-shade.webp",summary:"Outdoor shade in action: beach-day preparation, a real beach outing and the Park Vista shade in everyday family life."},
    {slug:"united-parks-seaworld",image:"/images/portfolio/seaworld-festival-orca.jpg",summary:"A seasonal food festival and annual-pass message adapted for Instagram, YouTube Shorts and TikTok."}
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
    {slug:"dvc-reservations",image:"/images/portfolio/dvc-reservations-boardwalk-entrance.webp",summary:"Room tours, dining and Disney resort experiences across a multi-year portfolio."},
    {slug:"dvc-rental-store",image:"/images/portfolio/dvc-rental-lodge-family.webp",summary:"A family stay at Disney’s Animal Kingdom Lodge, with resort tours and practical vacation-planning content."},
    {slug:"floridas-historic-coast",image:"/images/portfolio/staug-2023-local-welcome-mural.jpg",summary:"Lifestyle imagery and destination storytelling featuring The Local, St. Augustine's vibrant retro pink boutique motel."},
    {slug:"jacksonville-pink-glamper",image:"/images/case-study-glamper-exterior-bright.jpg",summary:"Creative accommodation storytelling with original photography of a distinctive pink camper and outdoor living spaces."},
    {slug:"daytona-beach",image:"/images/portfolio/daytona-canva-collage.webp",summary:"Family weekend storytelling featuring The Daytona hotel and memorable local experiences."}
  ]},
  {id:"destination-features",title:"Attraction, destination & dining features",description:"First-hand family experiences that help travelers discover places, imagine their visit and plan with confidence.",examples:[
    {slug:"peppa-pig-legoland",image:"https://i.ytimg.com/vi/U168ruPumuU/maxresdefault.jpg",summary:"A detailed theme park walkthrough for families with preschoolers."},
    {slug:"panama-city-beach",image:"/images/portfolio/pcb-skywheel-editorial.jpg",summary:"A family destination itinerary featuring attractions and memorable experiences."},
    {slug:"busch-gardens",image:"/images/portfolio/busch-gardens-colorful-tower.webp",summary:"Theme park and coaster experiences with family-oriented travel advice."},
    {slug:"clearwater-marine-aquarium",summary:"A first-hand marine-life experience for families."},
    {slug:"cayman-islands-turtle-centre",summary:"A family cruise-port wildlife encounter and destination feature."},
    {slug:"margaritaville-ocho-rios",image:"/images/case-study-marg-menu.jpg",summary:"Beachfront dining and editorial hospitality imagery in Jamaica."},
    {slug:"kekes-breakfast-cafe",image:"/images/portfolio/kekes-breakfast-plate.webp",summary:"First-hand breakfast and restaurant storytelling in Sarasota."},
    {slug:"rapids-waterpark",image:"/images/portfolio/rapids-mega-mayhem-slide.jpg",summary:"Water park coverage featuring the Mega Mayhem dueling water coaster."},
    {slug:"weeki-wachee",image:"/images/portfolio/weeki-entrance-fountain-wide.jpg",summary:"Florida's historic mermaid show and springs experience."},
    {slug:"kanapaha-botanical-gardens",image:"/images/portfolio/kanapaha-gazebo.webp",summary:"Cinematic garden and destination discovery."},
    {slug:"imag-history-science-center",image:"/images/portfolio/imag-exterior.webp",summary:"Hands-on family science and interactive Fort Myers experiences."},
    {slug:"carson-springs",summary:"Wildlife close-ups and conservation-focused storytelling."},
    {slug:"colonial-experience",summary:"Living history and interactive exploration in St. Augustine."},
    {slug:"edison-ford",image:"/images/portfolio/edison-estate.webp",summary:"Historic architecture and original estate cinematography."},
    {slug:"sample-mcdougald-house",image:"/images/portfolio/sample-house-exterior.webp",summary:"Historic-home interiors, grounds and local culture."},
    {slug:"airport-lanes",summary:"Indoor family entertainment and a refreshed bowling venue."},
    {slug:"wekiva-island",summary:"Seasonal family recreation and holiday festivities."}
  ]}
] as const;
export function SponsoredPortfolio(){
 return <>
   <section className="section-wrap" id="examples"><div className="section-heading"><p className="eyebrow">Advertising & brand storytelling</p><h2>YouTube commercial placements</h2><p>Original scripted and edited mid-roll advertisements, placed within relevant family travel videos. See exactly what a custom commercial can look like.</p></div>
   <nav aria-label="Advertising formats" style={{display:"flex",flexWrap:"wrap",gap:10,marginBottom:24}}><a href="#examples" className="button">Commercial placements</a>{groups.map(g=><a key={g.id} href={"#"+g.id} className="button">{g.title}</a>)}</nav>
   <div className="video-grid">
   <div><VideoCard id="zCC5cnTvR4U" title="This Magic Moment Travel Planners" meta="Original YouTube mid-roll · Written and edited by Anthony Aiken" start={55} end={114} posterSrc="/images/portfolio/magic-moment-sponsor-opening.webp"/><p style={{marginTop:12}}><Link className="button" href="/work-with-us/case-studies/this-magic-moment-travel-planners#original-advertisement">View case study →</Link></p></div>
   <div><VideoCard id="HYxZsuz5OKA" title="DVCReservations.com" meta="Original YouTube mid-roll · Written and edited by Anthony Aiken" start={98} end={130} posterSrc="/images/portfolio/dvc-original-ad.jpg"/><p style={{marginTop:12}}><Link className="button" href="/work-with-us/case-studies/dvc-reservations#original-advertisement">View case study →</Link></p></div>
   </div></section>
   {groups.map(group=><section className="section-wrap" key={group.id} id={group.id} style={{scrollMarginTop:110}}><div className="section-heading"><p className="eyebrow">Creative examples</p><h2>{group.title}</h2><p>{group.description}</p></div><div className="video-grid">{group.examples.map(sample=>{
       const entry=caseStudies.find(c=>c.slug===sample.slug);if(!entry)return null;
       const image=("image" in sample?sample.image:undefined)??entry.campaignPhoto?.src??(entry.partner.videos.length?`https://i.ytimg.com/vi/${entry.partner.videos[0].id}/hqdefault.jpg`:undefined);
       return <article className="vcard" key={sample.slug}>{"videoId" in sample?<VideoCard id={sample.videoId} title="Animal Kingdom Lodge: DVC Rental Store integration" meta="Example of a brand integrated into a helpful resort video"/>:<Link href={"/work-with-us/case-studies/"+sample.slug} style={{display:"block"}}>{image?<img src={image} alt={entry.partner.name+" original portfolio imagery"} width={640} height={360} loading="lazy" style={{width:"100%",aspectRatio:"16/9",objectFit:"cover",borderRadius:12}}/>:null}</Link>}<div className="vcard-body"><h3>{entry.partner.name}</h3><p>{sample.summary}</p><Link className="button" href={"/work-with-us/case-studies/"+sample.slug}>View case study →</Link></div></article>
   })}</div></section>)}
 </>;
}
