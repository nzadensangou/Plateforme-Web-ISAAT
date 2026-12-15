"use client";

import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useI18n } from "@/components/language-provider";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { publicApi, type PagePublic } from "@/lib/api";

export default function EcolePage() {
  const { locale } = useI18n();
  const fr = locale === "fr";
  const [page, setPage] = useState<PagePublic | null>(null);

  useEffect(() => { publicApi.page("ecole").then(setPage).catch(() => setPage(null)); }, []);

  const title = page ? (fr ? page.titreFr : (page.titreEn || page.titreFr)) : (fr ? "L'école" : "The school");
  const body = page ? (fr ? page.contenuFr : (page.contenuEn || page.contenuFr)) : (fr ? "Présentation de l'ISAAT." : "About ISAAT.");

  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <div className="page-hero">
          <div className="page-hero-inner">
            <Breadcrumbs home={fr ? "Accueil" : "Home"} items={[{ label: title }]} />
            <p className="eyebrow">ISAAT</p>
            <h1>{title}</h1>
            <p className="page-lead">{fr ? "Formation en sciences appliquées et technologies à Yaoundé, orientée vers la pratique et l’innovation." : "Applied science and technology education in Yaoundé, focused on practice and innovation."}</p>
          </div>
        </div>
        <div className="page-shell">
          <article className="page-card" style={{ maxWidth: 920 }}>
            <div className="prose" style={{ whiteSpace: "pre-line" }}>{body}</div>
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
