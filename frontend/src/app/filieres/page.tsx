"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useI18n } from "@/components/language-provider";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { publicApi, type Filiere } from "@/lib/api";

export default function FilieresPage() {
  const { t, locale } = useI18n();
  const fr = locale === "fr";
  const [items, setItems] = useState<Filiere[]>([]);
  const [niveau, setNiveau] = useState("");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    publicApi.filieres()
      .then((data) => { if (active) setItems(data); })
      .catch(() => { if (active) setItems([]); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const niveaux = Array.from(new Set(items.map((i) => i.niveau).filter(Boolean))).sort();
  const needle = query.trim().toLowerCase();
  const filtered = items.filter((f) => {
    const matchNiveau = !niveau || f.niveau === niveau;
    const searchable = `${f.nom} ${f.code} ${f.departement} ${f.description ?? ""} ${f.debouches ?? ""}`.toLowerCase();
    return matchNiveau && (!needle || searchable.includes(needle));
  });

  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <div className="page-hero">
          <div className="page-hero-inner">
            <Breadcrumbs home={fr ? "Accueil" : "Home"} items={[{ label: t.placeholders.programs.title }]} />
            <p className="eyebrow">ISAAT</p>
            <h1>{t.placeholders.programs.title}</h1>
            <p className="page-lead">{t.placeholders.programs.description}</p>
          </div>
        </div>
        <div className="page-shell">
          <div className="filter-bar">
            <label className="field">
              <span>{fr ? "Rechercher une filière" : "Search a program"}</span>
              <input
                type="search"
                placeholder={fr ? "Nom, département, débouché..." : "Name, department, career..."}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <label className="field compact">
              <span>{fr ? "Niveau" : "Level"}</span>
              <select value={niveau} onChange={(e) => setNiveau(e.target.value)}>
                <option value="">{fr ? "Tous les niveaux" : "All levels"}</option>
                {niveaux.map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </label>
          </div>

          {loading ? <p className="muted" style={{ marginTop: 20 }}>{t.spaces.loading}</p> : (
            <div className="dashboard-grid">
              {filtered.map((f) => (
                <article className="dash-card" key={f.id}>
                  <p className="eyebrow" style={{ marginBottom: 2 }}>{f.niveau} · {f.departement}</p>
                  <h2>{f.nom}</h2>
                  <p>{f.description || (fr ? "Description à venir." : "Description coming soon.")}</p>
                  {f.debouches ? <p className="card-meta"><strong style={{ color: "var(--navy)" }}>{fr ? "Débouchés : " : "Careers: "}</strong>{f.debouches}</p> : null}
                  <p style={{ marginTop: 6 }}>
                    <Link className="text-link" href={`/filieres/${f.id}`}>
                      {fr ? "Voir la filière" : "View program"} <span aria-hidden="true">→</span>
                    </Link>
                  </p>
                </article>
              ))}
              {filtered.length === 0 && <p className="muted">{fr ? "Aucune filière ne correspond à votre recherche." : "No program matches your search."}</p>}
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
