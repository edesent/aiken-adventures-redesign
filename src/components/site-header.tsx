"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/content";

type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const navigation = site.navigation as NavItem[];
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const close = () => { setMenuOpen(false); setOpenGroup(null); };
  useEffect(() => {
    const outside = (event: PointerEvent) => { if (!headerRef.current?.contains(event.target as Node)) { setMenuOpen(false); setOpenGroup(null); } };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); setOpenGroup(null); } };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, []);

  return (
    <header ref={headerRef} className="site-header">
      <div className="header-inner">
        <Link href="/" className="logo-link" aria-label={`${site.name} home`} onClick={close}>
          <Image src={site.logo} alt={site.name} width={360} height={180} priority />
        </Link>

        <nav id="main-nav" className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {navigation.map((item) =>
            item.children ? (
              <div key={item.label} className={`nav-group${openGroup === item.label ? " is-expanded" : ""}`}>
                <button type="button" className="nav-parent" aria-expanded={openGroup === item.label}
                  aria-controls={`nav-${item.label.toLowerCase().replaceAll(" ", "-")}`}
                  onClick={() => setOpenGroup(current => current === item.label ? null : item.label)}>
                  {item.label}
                </button>
                <div className="nav-menu" id={`nav-${item.label.toLowerCase().replaceAll(" ", "-")}`}>
                  {item.label !== "About" ? <Link href={item.href} onClick={close} className="nav-overview">{item.label === "Work With Us" ? "Partnership overview" : item.label === "Pricing Guides" ? "All pricing guides" : `All ${item.label.toLowerCase()}`}</Link> : null}
                  {item.children.map((child) => (
                    <Link key={child.label} href={child.href} aria-current={pathname === child.href ? "page" : undefined} onClick={close}>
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
            onClick={() => { setMenuOpen(open => !open); setOpenGroup(null); }}
          >
            <span className="menu-bars" aria-hidden="true" />
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}
