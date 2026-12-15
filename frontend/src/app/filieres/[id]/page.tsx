"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useI18n } from "@/components/language-provider";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { publicApi, type Filiere } from "@/lib/api";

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
        <div className="page-hero">
          <div className="page-hero-inner">
            <p style={{ marginBottom: 18 }}>
              <Link className="text-link" href="/filieres">← {fr ? "Toutes les filières" : "All programs"}</Link>
            </p>
            <p className="eyebrow">{filiere ? `${filiere.code} · ${filiere.niveau}` : "ISAAT"}</p>
            <h1>{filiere ? filiere.nom : (fr ? "Filière" : "Program")}</h1>
            {filiere?.departement && <p className="page-lead">{filiere.departement}{filiere.duree ? ` · ${fr ? "Durée" : "Duration"} : ${filiere.duree}` : ""}</p>}
          </div>
        </div>
        <div className="page-shell">
          {error && <p className="form-error">{fr ? "Filière introuvable." : "Program not found."}</p>}
          {!error && !filiere && <p className="muted">{fr ? "Chargement…" : "Loading…"}</p>}
          {filiere && (
            <div style={{ display: "grid", gap: 20, maxWidth: 980 }}>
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
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 8 }}>
                <Link className="button button-primary" href="/admission">{fr ? "Voir l’admission" : "View admission"}</Link>
                <Link className="button button-outline" href="/contact">{fr ? "Poser une question" : "Ask a question"}</Link>
              </div>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
