import { DisneyParkMatcher } from "@/components/disney-park-matcher";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Archive } from "@/components/archive";
import { TopicFooter } from "@/components/blog-article-list";
import { getPostsByTag, getTag, site, tags } from "@/lib/content";

type TagPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return tags.map((tag) => ({ slug: tag.slug }));
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const tag = getTag((await params).slug);

  if (!tag) {
    return {};
  }

  const description = tag.description || `${site.name} guides tagged ${tag.title}.`;

  return {
    title: tag.title,
    description,
    alternates: { canonical: `/tag/${tag.slug}` },
  };
}

export default async function TagPage({ params }: TagPageProps) {
  const tag = getTag((await params).slug);

  if (!tag) {
    notFound();
  }

  return (
    <>
    <Archive
      eyebrow="Tag"
      title={tag.title}
      description={tag.description}
      trail={[{ label: "Travel blog", href: "/blog" }, { label: tag.title }]}
      posts={getPostsByTag(tag.slug)}
      layout="list"
    >
      {/^playlist-(?:walt-disney-world|disney-world|our-best-disney-world|100-per-day-disney)/.test(tag.slug)?<div className="section-wrap"><DisneyParkMatcher/></div>:null}
    </Archive>
    <TopicFooter currentSlug="" />
    </>
  );
}
