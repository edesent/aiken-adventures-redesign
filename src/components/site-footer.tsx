import Image from "next/image";
import Link from "next/link";
import { SocialIcons } from "@/components/social-icons";
import { categories, site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-cta">
        <div className="section-wrap footer-cta-inner">
          <p className="sticker sticker-sm">New video every week</p>
          <p>
            {site.channel.subscribers} subscribers already ride along. Join them and the next one lands in your feed.
          </p>
          <a className="button large" href={site.channel.subscribeUrl} rel="noopener noreferrer" target="_blank">
            Subscribe on YouTube
          </a>
        </div>
      </div>

      <div className="footer-grid">
        <div className="footer-brand">
          <Link href="/" aria-label={`${site.name} home`}>
            <Image src={site.logo} alt={site.name} width={240} height={120} />
          </Link>
          <p>{site.tagline}</p>
          <SocialIcons />
        </div>

        <nav className="footer-column" aria-label="Guides">
          <h2>Guides</h2>
          {categories.map((category) => (
            <Link key={category.slug} href={`/category/${category.slug}`}>
              {category.title}
            </Link>
          ))}
          <Link href="/florida-attractions-pricing-guides">Pricing Guides</Link>
        </nav>

        <nav className="footer-column" aria-label="Watch">
          <h2>Watch</h2>
          <Link href="/videos">Latest videos</Link>
          {site.channel.shows.slice(0, 5).map((show) => (
            <Link key={show.slug} href={`/videos/${show.slug}`}>
              {show.title}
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
