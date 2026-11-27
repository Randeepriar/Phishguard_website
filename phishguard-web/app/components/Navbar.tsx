
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck, Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "Platform", href: "/platform" },

    { label: "Dashboard", href: "/dashboard" },
      { label: "Security Insights", href: "/security-insights" },
  { label: "Research", href: "/research" },
  { label: "About", href: "/about" },

];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link
          href="/"
          className="brand"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark">
            <ShieldCheck size={22} />
          </span>
          <span className="brand-word">
            PHISH<span>GUARD</span>
          </span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav
          className={`nav-links ${menuOpen ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={active ? "nav-link active" : "nav-link"}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}

          <Link
            href="/scanner"
            className="nav-cta mobile-cta"
            onClick={() => setMenuOpen(false)}
          >
            Open Scanner <ArrowUpRight size={16} />
          </Link>
        </nav>

        <Link href="/platform?type=url" className="nav-cta desktop-cta">
          Open Scanner <ArrowUpRight size={16} />
        </Link>
      </div>
    </header>
  );
}
