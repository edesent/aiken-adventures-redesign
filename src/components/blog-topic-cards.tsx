import Link from "next/link";
import { getCategory, getPost, getPostsByCategory, site, type Post } from "@/lib/content";
import { blogTopicSlugs, newestFirst, topicSectionId } from "@/components/blog-article-list";

/** Real article hero images, fanned like the video playlist posters. */
export function BlogTopicCards({anchorIds=false,carousel=false,excludeHref,railId}:{anchorIds?:boolean;carousel?:boolean;excludeHref?:string;railId?:string}) {
  const seen = new Set<string>();
  const pick = (posts: Post[], count=3) => {
    const distinct = [...new Map(posts.filter(post=>post.image).map(post=>[post.image,post])).values()];
    const ordered = [...distinct.filter(post=>!seen.has(post.image)),...distinct.filter(post=>seen.has(post.image))];
    const selected = ordered.slice(0,count);
    selected.forEach(post=>seen.add(post.image));
    return selected;
  };
  const mapPosts = newestFirst(getPostsByCategory("floridaguides")).filter(post=>post.placeNames?.length || /best-things-to-do-in-/.test(post.slug));
  // The lead photo should instantly communicate Florida destinations, not an incidental dining or park article.
  const floridaLead = getPost("best-things-to-do-in-mount-dora-florida");
  const floridaImages=pick(floridaLead ? [floridaLead,...mapPosts.filter(post=>post.slug!==floridaLead.slug)] : mapPosts);
  const cards = blogTopicSlugs.filter(slug=>slug!=="floridaguides").flatMap(slug=>{
    const category=getCategory(slug);
    if(!category) return [];
    const newest=newestFirst(getPostsByCategory(slug));
    const primary=newest.filter(post=>post.category===slug);
    const remaining=newest.filter(post=>post.category!==slug);
    const images=pick([...primary,...remaining]);
    return images.length?[{title:category.title,href:`/category/${slug}`,anchor:topicSectionId(slug),images,label:`${category.count} ${category.count===1?"article":"articles"}`,blurb:category.description}]:[];
  });
  const beyond = ["best-things-to-do-in-savannah-georgia","best-things-to-do-in-foley-alabama","cruise-reviews-dining-on-carnivals-mardi-gras"].map(getPost).filter((post):post is Post=>Boolean(post));
  if(beyond.length) cards.unshift({title:"Beyond Florida",href:"/beyond-florida",anchor:"beyond-florida-heading",images:pick(beyond),label:"Explore articles",blurb:"Southern cities, Caribbean adventures and family road trips beyond Florida."});
  if(floridaImages.length) cards.unshift({title:"Florida Destination Guides",href:"/florida",anchor:"topic-floridaguides",images:floridaImages,label:"Plan your Florida adventure",blurb:"Find hidden gems, beach towns, theme parks and family day trips. Explore our interactive map and planning guides."});
  const menu=site.navigation.find(group=>group.label==="Articles")?.children??[];
  const ordered=menu.flatMap(item=>cards.filter(card=>card.href===item.href).map(card=>({...card,title:item.label})));
  return <div id={railId} className={`show-grid blog-show-grid${carousel?" show-swipe-grid":""}`} aria-label={carousel?"Swipe horizontally to explore article topics":undefined} tabIndex={carousel?0:undefined}>
    {ordered.filter(card=>card.href!==excludeHref).map(card=><Link key={card.href} href={card.href} id={anchorIds?card.anchor:undefined} className="show-card">
      <span className="show-stack" aria-hidden="true">
        {card.images.map(post=><img key={post.slug} src={post.image} alt="" loading="lazy" decoding="async" />)}
      </span>
      <small className="blog-show-kind">{card.label}</small>
      <h3>{card.title}</h3>
      {!carousel?<p>{card.blurb}</p>:null}
    </Link>)}
  </div>;
}
