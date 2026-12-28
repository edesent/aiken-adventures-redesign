import Link from "next/link";
import { PricingDisclosure } from "@/components/pricing-disclosure";

type Resource={label:string;href:string};
type AccessGuide={sensory:string;queue:string;family?:string;official:Resource[];article?:Resource};
const checked="December 28, 2026";
const disneyArticle={label:"Our Disney World accessibility guide",href:"/visiting-disney-world-with-a-disability"};
const universalArticle={label:"Our Universal accessibility guide",href:"/visiting-universal-studios-with-disabilities"};
const merlinArticle={label:"Our LEGOLAND & Peppa Pig accessibility guide",href:"/visiting-legoland-or-peppa-pig-theme-park-with-disabilities"};
const disneyOfficial="https://disneyworld.disney.go.com/guest-services/";
const disneyBreaks:Record<string,string>={
 "magic-kingdom":"One suggested break area is Center Street off Main Street, U.S.A.",
 "epcot":"Disney identifies the garden seating area in Japan and the garden area in the United Kingdom as possible break spots.",
 "hollywood-studios":"Disney suggests the area beside The Hollywood Brown Derby and the corridor from Toy Story Land toward Galaxy’s Edge.",
 "animal-kingdom":"Disney lists spots along the Gorilla Falls Exploration Trail and Maharajah Jungle Trek."
};
const disneyParks=new Set(["disney-world","magic-kingdom","epcot","hollywood-studios","animal-kingdom"]);
const universalParks=new Set(["universal-orlando","universal-studios-florida","islands-of-adventure","epic-universe","volcano-bay"]);
const universalOfficial="https://www.universalorlando.com/web/en/us/plan-your-visit/accessibility-information";
const legoOfficial="https://www.legoland.com/florida/plan-your-visit/know-before-you-go/accessibility-information/";
const rideProgram="Ask Guest Services about the Ride Accessibility Program before joining lines. Staff match individual abilities to ride safety requirements; eligible guests who have difficulty waiting may receive alternative queue access. Check the individual attraction rules.";

function guideFor(slug:string):AccessGuide|undefined {
 if(disneyParks.has(slug)) return {
  sensory:"Disney’s neurodivergent guest resources describe sensory effects and suggested places to take breaks. "+(disneyBreaks[slug]??"Check the park-by-park break-area list before you go."),
  queue:"Disability Access Service (DAS) is evaluated individually for guests unable to tolerate a conventional queue for extended periods because of a developmental disability. If approved, it provides a return time comparable to the standby wait. Request a live video consultation up to 60 days ahead, including your visit day.",
  family:"Ask about Rider Switch at participating rides when someone cannot or does not want to board and cannot wait alone. All four theme parks offer Baby Care Centers for feeding, nursing and changing.",
  official:[{label:"Sensory information & break areas",href:disneyOfficial+"neurodivergent/"},{label:"DAS eligibility & registration",href:disneyOfficial+"disability-access-service/"},{label:"Rider Switch",href:disneyOfficial+"rider-switch/"},{label:"Baby Care Centers",href:disneyOfficial+"baby-care-centers/"}],
  article:disneyArticle
 };
 if(slug==="typhoon-lagoon"||slug==="blizzard-beach") return {
  sensory:"Review the individual attraction information for water, motion, noise, transfer requirements and accessibility advisories. Plan breaks together; ask a Cast Member for a suitable resting area.",
  queue:"The theme-park DAS program is not a water-park admission or ride-access guarantee. Ask Disney’s accessibility team about the water park and your family’s specific needs.",
  family:"Disney has a dedicated small-child splash area at each water park. Baby Care Centers are not offered at the water parks, but most restrooms have changing stations.",
  official:[{label:"Water park attraction accessibility",href:slug==="typhoon-lagoon"?"https://disneyworld.disney.go.com/attractions/typhoon-lagoon/":"https://disneyworld.disney.go.com/attractions/blizzard-beach/"},{label:"Disney accessibility services",href:disneyOfficial+"guests-with-disabilities/"},{label:"Baby Care locations",href:disneyOfficial+"baby-care-centers/"}],
  article:disneyArticle
 };
 if(universalParks.has(slug)){
  const sensory=slug==="universal-studios-florida"?"Universal lists a dedicated quiet room at Health Services in Production Central.":slug==="epic-universe"?"Universal lists a dedicated quiet room at the Family Care Center near the Ministry of Magic area.":slug==="universal-orlando"?"Universal lists dedicated quiet rooms at Universal Studios Florida (Health Services in Production Central) and Epic Universe (Family Care Center near the Ministry of Magic area).":"Check the resort’s sensory planning guide for less busy areas; ask staff about a suitable place to rest.";
  const aqua=slug==="volcano-bay";
  return {
   sensory:"Review the resort’s cognitive-disability planning guide before your visit for attraction details and sensory information. "+sensory,
   queue:"For disability-related queue assistance, begin the IBCCES Individual Accessibility Card registration within 30 days of your visit, preferably at least 48 hours ahead. The card does not guarantee an Attractions Assistance Pass (AAP); Universal determines the accommodation. "+(aqua?"Guests approved for an AAP must visit Volcano Bay Guest Services for the designated wristband.":"Universal also provides queue re-entry when a guest needs a brief break and their party stays in line."),
   family:aqua?"Read the separate Volcano Bay ride safety guide for water ride requirements. Stroller rentals are not offered at Volcano Bay.":"Ask the ride attendant how Child Swap works so adults can take turns riding while a child sits out. Check the park’s ride-height and family-services information.",
   official:[{label:"Universal accessibility & sensory resources",href:universalOfficial},{label:"IBCCES card application",href:"https://www.accessibilitycard.org/"},{label:"Child Swap & family services",href:"https://www.universalorlando.com/web/en/us/plan-your-visit/hours-information/childcare-services"}],
   article:universalArticle
  };
 }
 if(slug==="seaworld-orlando") return {
  sensory:"Sesame Street Land is a Certified Autism Center. The official guide lists a quiet room in its Childcare Facility and identifies the area between Dolphin Cove and the SeaWorld Rescue Center as another lower-stimulation option.",
  queue:rideProgram,
  family:"Check the park’s sensory information and individual ride requirements; plan downtime between animal presentations and rides.",
  official:[{label:"SeaWorld accessibility & sensory guide",href:"https://seaworld.com/orlando/help/guests-with-disabilities/"}],
  article:{label:"Our SeaWorld accessibility guide",href:"/a-quick-guide-for-visiting-seaworld-with-a-disability"}
 };
 if(slug==="busch-gardens-tampa") return {
  sensory:"Busch Gardens publishes a guide covering autism, sensory needs, hearing, vision, mobility and ride requirements. Ask Guest Relations which areas may be suitable for a quieter break.",
  queue:rideProgram,
  family:"The park lists companion restrooms, including one behind Snack-n-geti in Sesame Street Safari of Fun. Look at walking distances, show times and ride height limits before your visit.",
  official:[{label:"Busch Gardens accessibility guide",href:"https://buschgardens.com/tampa/park-info/accessibility-guide/"},{label:"Ride Accessibility Program",href:"https://buschgardens.com/tampa/park-info/ride-accessibility-program/"}],
  article:{label:"Our Busch Gardens accessibility guide",href:"/visiting-busch-gardens-with-a-disability"}
 };
 if(slug==="aquatica-orlando") return {
  sensory:"Aquatica publishes a sensory guide for water attractions and identifies a quiet room near Turi’s Kid Cove, with adjustable lighting and seating.",
  queue:rideProgram,
  family:"Family/companion restrooms are available. Review swim and height rules for each attraction, and plan stops for a dry break.",
  official:[{label:"Aquatica autism & sensory resources",href:"https://aquatica.com/orlando/help/guests-with-disabilities/certified-autism-center/"},{label:"Aquatica accessibility guide",href:"https://aquatica.com/orlando/help/guests-with-disabilities/"}]
 };
 if(slug==="discovery-cove") return {
  sensory:"Discovery Cove provides a sensory guide to help you anticipate stimulation during each experience.",
  queue:"Contact the park about its Park Accessibility Program. Water and animal experiences have individual mobility and safety requirements; participation is not guaranteed.",
  family:"Build a flexible day around your family’s comfort with water, animals, crowds and changing facilities. Confirm any specific accommodation with the park before booking.",
  official:[{label:"Discovery Cove sensory resources",href:"https://discoverycove.com/orlando/help/guests-with-disabilities/certified-autism-center/"},{label:"Discovery Cove accessibility guide",href:"https://discoverycove.com/orlando/help/guests-with-disabilities/"}]
 };
 if(slug==="adventure-island") return {
  sensory:"Adventure Island’s accessibility information addresses sensory needs along with physical, hearing and vision accommodations. Ask Guest Relations about a suitable place for a break.",
  queue:rideProgram,
  family:"Review the individual water attractions for ride height and transfer requirements; leave room to rest throughout the day.",
  official:[{label:"Adventure Island accessibility guide",href:"https://adventureisland.com/park-info/accessibility-guide/"}]
 };
 if(slug==="legoland"||slug==="legoland-water-park"){
  const water=slug==="legoland-water-park";
  return {
   sensory:water?"LEGOLAND publishes a separate Water Park sensory guide and lists a quiet room at Water Park Guest Services.":"LEGOLAND offers downloadable sensory guides and quiet rooms at the DUPLO Valley Baby Care Center and First Aid. Its LEGO Movie World sensory room requires a HERO Access Pass.",
   queue:water?"The theme park’s HERO Access Pass is not valid for Water Park attractions. Check individual water attraction requirements and ask Water Park Guest Services about assistance.":"Visit Guest Services about the HERO Access Pass if a disability makes extended queues difficult. If approved, return times are comparable to standby waits; instant boarding is not guaranteed. Ask staff about eligibility and the current process.",
   family:water?"Review swim and height restrictions, and confirm support needs with the resort before visiting.":"DUPLO Valley Baby Care Center has private nursing and changing areas, quiet space and a companion restroom. Request individual accessibility help at least seven days in advance when possible.",
   official:[{label:"LEGOLAND accessibility & sensory guides",href:legoOfficial},{label:"HERO Access Pass policy",href:"https://florida-support.legoland.com/hc/en-us/articles/115000611492-What-is-the-HERO-Access-Pass-at-LEGOLAND-Florida"}],
   article:merlinArticle
  };
 }
 if(slug==="peppa-pig") return {
  sensory:"The park’s sensory guide rates each preschool attraction by senses such as sound, sight and touch. Use it to pick suitable experiences and plan breaks rather than trying every ride.",
  queue:"Peppa Pig has its own HERO Access Pass process, separate from LEGOLAND. An approved pass offers expedited access once at each attraction, followed by return times for repeat rides; immediate boarding is not guaranteed. Ask Guest Services about your needs.",
  family:"Check height and rider requirements before waiting. The park offers a splash area and an indoor cinema; choose activities according to your child’s comfort and interests.",
  official:[{label:"Peppa Pig accessibility & sensory guide",href:"https://www.peppapigthemepark.com/florida/plan-your-visit/know-before-you-go/accessibility-sensory-guide/"}],
  article:merlinArticle
 };
}

export function ParkAccessibilityGuide({slug}:{slug:string}) {
 const guide=guideFor(slug);
 if(!guide)return null;
 return <div style={{margin:"16px 0"}}>
  <PricingDisclosure id="accessibility" eyebrow="Plan a comfortable family day" title="Accessibility & sensory-friendly planning" hint="Autism, sensory breaks, mobility, queue accommodations and little-kid logistics.">
   <p style={{margin:"0 0 12px"}}>Every family’s needs are different. A little preparation can make a park day much more manageable. These are park-provided resources, not a guarantee of any individual accommodation.</p>
   <ul style={{margin:"0 0 16px",paddingLeft:"1.3rem",display:"grid",gap:"9px",lineHeight:1.5}}>
    <li><strong>Sensory needs &amp; breaks:</strong> {guide.sensory}</li>
    <li><strong>Ride &amp; queue accommodations:</strong> {guide.queue}</li>
    {guide.family?<li><strong>Planning with kids:</strong> {guide.family}</li>:null}
   </ul>
   <p style={{fontWeight:700,margin:"0 0 7px"}}>Official planning resources</p>
   <ul style={{margin:"0 0 12px",paddingLeft:"1.3rem",display:"grid",gap:"7px"}}>
    {guide.official.map(r=><li key={r.href}><a className="text-link" href={r.href} target="_blank" rel="noopener noreferrer">{r.label}</a></li>)}
   </ul>
   {guide.article?<Link className="text-link" href={guide.article.href}>{guide.article.label} →</Link>:null}
   <p style={{fontSize:"0.82rem",color:"#536675",margin:"12px 0 0",lineHeight:1.45}}>Official park information checked {checked}. Accommodations, locations and attraction availability can change; confirm your family's specific needs with the park before travel.</p>
  </PricingDisclosure>
 </div>;
}
