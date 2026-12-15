"use client";

import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useI18n } from "@/components/language-provider";

export default function Home() {
  const { t, locale } = useI18n();
  const fr = locale === "fr";

  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <section aria-labelledby="hero-title" className="hero">
          <div className="hero-copy">
            <p className="eyebrow">{t.home.eyebrow}</p>
            <h1 id="hero-title">{t.home.title}</h1>
            <p className="hero-description">{t.home.description}</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/admission">{t.home.ctaPrimary}</Link>
              <Link className="text-link" href="/filieres">
                {t.home.ctaSecondary} <span aria-hidden="true">→</span>
              </Link>
            </div>
            <p className="hero-note">
              <span aria-hidden="true" className="status-dot" />
              <span>{t.home.note}</span>
            </p>
          </div>

          <aside className="hero-aside" aria-label={fr ? "Repères ISAAT" : "ISAAT at a glance"}>
            <p className="hero-aside-label">{fr ? "L’ISAAT en bref" : "ISAAT at a glance"}</p>
            <ul className="fact-list">
              <li><span>{fr ? "Localisation" : "Location"}</span><strong>Yaoundé, Cameroun</strong></li>
              <li><span>{fr ? "Formations" : "Programs"}</span><strong>{fr ? "Sciences & technologies" : "Science & technology"}</strong></li>
              <li><span>{fr ? "Admission" : "Admission"}</span><strong>{fr ? "Concours & dossier" : "Exam & application"}</strong></li>
              <li><span>{fr ? "Espaces" : "Spaces"}</span><strong>{fr ? "Étudiants & personnel" : "Students & staff"}</strong></li>
            </ul>
            <div className="hero-aside-mark">
              <span aria-hidden="true">I</span>
              <small>APPRENDRE · INNOVER · AGIR</small>
            </div>
          </aside>
        </section>

        <section aria-label={fr ? "Accès rapides" : "Quick links"} className="quick-links">
          <Link className="quick-card" href="/filieres">
            <span aria-hidden="true" className="quick-number">01</span>
            <div className="quick-content">
              <strong>{t.home.cards.programs.title}</strong>
              <small>{t.home.cards.programs.description}</small>
            </div>
          </Link>
          <Link className="quick-card" href="/admission">
            <span aria-hidden="true" className="quick-number">02</span>
            <div className="quick-content">
              <strong>{t.home.cards.admission.title}</strong>
              <small>{t.home.cards.admission.description}</small>
            </div>
          </Link>
          <Link className="quick-card" href="/contact">
            <span aria-hidden="true" className="quick-number">03</span>
            <div className="quick-content">
              <strong>{t.home.cards.contact.title}</strong>
              <small>{t.home.cards.contact.description}</small>
            </div>
          </Link>
        </section>

        <section aria-labelledby="audience-title" className="section-block">
          <div className="section-head">
            <p className="eyebrow">{t.audience.eyebrow}</p>
            <h2 id="audience-title">{t.audience.title}</h2>
            <p>{fr ? "Choisissez votre profil pour accéder directement aux informations utiles." : "Choose your profile to get directly to the information you need."}</p>
          </div>
          <div className="audience-grid">
            {[t.audience.candidate, t.audience.parent, t.audience.visitor].map((a) => (
              <Link key={a.title} className="audience-card" href={a.href}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
                <span className="text-link">{a.cta} <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
        </section>

        <section className="info-band" aria-labelledby="info-band-title">
          <div className="info-band-inner">
            <div>
              <p className="eyebrow">{fr ? "Informations officielles" : "Official information"}</p>
              <h2 id="info-band-title">{fr ? "Une information claire, au bon endroit." : "Clear information, in the right place."}</h2>
              <p>{fr ? "Consultez les communiqués, les documents utiles et les réponses aux questions fréquentes. Pour une demande personnelle, l’administration répond par email ou téléphone." : "Check official notices, useful documents and answers to common questions. For personal requests, the administration replies by email or phone."}</p>
            </div>
            <div className="info-band-actions">
              <Link className="button button-primary" href="/actualites">{fr ? "Voir les actualités" : "See news"}</Link>
              <Link className="button button-outline" href="/faq">{fr ? "Consulter la FAQ" : "Read the FAQ"}</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
