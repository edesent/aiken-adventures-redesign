import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/article-body";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PostCard } from "@/components/post-card";
import { readingMinutes } from "@/lib/article";
import {
  formatDate,
  getCategoryTitle,
  getPage,
  getPost,
  getRelatedPosts,
  getTagTitle,
  pages,
  posts,
  site,
  type Page,
  type Post,
} from "@/lib/content";

type EntryPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [...posts, ...pages].map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: EntryPageProps): Promise<Metadata> {
  const slug = (await params).slug;
  const entry = getPost(slug) ?? getPage(slug);

  if (!entry) {
    return {};
  }

  const description = entry.excerpt || site.tagline;

  return {
    title: entry.title,
    description,
    alternates: { canonical: `/${slug}` },
    openGraph: {
      type: "article",
      title: `${entry.title} | ${site.name}`,
      description,
      images: [{ url: entry.image }],
    },
  };
}

export default async function EntryPage({ params }: EntryPageProps) {
  const slug = (await params).slug;
  const post = getPost(slug);

  if (post) {
    return <PostArticle post={post} />;
  }

  const page = getPage(slug);

  if (page) {
    return <ContentPage page={page} />;
  }

  notFound();
}

function PostArticle({ post }: { post: Post }) {
  const related = getRelatedPosts(post);
  const category = getCategoryTitle(post.category);

  return (
    <article className="post">
      <header className="post-header section-wrap">
        <Breadcrumbs trail={[{ label: category, href: `/category/${post.category}` }, { label: post.title }]} />
        <p className="eyebrow">{category}</p>
        <h1>{post.title}</h1>
        <p className="meta-line">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{readingMinutes(post.contentHtml)} min read</span>
        </p>
      </header>

      <div className="post-hero">
        <Image src={post.image} alt="" fill sizes="(max-width: 1000px) 100vw, 960px" priority />
      </div>

      {/* The imported excerpt is the article's own opening paragraph, so it is
          deliberately not repeated here as a lead. */}
      <div className="post-body">
        <ArticleBody html={post.contentHtml} />

        {post.tags.length ? (
          <div className="tag-row">
            <h2>Tagged</h2>
            <div>
              {post.tags.map((tag) => (
                <Link key={tag} href={`/tag/${tag}`}>
                  {getTagTitle(tag)}
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {related.length ? (
        <section className="section-wrap related">
          <div className="section-heading">
            <p className="eyebrow">Keep reading</p>
            <h2>More {category}</h2>
          </div>
          <div className="card-grid">
            {related.map((entry) => (
              <PostCard key={entry.slug} post={entry} />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}

function ContentPage({ page }: { page: Page }) {
  return (
    <article className="post">
      <header className="post-header section-wrap">
        <Breadcrumbs trail={[{ label: page.title }]} />
        <h1>{page.title}</h1>
      </header>
      <div className="post-body">
        <ArticleBody html={page.contentHtml} />
      </div>
    </article>
  );
}
