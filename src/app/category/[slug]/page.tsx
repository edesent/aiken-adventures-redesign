import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Archive } from "@/components/archive";
import { HubVideoCollections } from "@/components/hub-video-collections";
import { ThemeParkArticleHub } from "@/components/theme-park-article-hub";
import { TopicFooter } from "@/components/blog-article-list";
import { categories, getCategory, getPostsByCategory, site } from "@/lib/content";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = getCategory((await params).slug);

  if (!category) {
    return {};
  }

  const description = category.description || `${site.name} guides filed under ${category.title}.`;

  return {
    title: category.title,
    description,
    alternates: { canonical: `/category/${category.slug}` },
    openGraph: { title: `${category.title} | ${site.name}`, description, images: [{ url: category.image }] },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const category = getCategory((await params).slug);

  if (!category) {
    notFound();
  }

  if (category.slug === "themeparkguides") return <ThemeParkArticleHub category={category} posts={getPostsByCategory(category.slug)} />;

  return (
    <>
      <Archive
        eyebrow="Travel blog topic"
        title={category.title}
        description={category.description}
        trail={[{ label: "Travel blog", href: "/blog" }, { label: category.title }]}
        posts={getPostsByCategory(category.slug)}
        categorySlug={category.slug}
        layout="hub"
        videoCollection={<HubVideoCollections topic={category.slug} />}
      />
      <TopicFooter currentSlug={category.slug} />
    </>
  );
}
