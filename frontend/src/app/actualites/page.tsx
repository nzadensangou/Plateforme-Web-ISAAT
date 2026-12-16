"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useI18n } from "@/components/language-provider";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { publicApi, type Annonce } from "@/lib/api";
import { ph } from "@/lib/placeholders";

export default function ActualitesPage() {
  const { locale } = useI18n();
  const fr = locale === "fr";
  const [items, setItems] = useState<Annonce[]>([]);
  useEffect(() => { publicApi.annonces().then(setItems).catch(() => setItems([])); }, []);
  const imgs = [ph.graduation, ph.students, ph.lecture, ph.campus, ph.library, ph.workshop];

  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <section className="page-hero-visual">
          <div className="hero-media" aria-hidden="true">
            <Image src={ph.students} alt="" fill priority sizes="100vw" />
            <div className="hero-scrim" />
          </div>
          <div className="page-hero-inner">
            <Breadcrumbs home={fr ? "Accueil" : "Home"} items={[{ label: fr ? "Actualités" : "News" }]} />
            <p className="eyebrow">{fr ? "À la une" : "In the news"}</p>
            <h1>{fr ? "Actualités et avis" : "News and notices"}</h1>
            <p className="page-lead">{fr ? "Communiqués officiels, avis importants et vie de l’institut." : "Official announcements, important notices and campus life."}</p>
          </div>
        </section>

        <div className="page-shell">
          <div className="news-grid">
            {items.map((a, i) => (
              <article className="news-card" key={a.id}>
                <div className="news-media">
                  <Image src={imgs[i % imgs.length]} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" />
                </div>
                <p className="news-meta">
                  <span className="news-tag">{a.urgent ? (fr ? "Urgent" : "Urgent") : (fr ? "Annonce" : "Notice")}</span>
                  {a.publieLe ? <time dateTime={a.publieLe}>{new Date(a.publieLe).toLocaleDateString(fr ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric" })}</time> : null}
                </p>
                <h3>{fr ? a.titreFr : (a.titreEn || a.titreFr)}</h3>
                <p style={{ whiteSpace: "pre-line" }}>{(fr ? a.contenuFr : (a.contenuEn || a.contenuFr)).slice(0, 220)}{((fr ? a.contenuFr : (a.contenuEn || a.contenuFr)).length > 220) ? "…" : ""}</p>
              </article>
            ))}
            {items.length === 0 && <p className="empty-note">{fr ? "Aucune annonce publiée pour le moment." : "No announcements published yet."}</p>}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
