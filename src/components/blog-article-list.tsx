import Image from "next/image";
import Link from "next/link";
import { categories, type Post } from "@/lib/content";

/** Primary article topics shared by home, the blog landing, and every topic page. */
export const blogTopicSlugs = ["floridaguides","themeparkguides","toddlertravel","cruises","family-adventures","content-creation"] as const;
export const topicSectionId = (slug:string) => "topic-"+slug;

export function newestFirst(posts:Post[]) {
  return [...posts].sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id);
}

export function BlogTopicLinks({ mode="sections", exclude, includeFocused=false }:{mode?:"sections"|"categories";exclude?:string;includeFocused?:boolean}) {
  const primary = blogTopicSlugs.map(slug=>categories.find(category=>category.slug===slug)).filter(Boolean);
  const extras=includeFocused?categories.filter(category=>!(blogTopicSlugs as readonly string[]).includes(category.slug)):[];
  return <nav className="show-jump blog-topic-links" aria-label={mode==="sections"?"Browse types of articles":"Explore other blog topics"}>
    {[...primary,...extras].map(category=>category && category.slug!==exclude?<Link key={category.slug} href={mode==="sections"?`/blog#${topicSectionId(category.slug)}`:`/category/${category.slug}`}>{category.title}</Link>:null)}
    {mode==="sections"?<><Link href="/blog#beyond-florida-heading">Beyond Florida</Link><Link id="map" href="/blog#map">Florida map</Link></>:null}
  </nav>;
}

/** Consistent photo-left, title-right listing for short previews and full topic archives. */
export function ArticleList({ posts, compact=false }:{posts:Post[];compact?:boolean}) {
  return <ul className={`editorial-article-list${compact?" editorial-article-list-compact":""}`}>
    {posts.map(post=><li key={post.slug}>
      <Link href={`/${post.slug}`} className="editorial-article-row" aria-label={`Read article: ${post.title}`}>
        <span className="editorial-list-thumb"><Image src={post.image} alt="" fill sizes={compact?"110px":"(max-width: 700px) 116px, 230px"} /></span>
        <span className="editorial-list-copy">
          <strong>{post.title}</strong>
          {!compact ? <span className="editorial-list-excerpt">{post.excerpt}</span> : null}
        </span>
        <span className="editorial-list-arrow" aria-hidden="true">→</span>
      </Link>
    </li>)}
  </ul>;
}

export function TopicFooter({ currentSlug }:{currentSlug:string}) {
  return <section className="section-wrap" aria-labelledby="more-blog-topics-heading">
    <div className="topic-footer">
      <p className="eyebrow">Keep exploring</p>
      <h2 id="more-blog-topics-heading">Read more from AikenAdventures</h2>
      <p>Discover a different type of guide or return to the blog for the newest articles.</p>
      <Link className="button large" href="/blog">Return to the travel blog <span aria-hidden="true">→</span></Link>
      <BlogTopicLinks mode="categories" exclude={currentSlug} includeFocused />
    </div>
  </section>;
}
