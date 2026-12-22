import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/content";
import "./globals.css";

export const metadata: Metadata = {
  /* The demo's own address, so share images resolve here rather than on the live site. */
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://aikenadventures.elijahdesent.com"),
  title: {
    default: `${site.name} | Florida Family Travel Guides`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    title: site.name,
    description: site.description,
    siteName: site.name,
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: site.favicon, shortcut: site.favicon, apple: "/apple-icon.png" },
  /**
   * This build is an unpublished redesign of a live site. It re-hosts
   * AikenAdventures' own articles, so it must never compete with the original
   * in search results.
   */
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#28678c",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://aikenadventures.com" />
        <link rel="preconnect" href="https://i.ytimg.com" />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        {/* Demo tracking (CRM → Demo Tracking). Remove at go-live. */}
        <script async src="https://www.elijahdesent.com/demo.js" />
      </body>
    </html>
  );
}
