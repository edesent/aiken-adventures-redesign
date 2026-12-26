// Shared park-match preferences: use the live ticket registry, not hard-coded prices.
import {ticketPrices} from "@/lib/ticket-prices";
const ease:Record<string,number>={"peppa-pig":4,"fun-spot-orlando":3,"fun-spot-kissimmee":3,"discovery-cove":3,"legoland-water-park":3,"aquatica-orlando":2,"adventure-island":3,"typhoon-lagoon":2,"blizzard-beach":2,"volcano-bay":1,"hollywood-studios":2,"magic-kingdom":1,"epcot":0,"animal-kingdom":0,"universal-studios-florida":1,"islands-of-adventure":1,"epic-universe":1,"seaworld-orlando":1,"busch-gardens-tampa":0,"legoland":1};
export const walkingEase=(slug:string)=>ease[slug]??0;
export const walkingLabel=(slug:string)=>["Spread-out park","Larger park","More compact touring","Compact park","Designed for a short, little-kid day"][walkingEase(slug)];
export const walkingAgePoints=(slug:string,age:number)=>walkingEase(slug)/4*(age<6?5:age<10?2:0);
export function comparableAdmission(slug:string,now:number){
 return ticketPrices.filter(q=>q.park===slug && q.unit==="per person" && Number.isFinite(q.amount)&&q.amount>0&&Date.parse(q.checkedAt)<=now&&now<Date.parse(q.expiresAt)&&/single.day|one.day|1.day|day resort/i.test(q.description)&&!/annual|seasonal|merlin pass|park admission not included|add.on|upgrade|[2-9].day package|multi.day/i.test(q.description)&&(!/sampler/i.test(q.description)||/full single.day/i.test(q.description))).sort((a,b)=>a.amount-b.amount)[0];
}
export const estimateLabel=(amount:number)=>"$"+amount.toFixed(2)+" starting";
export const affordabilityPoints=(price:number|undefined,lowest:number,priority=false)=>price&&Number.isFinite(lowest)?Math.round(20*lowest/price)*(priority?2:1):0;
