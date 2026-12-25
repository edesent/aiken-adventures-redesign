import Image from "next/image";
import { site, type Post } from "@/lib/content";

/** Covers that were migrated as unbranded photographs rather than designed artwork. */
const unbranded = new Set([
  "best-online-courses-for-travel-content-creation",
  "surviving-the-beach-family-essentials-kit",
  "essential-apps-for-cell-phone-vlogging",
  "vlogging-with-a-iphone-essential-start-up-kit",
  "best-things-to-do-on-international-drive-in-orlando",
  "most-family-friendly-resorts-in-fort-lauderdale-florida",
  "how-to-actually-afford-your-next-florida-vacation",
  "best-things-to-do-in-sebring-florida",
  "six-florida-christmas-events-which-are-totally-worth-driving-to",
  "visiting-legoland-or-peppa-pig-theme-park-with-disabilities",
  "visiting-busch-gardens-with-a-disability",
  "a-quick-guide-for-visiting-seaworld-with-a-disability",
  "visiting-disney-world-with-a-disability",
  "visiting-universal-studios-with-disabilities",
  "a-beginners-guide-to-planning-a-florida-family-vacation",
  "deciding-on-a-disney-world-resort",
  "which-is-the-best-disney-world-park",
  "are-the-florida-keys-worth-visiting",
  "eight-things-to-look-for-when-booking-a-hotel",
  "best-things-to-do-in-delray-florida",
  "best-things-to-do-in-jupiter-florida",
  "best-things-to-do-in-melbourne-florida",
  "best-things-to-do-in-port-saint-lucie",
  "best-things-to-do-in-titusville-florida",
  "best-things-to-do-in-fort-pierce-florida",
  "best-things-to-do-in-jensen-beach-florida",
  "best-things-to-do-in-vero-beach-florida",
  "best-things-to-do-in-kissimmee-florida",
  "what-was-cypress-gardens-like",
  "best-places-to-eat-on-international-drive",
  "best-american-style-restaurants-on-international-drive",
  "read-this-before-going-to-seaworld",
  "icon-park",
  "wild-florida",
  "seaworld-orlando-florida-first-reaction",
  "kennedy-space-center",
  "florida-aquarium",
  "gatorland-orlando-florida",
  "best-things-to-do-in-cocoa-beach-florida",
  "best-places-to-eat-on-the-treasure-coast",
  "best-things-to-do-in-fort-myers-florida",
  "best-things-to-do-in-gainesville-florida",
  "how-to-afford-disney-world",
  "how-we-afford-to-travel-as-content-creators",
  "best-things-to-do-in-coconut-creek",
  "best-things-to-do-in-fort-walton-beach-florida",
  "best-things-to-do-in-destin-florida",
  "best-things-to-do-in-pensacola-florida",
  "best-things-to-do-in-sarasota-florida"
,
  "cheapest-places-to-travel-in-florida",
  "best-family-friendly-resorts-in-daytona-beach-florida",
  "no-cost-things-to-do-in-flagler-beach-florida",
  "which-florida-beaches-allow-dogs",
  "best-things-to-do-in-marathon-and-islamorada",
  "best-things-to-do-in-key-largo",
  "best-things-to-do-in-key-west"
]);
const alreadyLogo = new Set(["best-things-to-do-in-marathon-and-islamorada","best-things-to-do-in-key-largo"]);
const artworkTitles: Record<string,string> = {
  "kennedy-space-center":"KENNEDY SPACE CENTER WITH A TODDLER",
  "visiting-legoland-or-peppa-pig-theme-park-with-disabilities":"LEGOLAND &amp; PEPPA PIG WITH DISABILITIES",
  "visiting-busch-gardens-with-a-disability":"BUSCH GARDENS WITH A DISABILITY",
  "a-quick-guide-for-visiting-seaworld-with-a-disability":"SEAWORLD WITH A DISABILITY",
  "visiting-disney-world-with-a-disability":"DISNEY WORLD WITH A DISABILITY",
  "visiting-universal-studios-with-disabilities":"UNIVERSAL WITH DISABILITIES",
  "six-florida-christmas-events-which-are-totally-worth-driving-to":"6 FLORIDA CHRISTMAS EVENTS",
  "a-beginners-guide-to-planning-a-florida-family-vacation":"PLAN YOUR FLORIDA FAMILY VACATION",
  "how-to-actually-afford-your-next-florida-vacation":"AFFORD YOUR FLORIDA VACATION",
  "best-online-courses-for-travel-content-creation":"BEST TRAVEL CONTENT CREATION COURSES",
  "most-family-friendly-resorts-in-fort-lauderdale-florida":"FAMILY-FRIENDLY FORT LAUDERDALE RESORTS"
};

export function ArticleCover({post,sizes,priority=false}: {post:Post;sizes:string;priority?:boolean}) {
  const needsBrand=unbranded.has(post.slug);
  return <>
    <Image src={post.image} alt="" fill sizes={sizes} priority={priority} />
    {needsBrand ? <span className="editorial-cover-brand" aria-hidden="true">
      <span className="editorial-cover-logo">{alreadyLogo.has(post.slug) ? null : <Image src={site.logo} alt="" width={360} height={180} />}</span>
      <span className="editorial-cover-title">{(artworkTitles[post.slug] ?? post.title).replaceAll("&amp;","&")}</span>
    </span> : null}
  </>;
}
