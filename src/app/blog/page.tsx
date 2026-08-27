import type { Metadata } from "next";
import { Archive } from "@/components/archive";
import { posts, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "All Articles",
  description: `Every ${site.name} travel guide, newest first.`,
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <Archive
      eyebrow="Archive"
      title="All Articles"
      description={`Every guide we have published, newest first. ${site.tagline}`}
      trail={[{ label: "All Articles" }]}
      posts={posts}
    />
  );
}
