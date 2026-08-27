import Link from "next/link";
import { categories } from "@/lib/content";

export default function NotFound() {
  return (
    <div className="section-wrap not-found">
      <p className="eyebrow">404</p>
      <h1>That trip took a wrong turn.</h1>
      <p>We could not find that page. Try one of our guide collections instead.</p>
      <div className="not-found-links">
        {categories.map((category) => (
          <Link key={category.slug} className="button reverse" href={`/category/${category.slug}`}>
            {category.title}
          </Link>
        ))}
      </div>
      <Link className="button" href="/">
        Back to the homepage
      </Link>
    </div>
  );
}
