import Link from "next/link";
import { getPost, getPostsByCategory, getPostsByTag, posts, type Post } from "@/lib/content";
import { newestFirst } from "@/components/blog-article-list";

type ReadingBundle={title:string;href:string;articles:Post[];extra?:{title:string;href:string}};
const beyondSlugs=["best-things-to-do-in-savannah-georgia","best-things-to-do-in-foley-alabama","cruise-reviews-dining-on-carnivals-mardi-gras"];
const parkPatterns:Record<string,RegExp>={
  "disney-world":/disney|magic-kingdom|epcot|animal-kingdom|hollywood-studios|typhoon-lagoon|blizzard-beach/,
  "universal-orlando":/universal|islands-of-adventure|epic-universe|volcano-bay/,
  "legoland-peppa-pig":/legoland|peppa-pig|cypress-gardens/,
  "seaworld-busch-gardens":/seaworld|aquatica|discovery-cove|busch-gardens|adventure-island/,
};
const themeBase="/category/themeparkguides";
export function RelatedArticleStack({topic,parkGroup,carouselTitle}:{topic:string;parkGroup?:string;carouselTitle?:string}) {
  const from=(slug:string)=>newestFirst(getPostsByCategory(slug));
  const category=(slug:string,title:string):ReadingBundle=>({title,href:`/category/${slug}`,articles:from(slug)});
  let bundle:ReadingBundle;
  if(parkGroup) {
    const all=from("themeparkguides");
    const relevant=parkGroup==="other-than-theme-parks"?all.filter(post=>!Object.values(parkPatterns).some(rule=>rule.test(post.slug))):all.filter(post=>parkPatterns[parkGroup]?.test(post.slug));
    const supplemental=parkGroup==="universal-orlando"?["best-things-to-do-on-international-drive-in-orlando","what-can-you-do-in-orlando-besides-theme-parks"].map(getPost).filter((p):p is Post=>Boolean(p)):[];
    bundle={title:parkGroup==="universal-orlando"?"Universal & nearby Orlando guides":"Read our related park guides",href:`${themeBase}#park-guides-${parkGroup}`,articles:[...relevant,...supplemental],...(supplemental.length?{extra:{title:"More Orlando planning guides",href:`${themeBase}#park-guides-other-than-theme-parks`}}:{})};
  } else if(topic==="florida-city-tours") bundle={title:"Explore Florida travel guides",href:"/florida",articles:from("floridaguides")};
  else if(topic==="theme-parks") bundle=category("themeparkguides","Theme park guides");
  else if(topic==="cruises") bundle={title:"Cruise & packing articles",href:"/category/cruises",articles:[...from("cruises"),...from("packing-lists")],extra:{title:"Browse packing guides",href:"/category/packing-lists"}};
  else if(topic==="toddler-travel-tips") bundle=category("toddlertravel","Baby & toddler travel tips");
  else if(topic==="pack-and-prep") bundle=category("packing-lists","Packing lists and essentials");
  else if(topic==="perfect-family-days") bundle={title:"Family adventures & travel tips",href:"/category/family-adventures",articles:[...from("family-adventures"),...from("toddlertravel")],extra:{title:"Browse family travel tips",href:"/category/toddlertravel"}};
  else if(topic==="beyond-florida") bundle={title:"Beyond Florida travel guides",href:"/beyond-florida",articles:beyondSlugs.map(getPost).filter((p):p is Post=>Boolean(p))};
  else bundle={title:"Explore the travel blog",href:"/blog",articles:newestFirst(posts)};
  const images=[...new Map(bundle.articles.filter(p=>p.image).map(p=>[p.image,p])).values()].slice(0,3);
  if(!images.length)return null;
  if(carouselTitle)return <Link href={bundle.href} className="show-card">
    <span className="show-stack" aria-hidden="true">{images.map(post=><img key={post.slug} src={post.image} alt="" loading="lazy" decoding="async"/>)}</span>
    <small className="blog-show-kind">Read articles</small>
    <h3>{carouselTitle}</h3>
  </Link>;
  return <div className="video-article-bundle video-article-bundle-compact">
    <Link href={bundle.href} className="show-card">
      <span className="show-stack" aria-hidden="true">{images.map(post=><img key={post.slug} src={post.image} alt="" loading="lazy" decoding="async"/>)}</span>
      <span className="video-article-copy"><small className="blog-show-kind">Read articles</small>
      <h3>{bundle.title}</h3>
      <p>Family-tested tips and travel guides.</p></span>
    </Link>
    {bundle.extra&&!parkGroup?<Link className="text-link compact-reading-secondary" href={bundle.extra.href}>{bundle.extra.title}</Link>:null}
  </div>;
}

/** Compact article carousel card backed by the real playlist-derived blog tags. */
export function PlaylistReadingCard({title,tagSlugs,href,categorySlug}:{title:string;tagSlugs?:string[];href:string;categorySlug?:string}) {
  const tagged=(tagSlugs||[]).flatMap(getPostsByTag);
  const candidates=categorySlug?getPostsByCategory(categorySlug):tagged;
  const articles=newestFirst([...new Map(candidates.map(post=>[post.slug,post])).values()]);
  const images=[...new Map(articles.filter(post=>post.image).map(post=>[post.image,post])).values()].slice(0,3);
  if(!images.length)return null;
  return <Link href={href} className="show-card">
    <span className="show-stack" aria-hidden="true">{images.map(post=><img key={post.slug} src={post.image} alt="" loading="lazy" decoding="async"/>)}</span>
    <small className="blog-show-kind">Read articles</small><h3>{title}</h3>
  </Link>;
}
