"use client";

import Link from "next/link";
import { useI18n } from "./language-provider";

export function SiteFooter() {
  const { t, locale } = useI18n();
  const fr = locale === "fr";
  return (
    <footer className="site-footer" id="pied-de-page">
      <div className="footer-cta-band">
        <div className="footer-cta-inner">
          <div>
            <p className="eyebrow eyebrow-light">{fr ? "ISAAT · Yaoundé" : "ISAAT · Yaoundé"}</p>
            <h2>{fr ? "Prêt à construire la suite ?" : "Ready to build what’s next?"}</h2>
          </div>
          <div className="footer-cta-actions">
            <Link className="button button-gold" href="/admission">{t.home.ctaPrimary}</Link>
            <Link className="button button-outline-light" href="/contact">{t.common.contactUs}</Link>
          </div>
        </div>
      </div>

      <div className="footer-inner">
        <div className="footer-brand">
          <Link aria-label="ISAAT - Accueil" className="brand brand-light" href="/">
            <span aria-hidden="true" className="brand-mark">I</span>
            <span>
              <strong>{t.brand}</strong>
              <small>{t.footer.location}</small>
            </span>
          </Link>
          <p className="footer-tagline">{t.footer.tagline}</p>
          <p className="footer-mantra">APPRENDRE · INNOVER · AGIR</p>
        </div>

        <div className="footer-col">
          <p className="footer-col-title">{t.footer.navTitle}</p>
          <nav aria-label={fr ? "Liens utiles" : "Useful links"} className="footer-links">
            <Link href="/ecole">{t.nav.school}</Link>
            <Link href="/filieres">{t.nav.programs}</Link>
            <Link href="/admission">{t.nav.admission}</Link>
            <Link href="/actualites">{t.nav.news}</Link>
            <Link href="/opportunites">{t.nav.opportunities}</Link>
            <Link href="/telechargements">{t.nav.downloads}</Link>
          </nav>
        </div>

        <div className="footer-col">
          <p className="footer-col-title">{t.footer.spacesTitle}</p>
          <nav aria-label={fr ? "Espaces" : "Spaces"} className="footer-links">
            <Link href="/faq">FAQ</Link>
            <Link href="/contact">{t.nav.contact}</Link>
            <Link href="/connexion">{t.nav.login}</Link>
            <Link href="/recherche">{t.nav.search}</Link>
          </nav>
        </div>

        <div className="footer-col">
          <p className="footer-col-title">{t.footer.contactTitle}</p>
          <ul className="footer-contact">
            <li>{t.footer.address}</li>
            <li>{t.footer.phone}</li>
            <li>{t.footer.email}</li>
            <li>{t.footer.hours}</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>{t.footer.note}</span>
        <span className="footer-bottom-right">{t.footer.legal}</span>
      </div>
    </footer>
  );
}
