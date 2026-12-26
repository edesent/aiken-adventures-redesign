import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PostCard } from "@/components/post-card";
import { ParkVideoStack } from "@/components/hub-video-collections";
import { ArticleList, TopicFooter, newestFirst } from "@/components/blog-article-list";
import type { Category, Post } from "@/lib/content";

const parkGroups = [
  {slug:"disney-world",name:"Walt Disney World Resort",matches:(slug:string)=>/disney/.test(slug)&&!/typhoon-lagoon|blizzard-beach|magic-kingdom|epcot|animal-kingdom|hollywood-studios/.test(slug)},
  {slug:"magic-kingdom",name:"Magic Kingdom",matches:(slug:string)=>/magic-kingdom/.test(slug)},
  {slug:"epcot",name:"EPCOT",matches:(slug:string)=>/epcot/.test(slug)},
  {slug:"hollywood-studios",name:"Disney’s Hollywood Studios",matches:(slug:string)=>/hollywood-studios/.test(slug)},
  {slug:"animal-kingdom",name:"Disney’s Animal Kingdom",matches:(slug:string)=>/animal-kingdom/.test(slug)},
  {slug:"typhoon-lagoon",name:"Disney’s Typhoon Lagoon",matches:(slug:string)=>/typhoon-lagoon/.test(slug)},
  {slug:"blizzard-beach",name:"Disney’s Blizzard Beach",matches:(slug:string)=>/blizzard-beach/.test(slug)},
  {slug:"universal-orlando",name:"Universal Orlando Resort",matches:(slug:string)=>/universal/.test(slug)&&!/universal-studios|islands-of-adventure|epic-universe|volcano-bay/.test(slug)},
  {slug:"universal-studios-florida",name:"Universal Studios Florida",matches:(slug:string)=>/universal-studios/.test(slug)},
  {slug:"islands-of-adventure",name:"Islands of Adventure",matches:(slug:string)=>/islands-of-adventure/.test(slug)},
  {slug:"epic-universe",name:"Epic Universe",matches:(slug:string)=>/epic-universe/.test(slug)},
  {slug:"volcano-bay",name:"Universal Volcano Bay",matches:(slug:string)=>/volcano-bay/.test(slug)},
  {slug:"seaworld",name:"SeaWorld Orlando",matches:(slug:string)=>/seaworld/.test(slug)},
  {slug:"aquatica",name:"Aquatica Orlando",matches:(slug:string)=>/aquatica/.test(slug)},
  {slug:"discovery-cove",name:"Discovery Cove",matches:(slug:string)=>/discovery-cove|ultimate-guide-to-seaworld-pricing-aquatica/.test(slug)},
  {slug:"busch-gardens",name:"Busch Gardens Tampa Bay",matches:(slug:string)=>/busch-gardens/.test(slug)},
  {slug:"adventure-island",name:"Adventure Island",matches:(slug:string)=>/adventure-island/.test(slug)},
  {slug:"legoland",name:"LEGOLAND Florida",matches:(slug:string)=>/legoland/.test(slug)&&!/water-park/.test(slug)},
  {slug:"legoland-water-park",name:"LEGOLAND Water Park",matches:(slug:string)=>/legoland.*water-park/.test(slug)},
  {slug:"peppa-pig",name:"Peppa Pig Theme Park",matches:(slug:string)=>/peppa-pig/.test(slug)},
  {slug:"icon-park",name:"ICON Park",matches:(slug:string)=>/icon-park/.test(slug)},
  {slug:"fun-spot",name:"Fun Spot America",matches:(slug:string)=>/fun-spot/.test(slug)},
  {slug:"gatorland",name:"Gatorland",matches:(slug:string)=>/gatorland/.test(slug)},
  {slug:"wild-florida",name:"Wild Florida",matches:(slug:string)=>/wild-florida/.test(slug)},
  {slug:"kennedy-space-center",name:"Kennedy Space Center",matches:(slug:string)=>/kennedy-space-center/.test(slug)},
  {slug:"florida-aquarium",name:"The Florida Aquarium",matches:(slug:string)=>/florida-aquarium/.test(slug)},
  {slug:"cypress-gardens",name:"Cypress Gardens history",matches:(slug:string)=>/cypress-gardens/.test(slug)},
];

export function ThemeParkArticleHub({category,posts}:{category:Category;posts:Post[]}) {
  const used=new Set<string>();
  const groups=parkGroups.flatMap(group=>{
    const articles=newestFirst(posts.filter(post=>group.matches(post.slug)));
    articles.forEach(post=>used.add(post.slug));
    return articles.length?[{slug:group.slug,name:group.name,articles}]:[];
  });
  const other=newestFirst(posts.filter(post=>!used.has(post.slug)));
  if(other.length)groups.push({slug:"planning",name:"Planning your park adventure",articles:other});
  return <>
    <header className="archive-header">
      <div className="section-wrap archive-header-inner">
        <Breadcrumbs trail={[{label:"Travel blog",href:"/blog"},{label:category.title}]} />
        <p className="eyebrow">Family-tested theme park advice</p>
        <h1 className="sticker sticker-md">{category.title}</h1>
        <p className="archive-description">Choose a park to discover our family’s favorite rides, practical tips, accessibility guides and firsthand experiences.</p>
        <p className="archive-count">{posts.length} articles</p>
        <nav className="show-jump" aria-label="Jump to a theme park">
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
            <div><PostCard post={hero}/><ParkVideoStack groupSlug={group.slug} articles={group.articles}/></div>
            {rest.length?<div><p className="eyebrow topic-feature-label">More guides for this park</p><ArticleList posts={rest} compact/></div>:null}
          </div>
        </section>;
      })}
      <div className="center-row"><Link className="button" href="/best-deals-attraction-tickets">Explore park pricing guides →</Link></div>
    </section>
    <TopicFooter currentSlug={category.slug}/>
  </>;
}
