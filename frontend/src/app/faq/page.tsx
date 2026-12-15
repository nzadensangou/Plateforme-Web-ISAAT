"use client";

import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useI18n } from "@/components/language-provider";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { publicApi, type Faq, type PagePublic } from "@/lib/api";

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
        <div className="page-hero">
          <div className="page-hero-inner">
            <p className="eyebrow">ISAAT</p>
            <h1>{title}</h1>
            <p className="page-lead" style={{ whiteSpace: "pre-line" }}>{lead}</p>
          </div>
        </div>
        <div className="page-shell">
          <div style={{ display: "grid", gap: 12, maxWidth: 920 }}>
            {items.map((f) => (
              <details className="dash-card" key={f.id}>
                <summary>{fr ? f.questionFr : (f.questionEn || f.questionFr)}</summary>
                <p>{fr ? f.reponseFr : (f.reponseEn || f.reponseFr)}</p>
              </details>
            ))}
            {items.length === 0 && <p className="muted">{fr ? "Aucune question publiée pour le moment." : "No questions published yet."}</p>}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
