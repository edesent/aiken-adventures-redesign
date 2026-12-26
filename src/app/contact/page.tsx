import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactForm } from "@/components/contact-form";
import { SocialIcons } from "@/components/social-icons";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the Aikens about family adventures, travel questions, and partnerships.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <>
    <header className="archive-header"><div className="section-wrap archive-header-inner">
      <Breadcrumbs trail={[{label:"About",href:"/about-us"},{label:"Contact Us"}]}/>
      <p className="eyebrow">Let's connect</p>
      <h1 className="sticker sticker-md">Contact the Aikens</h1>
      <p className="archive-description">Have a travel question, a suggestion for our next adventure, or something to share? We'd love to hear from you.</p>
    </div></header>
    <section className="section-wrap brand-split">
      <ContactForm />
      <div>
        <h2>Connect with us</h2>
        <p>Email us directly at <a href="mailto:anthony@aikenadventures.com">anthony@aikenadventures.com</a>.</p>
        <SocialIcons />
        <p style={{marginTop:24}}>Interested in a brand collaboration? Explore our past partnerships and media kit.</p>
        <Link className="button" href="/work-with-us">Work with us</Link>
        <p style={{marginTop:24}}><Link className="text-link" href="/about-us">Meet the Aikens</Link></p>
        <p><Link className="text-link" href="/discover-jesus">Discover Jesus</Link></p>
      </div>
    </section>
  </>;
}
