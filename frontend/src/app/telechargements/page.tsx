"use client";

import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useI18n } from "@/components/language-provider";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { publicApi, type DocumentPublic } from "@/lib/api";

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
        <div className="page-hero">
          <div className="page-hero-inner">
            <p className="eyebrow">ISAAT</p>
            <h1>{fr ? "Téléchargements" : "Downloads"}</h1>
            <p className="page-lead">{fr ? "Documents officiels publiés par l'administration (brochures, notices, guides)." : "Official documents published by the administration (brochures, notices, guides)."}</p>
          </div>
        </div>
        <div className="page-shell">
          <div style={{ display: "grid", gap: 12, maxWidth: 980 }}>
            {docs.map((d) => (
              <article key={d.id} className="dash-card" style={{ flexDirection: "row", justifyContent: "space-between", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
                <div style={{ minWidth: 0 }}>
                  <p className="eyebrow" style={{ marginBottom: 4 }}>{d.categorie || (fr ? "Document" : "Document")}</p>
                  <h2 style={{ fontSize: 24 }}>{fr ? d.titreFr : (d.titreEn || d.titreFr)}</h2>
                  <p className="muted" style={{ fontSize: 13 }}>{d.nomFichier} · {(d.taille / 1024).toFixed(0)} Ko</p>
                </div>
                <a className="button button-outline" href={`${API_BASE}/public/documents/${d.id}/download`} target="_blank" rel="noreferrer">
                  {fr ? "Télécharger" : "Download"}
                </a>
              </article>
            ))}
            {docs.length === 0 && <p className="muted">{fr ? "Aucun document publié pour le moment." : "No published document yet."}</p>}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
