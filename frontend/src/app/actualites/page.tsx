"use client";

import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useI18n } from "@/components/language-provider";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { publicApi, type Annonce } from "@/lib/api";

export default function ActualitesPage() {
  const { locale } = useI18n();
  const fr = locale === "fr";
  const [items, setItems] = useState<Annonce[]>([]);
  useEffect(() => { publicApi.annonces().then(setItems).catch(() => setItems([])); }, []);

  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <div className="page-hero">
          <div className="page-hero-inner">
            <Breadcrumbs home={fr ? "Accueil" : "Home"} items={[{ label: fr ? "Actualités" : "News" }]} />
            <p className="eyebrow">ISAAT</p>
            <h1>{fr ? "Actualités et avis" : "News and notices"}</h1>
            <p className="page-lead">{fr ? "Communiqués officiels et informations importantes de l'ISAAT." : "Official announcements and important ISAAT information."}</p>
          </div>
        </div>
        <div className="page-shell">
          <div style={{ display: "grid", gap: 16, maxWidth: 980 }}>
            {items.map((a) => (
              <article className="dash-card" key={a.id}>
                <p className="eyebrow" style={{ marginBottom: 2 }}>
                  {a.urgent ? (fr ? "Urgent" : "Urgent") : (fr ? "Annonce" : "Notice")}
                  {a.publieLe ? ` · ${new Date(a.publieLe).toLocaleDateString(fr ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric" })}` : ""}
                </p>
                <h2>{fr ? a.titreFr : (a.titreEn || a.titreFr)}</h2>
                <p style={{ whiteSpace: "pre-line" }}>{fr ? a.contenuFr : (a.contenuEn || a.contenuFr)}</p>
              </article>
            ))}
            {items.length === 0 && <p className="muted">{fr ? "Aucune annonce publiée pour le moment." : "No announcements published yet."}</p>}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
