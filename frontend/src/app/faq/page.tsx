"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useI18n } from "@/components/language-provider";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { publicApi, type Faq, type PagePublic } from "@/lib/api";
import { ph } from "@/lib/placeholders";

export default function FaqPage() {
  const { locale } = useI18n();
  const fr = locale === "fr";
  const [items, setItems] = useState<Faq[]>([]);
  const [page, setPage] = useState<PagePublic | null>(null);

  useEffect(() => {
    publicApi.faq().then(setItems).catch(() => setItems([]));
    publicApi.page("faq").then(setPage).catch(() => setPage(null));
  }, []);

  const title = page ? (fr ? page.titreFr : (page.titreEn || page.titreFr)) : (fr ? "Questions fréquentes" : "Frequently asked questions");
  const lead = page ? (fr ? page.contenuFr : (page.contenuEn || page.contenuFr)) : (fr ? "Réponses aux questions les plus courantes sur l'ISAAT, les admissions et la vie académique." : "Answers to common questions about ISAAT, admissions, and academic life.");

  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <section className="page-hero-visual">
          <div className="hero-media" aria-hidden="true">
            <Image src={ph.lecture} alt="" fill priority sizes="100vw" />
            <div className="hero-scrim" />
          </div>
          <div className="page-hero-inner">
            <Breadcrumbs home={fr ? "Accueil" : "Home"} items={[{ label: "FAQ" }]} />
            <p className="eyebrow">ISAAT</p>
            <h1>{title}</h1>
            <p className="page-lead" style={{ whiteSpace: "pre-line" }}>{lead}</p>
          </div>
        </section>
        <div className="page-shell">
          <div className="info-split">
            <div style={{ display: "grid", gap: 12 }}>
              {items.map((f) => (
                <details className="dash-card" key={f.id}>
                  <summary style={{ cursor: "pointer", fontWeight: 700, color: "var(--navy)", lineHeight: 1.5 }}>
                    {fr ? f.questionFr : (f.questionEn || f.questionFr)}
                  </summary>
                  <p style={{ marginTop: 12 }}>{fr ? f.reponseFr : (f.reponseEn || f.reponseFr)}</p>
                </details>
              ))}
              {items.length === 0 && <p className="empty-note">{fr ? "Aucune question publiée pour le moment." : "No questions published yet."}</p>}
            </div>
            <aside className="info-aside">
              <p className="eyebrow">{fr ? "Besoin d’aide" : "Need help"}</p>
              <h3>{fr ? "Une autre question ?" : "Another question?"}</h3>
              <p className="muted">{fr ? "Si vous ne trouvez pas votre réponse, l’administration de l’ISAAT est disponible." : "If you can’t find your answer, the ISAAT administration is available."}</p>
              <p style={{ marginTop: 18 }}><Link className="button button-primary" href="/contact">{fr ? "Nous contacter" : "Contact us"}</Link></p>
            </aside>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
