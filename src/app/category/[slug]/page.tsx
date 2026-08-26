import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  categories,
  formatDate,
  getCategory,
  getCategoryTitle,
  getPostsByCategory,
  site,
} from "@/lib/content";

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

  return {
    title: category.title,
    description: category.description,
    openGraph: {
      title: `${category.title} | ${site.name}`,
      description: category.description,
      images: [{ url: category.image, width: 768, height: 512 }],
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const category = getCategory((await params).slug);

  if (!category) {
    notFound();
  }

  const categoryPosts = getPostsByCategory(category.slug);

  return (
    <main>
      <header className="archive-header">
        <Link href="/" className="archive-logo">
          <Image src={site.logo} alt={site.name} width={300} height={150} priority />
        </Link>
        <div>
          <p>Category</p>
          <h1>{category.title}</h1>
          <span>{category.description}</span>
        </div>
      </header>

      <section className="archive-grid section-wrap">
        {categoryPosts.length ? (
          categoryPosts.map((post) => (
            <article key={post.slug} className="archive-card">
              <Link href={`/posts/${post.slug}`} className="archive-image">
                <Image src={post.image} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" />
              </Link>
              <div>
                <p className="post-meta-line">
                  {formatDate(post.date)} / {getCategoryTitle(post.category)}
                </p>
                <h2>
                  <Link href={`/posts/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>{post.excerpt}</p>
              </div>
            </article>
          ))
        ) : (
          <article className="empty-state">
            <h2>More guides are coming.</h2>
            <p>This category is ready for new posts in content/posts.json.</p>
          </article>
        )}
      </section>
    </main>
  );
}
