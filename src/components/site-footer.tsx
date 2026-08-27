import Image from "next/image";
import Link from "next/link";
import { categories, site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link href="/" aria-label={`${site.name} home`}>
            <Image src={site.logo} alt={site.name} width={240} height={120} />
          </Link>
          <p>{site.tagline}</p>
          <div className="social-links">
            {site.socials.map((social) => (
              <a key={social.label} href={social.href} aria-label={social.label} rel="noopener noreferrer" target="_blank">
                <Image src={social.image} alt="" width={40} height={40} />
              </a>
            ))}
          </div>
        </div>

        <nav className="footer-column" aria-label="Guides">
          <h2>Guides</h2>
          {categories.map((category) => (
            <Link key={category.slug} href={`/category/${category.slug}`}>
              {category.title}
            </Link>
          ))}
        </nav>

        <nav className="footer-column" aria-label="More">
          <h2>More</h2>
          {site.footerLinks.map((link) => (
            <Link key={link.label} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="footer-legal">
        <p>{site.affiliateDisclosure}</p>
        <p>
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/blog">All Articles</Link>
        </p>
      </div>
    </footer>
  );
}
