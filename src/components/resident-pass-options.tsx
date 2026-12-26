import Link from "next/link";
import { PricingDisclosure } from "@/components/pricing-disclosure";
import { seaWorldAffiliateHref } from "@/lib/seaworld-affiliate";

const passGroups=[
 {group:"Walt Disney World",title:"Disney World resident annual passes",copy:"Disney’s Pixie Dust and Pirate Passes are Florida-resident options; the Sorcerer Pass is also available to eligible Disney Vacation Club members. Compare blockout days, reservation rules, full annual price and any available resident payment plan.",href:"https://disneyworld.disney.go.com/passholder-program/",guide:"/parks/disney-world",cta:"Compare official Disney passes"},
 {group:"Universal Orlando",title:"Universal Orlando resident passes",copy:"Compare the Florida-resident annual and seasonal pass tiers. Verify exactly which parks are included, whether parking is included and whether reservations or blockout dates apply. If you use FlexPay, compare the total first-year cost, including the down payment, and renewal rules.",href:"https://www.universalorlando.com/web/en/US/tickets-packages/annual-passes/fl-resident-prices",guide:"/parks/universal-orlando",cta:"Compare official Universal resident passes"},
 {group:"United Parks",title:"SeaWorld, Busch Gardens and water park passes",copy:"Compare annual passes for your home park or multiple Florida parks. Florida residents can check EZpay eligibility; look at total annual cost, parking benefits, guest tickets, renewal terms and the exact parks included. Discovery Cove is not included in the standard four-park admission pass.",href:"https://seaworld.com/orlando/special-offers/florida-parks-passes/",guide:"/parks/seaworld-orlando",cta:"Compare Florida multi-park passes"},
 {group:"Winter Haven",title:"LEGOLAND and Peppa Pig annual passes",copy:"Local families should compare annual pass tiers with individual visits; this is not necessarily a Florida-resident-only discount. Confirm Peppa Pig, the water park, SEA LIFE, parking and blockout dates for the exact pass before purchasing.",href:"https://www.legoland.com/florida/tickets-passes/annual-passes/",guide:"/parks/legoland",cta:"Compare official LEGOLAND passes"}
];
export function ResidentPassOptions({group}:{group?:string}){
 const options=group?passGroups.filter(p=>p.group===group):passGroups;
 if(!options.length)return null;
 return <PricingDisclosure id="resident-annual-passes" photo={group==="Walt Disney World"?"/images/portfolio/magic-moment-disney-castle.webp":group==="Universal Orlando"?"/images/parks/universal-studios-florida-park-art.jpg":group==="Winter Haven"?"/images/portfolio/peppa-rainbow-entrance.jpg":"/images/portfolio/busch-gardens-family-walk.webp"} eyebrow="For Florida residents & repeat visitors" title={group?"Florida resident & annual pass options":"Could an annual pass save you money?"} hint="Check resident eligibility and compare the full cost of repeat visits.">
 <p>If you visit a park several times each year, compare the full annual pass cost with the number of regular tickets and parking fees you would otherwise pay. A lower monthly installment is not the full price. A pass only saves money if your planned dates, admission and benefits fit your family.</p>
 {options.map(p=>{const href=seaWorldAffiliateHref(p.href);return <div key={p.group} style={{borderTop:"1px solid #d3e6eb",padding:"14px 0"}}><h3>{p.title}</h3><p>{p.copy}</p><a className="button reverse" href={href} target="_blank" rel={href!==p.href?"sponsored noopener noreferrer":"noopener noreferrer"}>{p.cta}</a>{!group?<p style={{marginTop:8}}><Link className="text-link" href={p.guide}>See our pricing guide →</Link></p>:null}</div>})}
 <p>Check the operator’s current terms, dates, residency documents and renewal rules. Prices are set by the seller and can change.</p>
 </PricingDisclosure>;
}
