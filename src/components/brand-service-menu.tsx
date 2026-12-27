import Link from "next/link";
import {brandServices,serviceHref} from "@/lib/brand-services";

/** One consistent navigation card on the brand hub and every creative service. */
export function BrandServiceMenu({current}:{current?:string}={}){
 return <nav className="service-list" aria-label="Creative services">
   <h3>What we can make for you</h3>
   <ul>{brandServices.map(service=><li key={service.slug}><Link href={serviceHref(service.slug)} aria-current={current===service.slug?"page":undefined} style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,textDecoration:"none"}}><span>{service.title}</span><span aria-hidden="true">{current===service.slug?"✓":"→"}</span></Link></li>)}</ul>
 </nav>;
}
