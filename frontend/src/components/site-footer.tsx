"use client";

import Link from "next/link";
import { useI18n } from "./language-provider";

export function SiteFooter() {
  const { t, locale } = useI18n();
  const fr = locale === "fr";
  return (
    <footer className="site-footer" id="pied-de-page">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link aria-label="ISAAT - Accueil" className="brand" href="/">
            <span aria-hidden="true" className="brand-mark">I</span>
            <span>
              <strong>{t.brand}</strong>
              <small>{t.footer.location}</small>
            </span>
          </Link>
          <p>{t.footer.tagline}</p>
        </div>
        <nav aria-label={fr ? "Liens utiles" : "Useful links"} className="footer-links">
          <Link href="/ecole">{t.nav.school}</Link>
          <Link href="/filieres">{t.nav.programs}</Link>
          <Link href="/admission">{t.nav.admission}</Link>
          <Link href="/actualites">{t.nav.news}</Link>
          <Link href="/telechargements">{t.nav.downloads}</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/contact">{t.nav.contact}</Link>
          <Link href="/connexion">{t.nav.login}</Link>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>{t.footer.note}</span>
      </div>
    </footer>
  );
}
