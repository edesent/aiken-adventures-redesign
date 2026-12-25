import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Archive } from "@/components/archive";
import { FloridaMap } from "@/components/florida-map";
import { places } from "@/lib/places";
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

  return (
    <Archive
      eyebrow="Category"
      title={category.title}
      description={category.description}
      trail={[{ label: "Article categories", href: "/blog" }, { label: category.title }]}
      posts={getPostsByCategory(category.slug)}
      categorySlug={category.slug}
    >
      {category.slug === "floridaguides" ? (
        <section className="map-section map-section-inline">
          <div className="section-wrap">
            <FloridaMap places={places} />
          </div>
        </section>
      ) : null}
    </Archive>
  );
}
