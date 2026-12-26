import type { Metadata } from "next";
import { Archive } from "@/components/archive";
import { HubVideoCollections } from "@/components/hub-video-collections";
import { TopicFooter } from "@/components/blog-article-list";
import { getPost, posts, type Post } from "@/lib/content";

export const metadata: Metadata = {
  title:"Beyond Florida Travel Guides",
  description:"Family adventures beyond Florida, from Southern road trips to Caribbean cruises.",
  alternates:{canonical:"/beyond-florida"},
};
export default function BeyondFloridaPage() {
  const selected=["best-things-to-do-in-savannah-georgia","best-things-to-do-in-foley-alabama","cruise-reviews-dining-on-carnivals-mardi-gras"]
    .map(getPost).filter((post):post is Post=>Boolean(post));
  const guides=[...new Map([...selected,...posts.filter(post=>post.tags.includes("beyond-florida")||post.categories.includes("beyond-florida"))].map(post=>[post.slug,post])).values()];
  return <>
    <Archive eyebrow="Adventure doesn't stop at the state line" title="Beyond Florida" description="Southern cities, Caribbean adventures, family road trips and cruising with kids." trail={[{label:"Travel blog",href:"/blog"},{label:"Beyond Florida"}]} posts={guides} layout="hub" videoCollection={<HubVideoCollections topic="beyond-florida"/>}/>
    <TopicFooter currentSlug="beyond-florida"/>
  </>;
}
