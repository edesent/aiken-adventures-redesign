"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { site } from "@/lib/content";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-bars" aria-hidden="true" />
          Menu
        </button>

        <Link href="/" className="logo-link" aria-label={`${site.name} home`}>
          <Image src={site.logo} alt={site.name} width={360} height={180} priority />
        </Link>

        <form
          className="search-form"
          role="search"
          action="/search"
          onSubmit={(event) => {
            event.preventDefault();
            const query = new FormData(event.currentTarget).get("q");
            router.push(query ? `/search?q=${encodeURIComponent(String(query))}` : "/search");
          }}
        >
          <label htmlFor="site-search">Search</label>
          <input id="site-search" name="q" type="search" placeholder="Search guides…" />
        </form>
      </div>

      <nav id="main-nav" className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
        {site.navigation.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
            /* The layout stays mounted across navigations, so the tray has to
               be dismissed here rather than on a pathname effect. */
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
