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

        {site.navigation.filter(group=>group.children?.length).map(group => (
          <nav key={group.label} className="footer-column" aria-label={group.label}>
            <h2><Link href={group.href}>{group.label}</Link></h2>
            {group.children?.map(child => (
              <Link key={child.label} href={child.href}>{child.label}</Link>
            ))}
          </nav>
        ))}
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
