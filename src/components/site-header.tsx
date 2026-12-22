"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/lib/content";

type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  /* Tickets is the header button, so it is not repeated in the link row. */
  const navigation = (site.navigation as NavItem[]).filter((item) => item.label !== "Park Tickets");
  /* The layout stays mounted across navigations, so the tray is dismissed on
     click rather than on a pathname effect. */
  const close = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="logo-link" aria-label={`${site.name} home`} onClick={close}>
          <Image src={site.logo} alt={site.name} width={360} height={180} priority />
        </Link>

        <nav id="main-nav" className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {navigation.map((item) =>
            item.children ? (
              <div key={item.label} className="nav-group">
                <Link href={item.href} className="nav-parent" onClick={close}>
                  {item.label}
                </Link>
                <div className="nav-menu">
                  {item.children.map((child) => (
                    <Link key={child.label} href={child.href} onClick={close}>
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={item.label} href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={close}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="header-actions">
          <Link href="/search" className="search-link" aria-label="Search guides" onClick={close}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
              <path d="m15.5 15.5 5 5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </Link>
          <Link className="button tickets" href="/best-deals-attraction-tickets" onClick={close}>
            Park Tickets
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-bars" aria-hidden="true" />
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}
