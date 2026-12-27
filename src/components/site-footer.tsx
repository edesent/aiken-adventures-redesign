import Image from "next/image";
import Link from "next/link";
import { SocialIcons } from "@/components/social-icons";
import { site } from "@/lib/content";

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
          <Link className="text-link" href="/plan-your-adventure">Plan your next adventure →</Link>
        </div>

        <nav className="footer-menu" aria-label="Footer navigation">
          {site.navigation.map(group => group.children?.length ? (
            <details key={group.label} name="footer-navigation" className="footer-menu-group">
              <summary>{group.label}<span aria-hidden="true">+</span></summary>
              <div className="footer-menu-links">
                {group.label !== "About" ? <Link href={group.href} className="footer-menu-overview">{group.label === "Work With Us" ? "Partnership overview" : group.label === "Pricing Guides" ? "All pricing guides" : `All ${group.label.toLowerCase()}`}</Link> : null}
                {group.children.map(child => <Link key={child.label} href={child.href}>{child.label}</Link>)}
              </div>
            </details>
          ) : <Link key={group.label} className="footer-menu-direct" href={group.href}>{group.label}<span aria-hidden="true">→</span></Link>)}
        </nav>
      </div>

      <div className="footer-legal">
        <p>{site.affiliateDisclosure} As an Amazon Associate I earn from qualifying purchases.</p>
        <p>
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <Link href="/privacy-policy">Privacy Policy</Link>
        </p>
      </div>
    </footer>
  );
}
