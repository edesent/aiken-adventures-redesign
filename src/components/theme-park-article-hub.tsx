import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PostCard } from "@/components/post-card";
import { HubVideoCollections, ParkVideoStack } from "@/components/hub-video-collections";
import { ArticleList, TopicFooter, newestFirst } from "@/components/blog-article-list";
import type { Category, Post } from "@/lib/content";

const parkGroups = [
  {slug:"disney-world",name:"Walt Disney World Resort",matches:(slug:string)=>/disney|magic-kingdom|epcot|animal-kingdom|hollywood-studios|typhoon-lagoon|blizzard-beach/.test(slug)},
  {slug:"universal-orlando",name:"Universal Orlando Resort",matches:(slug:string)=>/universal|islands-of-adventure|epic-universe|volcano-bay/.test(slug)},
  {slug:"legoland-peppa-pig",name:"LEGOLAND / Peppa Pig",matches:(slug:string)=>/legoland|peppa-pig|cypress-gardens/.test(slug)},
  {slug:"seaworld-busch-gardens",name:"SeaWorld / Busch Gardens",matches:(slug:string)=>/seaworld|aquatica|discovery-cove|busch-gardens|adventure-island/.test(slug)},
];

export function ThemeParkArticleHub({category,posts}:{category:Category;posts:Post[]}) {
  const used=new Set<string>();
  const groups=parkGroups.flatMap(group=>{
    const articles=newestFirst(posts.filter(post=>group.matches(post.slug)));
    articles.forEach(post=>used.add(post.slug));
    return articles.length?[{slug:group.slug,name:group.name,articles}]:[];
  });
  const other=newestFirst(posts.filter(post=>!used.has(post.slug)));
  const otherHero=other.find(post=>post.slug==="what-can-you-do-in-orlando-besides-theme-parks");
  if(other.length)groups.push({slug:"other-than-theme-parks",name:"Other Than Theme Parks",articles:otherHero?[otherHero,...other.filter(post=>post.slug!==otherHero.slug)]:other});
  return <>
    <header className="archive-header">
      <div className="section-wrap archive-header-inner">
        <Breadcrumbs trail={[{label:"Travel blog",href:"/blog"},{label:category.title}]} />
        <p className="eyebrow">Family-tested theme park advice</p>
        <h1 className="sticker sticker-md">{category.title}</h1>
        <p className="archive-description">Choose a park to discover our family’s favorite rides, practical tips, accessibility guides and firsthand experiences.</p>
        <p className="archive-count">{posts.length} articles</p>
        <nav className="show-jump" aria-label="Jump to a resort or attraction collection">
          {groups.map(group=><a key={group.slug} href={`#park-guides-${group.slug}`}>{group.name}</a>)}
        </nav>
      </div>
    </header>
    <section className="section-wrap theme-park-article-hub">
      {groups.map(group=>{
        const [hero,...rest]=group.articles;
        return <section key={group.slug} className="theme-park-article-group topic-footer" id={`park-guides-${group.slug}`} aria-labelledby={`park-heading-${group.slug}`}>
          <div className="section-heading">
            <p className="eyebrow">{group.articles.length} {group.articles.length===1?"article":"articles"}</p>
            <h2 id={`park-heading-${group.slug}`}>{group.name}</h2>
          </div>
          <div className="blog-topic-grid">
            <div><PostCard post={hero}/>
              <div className="park-video-collections">
                {group.slug==="legoland-peppa-pig"?<>
                  <ParkVideoStack groupSlug="legoland" articles={group.articles}/>
                  <ParkVideoStack groupSlug="peppa-pig" articles={group.articles}/>
                </>:group.slug==="seaworld-busch-gardens"?<>
                  <ParkVideoStack groupSlug="seaworld" articles={group.articles}/>
                  <ParkVideoStack groupSlug="busch-gardens" articles={group.articles}/>
                </>:group.slug==="other-than-theme-parks"?<HubVideoCollections topic="floridaguides"/>:<ParkVideoStack groupSlug={group.slug} articles={group.articles}/>}
              </div>
            </div>
            {rest.length?<div><p className="eyebrow topic-feature-label">{group.slug==="other-than-theme-parks"?"More attraction and planning guides":"More guides for this resort"}</p><ArticleList posts={rest} compact/></div>:null}
          </div>
        </section>;
      })}
      <div className="center-row"><Link className="button" href="/best-deals-attraction-tickets">Explore park pricing guides →</Link></div>
    </section>
    <TopicFooter currentSlug={category.slug}/>
  </>;
}
