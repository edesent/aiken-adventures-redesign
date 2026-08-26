import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getCategoryTitle, getPost, posts, site } from "@/lib/content";

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const post = getPost((await params).slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | ${site.name}`,
      description: post.excerpt,
      images: [{ url: post.image, width: 768, height: 512 }],
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const post = getPost((await params).slug);

  if (!post) {
    notFound();
  }

  return (
    <main>
      <article className="post-page">
        <Link href="/" className="post-logo">
          <Image src={site.logo} alt={site.name} width={260} height={130} priority />
        </Link>
        <p className="post-meta-line">
          {formatDate(post.date)} / {getCategoryTitle(post.category)}
        </p>
        <h1>{post.title}</h1>
        <div className="post-hero-image">
          <Image src={post.image} alt="" fill sizes="(max-width: 900px) 100vw, 860px" priority />
        </div>
        <p className="lead">{post.excerpt}</p>
        {post.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <div className="post-actions">
          <Link className="button reverse" href={`/category/${post.category}`}>
            More {getCategoryTitle(post.category)}
          </Link>
          <a className="button" href={post.sourceUrl}>
            Original Guide
          </a>
        </div>
      </article>
    </main>
  );
}
