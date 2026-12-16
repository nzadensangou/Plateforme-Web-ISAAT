"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useI18n } from "@/components/language-provider";
import { publicApi, type Annonce, type Filiere } from "@/lib/api";
import { ph } from "@/lib/placeholders";

export default function Home() {
  const { t, locale } = useI18n();
  const fr = locale === "fr";
  const [filieres, setFilieres] = useState<Filiere[]>([]);
  const [annonces, setAnnonces] = useState<Annonce[]>([]);

  useEffect(() => {
    publicApi.filieres().then((d) => setFilieres(d.slice(0, 3))).catch(() => setFilieres([]));
    publicApi.annonces().then((d) => setAnnonces(d.slice(0, 3))).catch(() => setAnnonces([]));
  }, []);

  const programImages = [ph.lab, ph.workshop, ph.research];

  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <section className="home-hero" aria-labelledby="hero-title">
          <div className="home-hero-media" aria-hidden="true">
            <Image src={ph.hero} alt="" fill priority sizes="100vw" />
            <div className="home-hero-scrim" />
          </div>
          <div className="home-hero-inner">
            <div className="home-hero-copy">
              <p className="eyebrow">{t.home.eyebrow}</p>
              <h1 id="hero-title">{t.home.title}</h1>
              <p className="hero-lead">{t.home.description}</p>
              <div className="hero-actions">
                <Link className="button button-primary" href="/admission">{t.home.ctaPrimary}</Link>
                <Link className="button button-outline" href="/filieres">{t.home.ctaSecondary}</Link>
              </div>
              <p className="hero-note">
                <span aria-hidden="true" className="status-dot" />
                <span>{t.home.note}</span>
              </p>
            </div>

            <aside className="hero-panel" aria-label={fr ? "Repères ISAAT" : "ISAAT at a glance"}>
              <p className="hero-panel-label">{fr ? "L’ISAAT en bref" : "ISAAT at a glance"}</p>
              <ul className="fact-list">
                <li><span>{fr ? "Localisation" : "Location"}</span><strong>Yaoundé, Cameroun</strong></li>
                <li><span>{fr ? "Formations" : "Programs"}</span><strong>{fr ? "Sciences & technologies" : "Science & technology"}</strong></li>
                <li><span>{fr ? "Admission" : "Admission"}</span><strong>{fr ? "Concours & dossier" : "Exam & application"}</strong></li>
                <li><span>{fr ? "Espaces" : "Spaces"}</span><strong>{fr ? "Étudiants & personnel" : "Students & staff"}</strong></li>
              </ul>
              <div className="hero-panel-mark">
                <span aria-hidden="true">I</span>
                <small>APPRENDRE · INNOVER · AGIR</small>
              </div>
            </aside>
          </div>
        </section>

        <div className="stat-band" aria-label={fr ? "Chiffres clés" : "Key facts"}>
          <div className="stat-band-inner">
            {t.home.stats.map((s) => (
              <div className="stat-item" key={s.label}>
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
            <div className="stat-item">
              <span className="stat-value">{fr ? "Pratique" : "Hands-on"}</span>
              <span className="stat-label">{fr ? "Une pédagogie orientée métiers" : "Career-focused learning"}</span>
            </div>
          </div>
        </div>

        <section aria-labelledby="audience-title" className="section-block">
          <div className="section-head">
            <p className="eyebrow">{t.audience.eyebrow}</p>
            <h2 id="audience-title" className="section-title">{t.audience.title}</h2>
            <p className="section-lead">{fr ? "Choisissez votre profil pour accéder directement aux informations utiles." : "Choose your profile to get directly to the information you need."}</p>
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

        <section aria-labelledby="programs-title" className="section-block section-rule">
          <div className="section-head-row">
            <div className="section-head">
              <p className="eyebrow">{t.home.programsEyebrow}</p>
              <h2 id="programs-title" className="section-title">{t.home.programsTitle}</h2>
              <p className="section-lead">{t.home.programsLead}</p>
            </div>
            <Link className="link-arrow" href="/filieres">{t.home.programsAll} <span className="arr" aria-hidden="true">→</span></Link>
          </div>
          <div className="feature-grid">
            {(filieres.length ? filieres : [
              { id: "p1", code: "ISAAT", nom: fr ? "Filières à découvrir" : "Programs to explore", niveau: fr ? "Formation" : "Program", departement: "ISAAT", description: t.home.programsLead, debouches: null },
              { id: "p2", code: "ISAAT", nom: fr ? "Admission ouverte" : "Open admission", niveau: fr ? "Concours" : "Exam", departement: "ISAAT", description: fr ? "Consultez les conditions d’admission et les dates du concours." : "Check admission requirements and exam dates.", debouches: null },
              { id: "p3", code: "ISAAT", nom: fr ? "Compétences utiles" : "Useful skills", niveau: fr ? "Pratique" : "Hands-on", departement: "ISAAT", description: fr ? "Un apprentissage orienté vers la pratique et l’innovation." : "Learning focused on practice and innovation.", debouches: null },
            ] as Filiere[]).map((f, i) => (
              <article className="feature-card" key={f.id}>
                <Link className="feature-media" href={filieres.length ? `/filieres/${f.id}` : "/filieres"}>
                  <Image src={programImages[i % programImages.length]} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" />
                </Link>
                <div className="feature-body">
                  <p className="feature-kicker">{f.niveau}{f.departement ? ` · ${f.departement}` : ""}</p>
                  <h3>{f.nom}</h3>
                  <p>{f.description || (fr ? "Un parcours de formation ancré dans la pratique." : "A practice-oriented training path.")}</p>
                  <Link className="link-arrow" href={filieres.length ? `/filieres/${f.id}` : "/filieres"}>
                    {fr ? "Découvrir la filière" : "Explore program"} <span className="arr" aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="split-band" aria-labelledby="campus-title">
          <div className="split-inner">
            <div className="split-media">
              <Image src={ph.campus} alt={fr ? "Bâtiment universitaire, espace d’apprentissage" : "University building, learning space"} fill sizes="(max-width: 980px) 100vw, 50vw" />
            </div>
            <div className="split-content">
              <p className="eyebrow">{t.home.campusEyebrow}</p>
              <h2 id="campus-title" className="section-title">{t.home.campusTitle}</h2>
              <p className="section-lead">{t.home.campusLead}</p>
              <ul className="check-list">
                {t.home.campusCards.map((c) => (
                  <li key={c.title}><strong>{c.title}</strong>{c.text}</li>
                ))}
              </ul>
              <p style={{ marginTop: 28 }}>
                <Link className="button button-outline" href="/ecole">{fr ? "Découvrir l’école" : "Discover the school"}</Link>
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="news-title" className="section-block">
          <div className="section-head-row">
            <div className="section-head">
              <p className="eyebrow">{t.home.newsEyebrow}</p>
              <h2 id="news-title" className="section-title">{t.home.newsTitle}</h2>
              <p className="section-lead">{t.home.newsLead}</p>
            </div>
            <Link className="link-arrow" href="/actualites">{t.home.newsAll} <span className="arr" aria-hidden="true">→</span></Link>
          </div>
          <div className="news-grid">
            {(annonces.length ? annonces : [
              { id: "n1", titreFr: "Communiqués et avis officiels", titreEn: "Official notices and announcements", contenuFr: "Les informations officielles de l’ISAAT seront publiées ici.", contenuEn: "Official ISAAT information will be published here.", urgent: false, publieLe: undefined },
              { id: "n2", titreFr: "Admission et concours", titreEn: "Admission and exam", contenuFr: "Retrouvez les dates, conditions et résultats du concours.", contenuEn: "Find exam dates, requirements and results.", urgent: false, publieLe: undefined },
              { id: "n3", titreFr: "Vie de l’institut", titreEn: "Campus life", contenuFr: "Actualités, événements et vie académique à l’ISAAT.", contenuEn: "News, events and academic life at ISAAT.", urgent: false, publieLe: undefined },
            ] as Annonce[]).map((a, i) => (
              <article className="news-card" key={a.id}>
                <Link className="news-media" href="/actualites">
                  <Image src={[ph.graduation, ph.students, ph.lecture][i % 3]} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" />
                </Link>
                <p className="news-meta">
                  <span className="news-tag">{a.urgent ? (fr ? "Urgent" : "Urgent") : (fr ? "Annonce" : "Notice")}</span>
                  {a.publieLe ? <time dateTime={a.publieLe}>{new Date(a.publieLe).toLocaleDateString(fr ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric" })}</time> : null}
                </p>
                <h3><Link href="/actualites">{fr ? a.titreFr : (a.titreEn || a.titreFr)}</Link></h3>
                <p>{(fr ? a.contenuFr : (a.contenuEn || a.contenuFr)).slice(0, 140)}{((fr ? a.contenuFr : (a.contenuEn || a.contenuFr)).length > 140) ? "…" : ""}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cta-band" aria-labelledby="cta-band-title">
          <div className="cta-band-inner">
            <div>
              <p className="eyebrow eyebrow-light">{fr ? "Admission" : "Admission"}</p>
              <h2 id="cta-band-title">{t.home.ctaBandTitle}</h2>
              <p>{t.home.ctaBandText}</p>
            </div>
            <div className="cta-actions">
              <Link className="button button-gold" href="/admission">{t.home.ctaBandPrimary}</Link>
              <Link className="button button-outline-light" href="/contact">{t.home.ctaBandSecondary}</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
