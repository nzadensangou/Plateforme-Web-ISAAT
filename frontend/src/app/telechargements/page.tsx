"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useI18n } from "@/components/language-provider";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { publicApi, type DocumentPublic } from "@/lib/api";
import { ph } from "@/lib/placeholders";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080/api/v1";

export default function TelechargementsPage() {
  const { locale } = useI18n();
  const [docs, setDocs] = useState<DocumentPublic[]>([]);
  const fr = locale === "fr";

  useEffect(() => { publicApi.documents().then(setDocs).catch(() => setDocs([])); }, []);

  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <section className="page-hero-visual">
          <div className="hero-media" aria-hidden="true">
            <Image src={ph.library} alt="" fill priority sizes="100vw" />
            <div className="hero-scrim" />
          </div>
          <div className="page-hero-inner">
            <Breadcrumbs home={fr ? "Accueil" : "Home"} items={[{ label: fr ? "Téléchargements" : "Downloads" }]} />
            <p className="eyebrow">{fr ? "Documents" : "Documents"}</p>
            <h1>{fr ? "Téléchargements" : "Downloads"}</h1>
            <p className="page-lead">{fr ? "Brochures, notices et documents officiels publiés par l’administration." : "Brochures, notices and official documents published by the administration."}</p>
          </div>
        </section>
        <div className="page-shell">
          <div style={{ display: "grid", gap: 14, maxWidth: 980 }}>
            {docs.map((d) => (
              <article key={d.id} className="dash-card" style={{ flexDirection: "row", justifyContent: "space-between", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
                <div style={{ minWidth: 0 }}>
                  <p className="eyebrow" style={{ marginBottom: 4 }}>{d.categorie || (fr ? "Document" : "Document")}</p>
                  <h2 style={{ fontSize: 26 }}>{fr ? d.titreFr : (d.titreEn || d.titreFr)}</h2>
                  <p className="muted" style={{ fontSize: 13 }}>{d.nomFichier} · {(d.taille / 1024).toFixed(0)} Ko</p>
                </div>
                <a className="button button-outline" href={`${API_BASE}/public/documents/${d.id}/download`} target="_blank" rel="noreferrer">
                  {fr ? "Télécharger" : "Download"}
                </a>
              </article>
            ))}
            {docs.length === 0 && <p className="empty-note">{fr ? "Aucun document publié pour le moment." : "No published document yet."}</p>}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
