"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useI18n } from "@/components/language-provider";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { publicApi, type Filiere } from "@/lib/api";
import { ph } from "@/lib/placeholders";

export default function FiliereDetailPage() {
  return (
    <Suspense fallback={<><SiteHeader /><main id="contenu" className="page-shell"><p className="muted">Chargement…</p></main><SiteFooter /></>}>
      <FiliereDetailContent />
    </Suspense>
  );
}

function FiliereDetailContent() {
  const params = useParams<{ id: string }>();
  const { locale } = useI18n();
  const fr = locale === "fr";
  const [filiere, setFiliere] = useState<Filiere | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    publicApi.filiere(params.id)
      .then((data) => { if (active) setFiliere(data); })
      .catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [params.id]);

  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <section className="page-hero-visual">
          <div className="hero-media" aria-hidden="true">
            <Image src={ph.lab} alt="" fill priority sizes="100vw" />
            <div className="hero-scrim" />
          </div>
          <div className="page-hero-inner">
            <Breadcrumbs home={fr ? "Accueil" : "Home"} items={[{ label: fr ? "Filières" : "Programs", href: "/filieres" }, { label: filiere?.nom || (fr ? "Filière" : "Program") }]} />
            <p className="eyebrow">{filiere ? `${filiere.code} · ${filiere.niveau}` : "ISAAT"}</p>
            <h1>{filiere ? filiere.nom : (fr ? "Filière" : "Program")}</h1>
            <p className="page-lead">
              {filiere?.departement ? `${filiere.departement}${filiere.duree ? ` · ${fr ? "Durée" : "Duration"} : ${filiere.duree}` : ""}` : (fr ? "Découvrez le parcours, les objectifs et les débouchés." : "Discover the path, objectives and career outcomes.")}
            </p>
          </div>
        </section>

        <div className="page-shell">
          {error && <p className="form-error">{fr ? "Filière introuvable." : "Program not found."}</p>}
          {!error && !filiere && <p className="muted">{fr ? "Chargement…" : "Loading…"}</p>}
          {filiere && (
            <div className="info-split">
              <div style={{ display: "grid", gap: 20 }}>
                <section className="dash-card">
                  <p className="eyebrow" style={{ marginBottom: 0 }}>{fr ? "Présentation" : "Overview"}</p>
                  <h2>{fr ? "À propos de la filière" : "About this program"}</h2>
                  <p>{filiere.description || (fr ? "Description à venir." : "Description coming soon.")}</p>
                </section>
                {filiere.objectifs && (
                  <section className="dash-card">
                    <p className="eyebrow" style={{ marginBottom: 0 }}>{fr ? "Objectifs" : "Objectives"}</p>
                    <h2>{fr ? "Ce que vous allez apprendre" : "What you will learn"}</h2>
                    <p style={{ whiteSpace: "pre-line" }}>{filiere.objectifs}</p>
                  </section>
                )}
                {filiere.debouches && (
                  <section className="dash-card">
                    <p className="eyebrow" style={{ marginBottom: 0 }}>{fr ? "Débouchés" : "Careers"}</p>
                    <h2>{fr ? "Après la formation" : "After graduation"}</h2>
                    <p style={{ whiteSpace: "pre-line" }}>{filiere.debouches}</p>
                  </section>
                )}
              </div>

              <aside className="info-aside">
                <h3>{fr ? "En bref" : "At a glance"}</h3>
                <ul className="fact-list" style={{ marginTop: 8 }}>
                  <li><span>{fr ? "Niveau" : "Level"}</span><strong>{filiere.niveau || "—"}</strong></li>
                  <li><span>{fr ? "Département" : "Department"}</span><strong>{filiere.departement || "—"}</strong></li>
                  <li><span>{fr ? "Durée" : "Duration"}</span><strong>{filiere.duree || "—"}</strong></li>
                  <li><span>Code</span><strong>{filiere.code}</strong></li>
                </ul>
                <div style={{ display: "grid", gap: 12, marginTop: 24 }}>
                  <Link className="button button-primary" href="/admission">{fr ? "Voir l’admission" : "View admission"}</Link>
                  <Link className="button button-outline" href="/contact">{fr ? "Poser une question" : "Ask a question"}</Link>
                </div>
              </aside>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
