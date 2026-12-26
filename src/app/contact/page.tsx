import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactForm } from "@/components/contact-form";
import { SocialIcons } from "@/components/social-icons";
import "./contact.css";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the Aikens about family adventures, travel questions, and partnerships.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <div className="contact-page">
    <header className="section-wrap contact-banner-wrap">
      <Breadcrumbs trail={[{label:"About",href:"/about-us"},{label:"Contact Us"}]}/>
      <div className="contact-banner">
        <div className="contact-banner-copy">
          <p className="eyebrow">Adventure is better together</p>
          <h1>Contact the Aikens</h1>
          <p>Have a travel question, a place your family loves, or an idea for our next adventure? We'd love to hear from you!</p>
          <a className="button large" href="#contact-message">Send us a note <span aria-hidden="true">↓</span></a>
        </div>
        <div className="contact-banner-photo">
          <Image src="/images/portfolio/shinn-family-seaside.webp" alt="The Aiken family enjoying time together by the water" fill sizes="(max-width: 760px) 94vw, 650px" priority/>
          <span className="contact-photo-note">Hi, we’re the Aikens!</span>
        </div>
      </div>
    </header>
    <section className="section-wrap contact-body" aria-label="Ways to get in touch">
      <div id="contact-message"><ContactForm /></div>
      <aside className="contact-side">
        <section className="contact-side-panel">
          <p className="eyebrow">Say hello</p>
          <h2>Connect with us</h2>
          <p>Prefer to email us directly or follow along on social media?</p>
          <a className="contact-direct-email" href="mailto:anthony@aikenadventures.com">anthony@aikenadventures.com</a>
          <SocialIcons />
          <p><Link className="text-link" href="/about-us">Meet the Aikens</Link></p>
          <p><Link className="text-link" href="/discover-jesus">Discover Jesus</Link></p>
        </section>
        <section className="contact-side-panel contact-partners">
          <p className="eyebrow">For brands and destinations</p>
          <h2>Let’s create something meaningful.</h2>
          <p>Help us inspire families to explore new places and make more memories together.</p>
          <Link className="button" href="/work-with-us">Work with us</Link>
          <Link className="text-link" href="/work-with-us">Explore our partnerships &amp; media kit</Link>
        </section>
      </aside>
    </section>
  </div>;
}
