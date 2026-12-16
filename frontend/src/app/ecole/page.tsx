"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useI18n } from "@/components/language-provider";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { publicApi, type PagePublic } from "@/lib/api";
import { ph } from "@/lib/placeholders";

export default function EcolePage() {
  const { locale } = useI18n();
  const fr = locale === "fr";
  const [page, setPage] = useState<PagePublic | null>(null);

  useEffect(() => { publicApi.page("ecole").then(setPage).catch(() => setPage(null)); }, []);

  const title = page ? (fr ? page.titreFr : (page.titreEn || page.titreFr)) : (fr ? "L'école" : "The school");
  const body = page ? (fr ? page.contenuFr : (page.contenuEn || page.contenuFr)) : null;

  const values = fr
    ? [
        { title: "Excellence pratique", text: "Un apprentissage exigeant, ancré dans le réel et orienté solutions." },
        { title: "Innovation", text: "Former des esprits capables d’imaginer et de construire l’utile." },
        { title: "Responsabilité", text: "Servir la société par la compétence, l’éthique et l’engagement." },
      ]
    : [
        { title: "Practical excellence", text: "Demanding learning grounded in real-world problem solving." },
        { title: "Innovation", text: "Training minds to imagine and build what matters." },
        { title: "Responsibility", text: "Serving society through skill, ethics and commitment." },
      ];

  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <section className="page-hero-visual">
          <div className="hero-media" aria-hidden="true">
            <Image src={ph.campus} alt="" fill priority sizes="100vw" />
            <div className="hero-scrim" />
          </div>
          <div className="page-hero-inner">
            <Breadcrumbs home={fr ? "Accueil" : "Home"} items={[{ label: title }]} />
            <p className="eyebrow">ISAAT</p>
            <h1>{title}</h1>
            <p className="page-lead">{fr ? "Une institution dédiée aux sciences appliquées et aux technologies, à Yaoundé." : "An institution dedicated to applied sciences and technology in Yaoundé."}</p>
          </div>
        </section>

        <div className="stat-band" aria-label={fr ? "Repères" : "Key facts"}>
          <div className="stat-band-inner">
            <div className="stat-item"><span className="stat-value">ISAAT</span><span className="stat-label">{fr ? "Sciences appliquées & technologies" : "Applied sciences & technology"}</span></div>
            <div className="stat-item"><span className="stat-value">Yaoundé</span><span className="stat-label">{fr ? "Un ancrage local, une ambition ouverte" : "Local roots, open ambition"}</span></div>
            <div className="stat-item"><span className="stat-value">FR / EN</span><span className="stat-label">{fr ? "Un environnement bilingue" : "A bilingual environment"}</span></div>
            <div className="stat-item"><span className="stat-value">{fr ? "Pratique" : "Practice"}</span><span className="stat-label">{fr ? "Des compétences utiles aux métiers" : "Skills that matter for careers"}</span></div>
          </div>
        </div>

        <section className="section-block">
          <div className="info-split">
            <div>
              <p className="eyebrow">{fr ? "Notre mission" : "Our mission"}</p>
              <h2 className="section-title">{fr ? "Former pour transformer." : "Train to transform."}</h2>
              <div className="prose" style={{ marginTop: 20, whiteSpace: "pre-line" }}>
                {body || (fr
                  ? "L’ISAAT forme des talents capables de transformer les connaissances scientifiques en solutions concrètes. L’institut met l’accent sur la pratique, la rigueur et l’innovation au service du développement.\n\nÀ travers ses filières, l’ISAAT prépare des professionnels prêts à répondre aux besoins des entreprises, des institutions et de la société."
                  : "ISAAT trains talent able to turn scientific knowledge into concrete solutions. The institute emphasizes practice, rigor and innovation in service of development.\n\nThrough its programs, ISAAT prepares professionals ready to meet the needs of businesses, institutions and society.")}
              </div>
            </div>
            <div className="photo-card" style={{ minHeight: 420 }}>
              <Image src={ph.students} alt={fr ? "Étudiants en séance de travail" : "Students working together"} fill sizes="(max-width: 980px) 100vw, 40vw" />
              <div className="photo-card-overlay">
                <h3>{fr ? "Apprendre · Innover · Agir" : "Learn · Innovate · Act"}</h3>
                <p>{fr ? "Une pédagogie tournée vers l’impact." : "Learning focused on impact."}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-block section-rule">
          <div className="section-head">
            <p className="eyebrow">{fr ? "Nos valeurs" : "Our values"}</p>
            <h2 className="section-title">{fr ? "Ce qui nous guide" : "What guides us"}</h2>
          </div>
          <div className="feature-grid">
            {values.map((v, i) => (
              <article className="feature-card" key={v.title}>
                <div className="feature-media">
                  <Image src={[ph.lab, ph.research, ph.lecture][i]} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" />
                </div>
                <div className="feature-body">
                  <p className="feature-kicker">0{i + 1}</p>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="cta-band" aria-labelledby="ecole-cta">
          <div className="cta-band-inner">
            <div>
              <p className="eyebrow eyebrow-light">{fr ? "Aller plus loin" : "Go further"}</p>
              <h2 id="ecole-cta">{fr ? "Découvrez nos formations et nos admissions." : "Explore our programs and admissions."}</h2>
              <p>{fr ? "Trouvez la filière qui vous correspond et préparez votre candidature." : "Find the program that fits you and prepare your application."}</p>
            </div>
            <div className="cta-actions">
              <Link className="button button-gold" href="/filieres">{fr ? "Voir les filières" : "View programs"}</Link>
              <Link className="button button-outline-light" href="/admission">{fr ? "Admission" : "Admission"}</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
