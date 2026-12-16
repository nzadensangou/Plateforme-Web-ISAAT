"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import { useI18n } from "./language-provider";

const navItems = (t: ReturnType<typeof useI18n>["t"]) => [
  { href: "/ecole", label: t.nav.school },
  { href: "/filieres", label: t.nav.programs },
  { href: "/admission", label: t.nav.admission },
  { href: "/actualites", label: t.nav.news },
  { href: "/opportunites", label: t.nav.opportunities },
  { href: "/telechargements", label: t.nav.downloads },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: t.nav.contact },
];

export function SiteHeader() {
  return (
    <Suspense fallback={<HeaderFallback />}>
      <SiteHeaderInner />
    </Suspense>
  );
}

function HeaderFallback() {
  return (
    <header className="site-header">
      <div className="brand" aria-label="ISAAT">
        <span aria-hidden="true" className="brand-mark">I</span>
        <span><strong>ISAAT</strong><small>Sciences appliquées & technologies</small></span>
      </div>
    </header>
  );
}

function SiteHeaderInner() {
  const { locale, setLocale, t } = useI18n();
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const fr = locale === "fr";

  function isCurrent(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="site-header">
      <div className="masthead-top">
        <Link aria-label="ISAAT - Accueil" className="brand" href="/" onClick={() => setOpen(false)}>
          <span aria-hidden="true" className="brand-mark">I</span>
          <span>
            <strong>{t.brand}</strong>
            <small>{t.brandTagline}</small>
          </span>
        </Link>

        <div className="masthead-utility">
          <Link className="utility-link" href="/admission#resultats">{t.nav.results}</Link>
          <form
            className="header-search"
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              const q = query.trim();
              if (q) {
                router.push(`/recherche?q=${encodeURIComponent(q)}`);
                setOpen(false);
              }
            }}
          >
            <label className="sr-only" htmlFor="site-search">{fr ? "Rechercher sur le site" : "Search the site"}</label>
            <input
              id="site-search"
              name="q"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={fr ? "Rechercher..." : "Search..."}
            />
            <button type="submit" className="search-btn" aria-label={fr ? "Lancer la recherche" : "Search"}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8"/><path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
            </button>
          </form>

          <label className="lang-switch">
            <span className="sr-only">{t.common.language}</span>
            <select value={locale} onChange={(e) => setLocale(e.target.value as "fr" | "en")} aria-label={t.common.language}>
              <option value="fr">FR</option>
              <option value="en">EN</option>
            </select>
          </label>

          <Link className="button button-primary header-cta" href="/connexion" onClick={() => setOpen(false)}>
            {t.nav.login}
          </Link>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true">{open ? "✕" : "☰"}</span>
            {open ? t.nav.close : t.nav.menu}
          </button>
        </div>
      </div>

      <nav aria-label={fr ? "Navigation principale" : "Main navigation"} className={`main-nav${open ? " is-open" : ""}`} id="main-nav">
        {navItems(t).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isCurrent(item.href) ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
