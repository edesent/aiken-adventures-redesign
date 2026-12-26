import Image from "next/image";
import Link from "next/link";
import { BlogTopicCards } from "@/components/blog-topic-cards";
import { ShowCards } from "@/components/show-cards";
import { getLatestVideos, getShows } from "@/lib/youtube";

/** Both discovery carousels share the same category order as the site menu. */
export async function DiscoveryCarousels({first="articles",excludeArticleHref,context}:{first?:"articles"|"videos";excludeArticleHref?:string;context?:"post"}) {
  const onPost = context === "post";
  const [shows,latest]=await Promise.all([getShows(),getLatestVideos()]);
  const articles=<section className={`shows show-swipe-section ${first==="articles"?"video-show-swipe-section":"park-article-swipe-section"} article-topic-swipe-section`} aria-labelledby="more-article-topics-heading"><div className="section-wrap">
    <div className="section-heading"><p className="eyebrow">{onPost?"A new destination awaits":first==="articles"?"Keep exploring":"Prefer to read?"}</p><h2 id="more-article-topics-heading">{onPost?"Discover more travel guides":first==="articles"?"More article topics":"Explore our travel articles"}</h2><p>{onPost?"Pick a collection to explore family-tested tips and destinations. Swipe to see more.":"Swipe to discover a collection of family-tested guides and stories."}</p></div>
    <BlogTopicCards carousel excludeHref={excludeArticleHref}/>
    <div className="center-row"><Link className="button" href="/blog">{onPost?"Explore all articles":first==="articles"?"Return to the travel blog":"Explore the travel blog"} →</Link></div>
  </div></section>;
  const videos=<section className={`shows show-swipe-section ${first==="videos"?"video-show-swipe-section":"park-article-swipe-section"} article-video-swipe-section`} aria-labelledby="article-hub-video-heading"><div className="section-wrap">
    <div className="section-heading"><p className="eyebrow">{first==="videos"?"Keep exploring":"Prefer to watch?"}</p><h2 id="article-hub-video-heading">{onPost?"Come along on our adventures":"Explore our video series"}</h2><p>{onPost?"Choose a show, grab a seat and explore Florida and beyond with us. Swipe to see more.":"Swipe to find more adventures, tips and family memories on camera."}</p></div>
    <ShowCards shows={shows} shorts={latest.filter(video=>video.isShort)} homepage carousel/>
    <div className="center-row"><Link className="button" href="/videos">Explore the video library →</Link></div>
  </div></section>;
  return first==="articles"?<>{articles}{videos}</>:<>{videos}{articles}</>;
}

/** The article-first counterpart to the video hub's discovery sections. */
export function ArticleHubFooter({currentSlug}:{currentSlug:string}) {
  const currentHref=currentSlug==="florida"||currentSlug==="floridaguides"?"/florida":currentSlug==="beyond-florida"?"/beyond-florida":"/category/"+currentSlug;
  return <>
    <section className="section-wrap park-pricing-invite" aria-labelledby="article-hub-pricing-heading"><div className="topic-footer">
      <Link className="park-pricing-hero" href="/best-deals-attraction-tickets" aria-label="Compare Florida theme park ticket prices"><Image src="/images/hero-plate.webp" alt="The castle at Walt Disney World" fill sizes="(max-width: 800px) 90vw, 760px"/></Link>
      <p className="eyebrow">Ready to plan your park day?</p>
      <h2 id="article-hub-pricing-heading">Compare Florida theme park ticket prices</h2>
      <p>Explore pricing guides, ticket options and planning advice for choosing the right parks for your family.</p>
      <Link className="button park-pricing-button" href="/best-deals-attraction-tickets">Compare park tickets <span aria-hidden="true">→</span></Link>
    </div></section>
    <DiscoveryCarousels excludeArticleHref={currentHref}/>
  </>;
}
