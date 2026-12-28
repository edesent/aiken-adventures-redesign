import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/site-footer";
import SiteAnalytics from "@/components/SiteAnalytics";
import { SiteHeader } from "@/components/site-header";
import { OffsiteLinkPolicy } from "@/components/offsite-link-policy";
import { site } from "@/lib/content";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? site.url),
  title: {
    default: `${site.name} | Florida Family Travel Guides`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  other: { "google-adsense-account": "ca-pub-4509113601963586" },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: site.name,
    description: site.description,
    siteName: site.name,
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: site.favicon, shortcut: site.favicon, apple: "/apple-icon.png" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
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
        <OffsiteLinkPolicy />
        <SiteAnalytics measurementId="G-XPCYNWMSRJ" privacyHref="/privacy-policy" />
      </body>
    </html>
  );
}
