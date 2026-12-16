"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { publicApi, type SearchResult } from "@/lib/api";
import { useI18n } from "@/components/language-provider";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ph } from "@/lib/placeholders";

export default function RecherchePage() {
  return (
    <Suspense fallback={<><SiteHeader /><main className="page-shell"><p className="muted">...</p></main><SiteFooter /></>}>
      <SearchContent />
    </Suspense>
  );
}

function SearchContent() {
  const router = useRouter();
  const params = useSearchParams();
  const { locale } = useI18n();
  const fr = locale === "fr";
  const initial = params.get("q") || "";
  const [query, setQuery] = useState(initial);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [error, setError] = useState(false);

  const visible = initial.trim() ? results : [];

  useEffect(() => {
    let active = true;
    if (!initial.trim()) return () => { active = false; };
    publicApi.search(initial)
      .then((data) => { if (active) { setResults(data); setError(false); } })
      .catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [initial]);

  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <section className="page-hero-visual" style={{ minHeight: 300 }}>
          <div className="hero-media" aria-hidden="true">
            <Image src={ph.library} alt="" fill priority sizes="100vw" />
            <div className="hero-scrim" />
          </div>
          <div className="page-hero-inner">
            <Breadcrumbs home={fr ? "Accueil" : "Home"} items={[{ label: fr ? "Recherche" : "Search" }]} />
            <p className="eyebrow">ISAAT</p>
            <h1>{fr ? "Recherche" : "Search"}</h1>
            <p className="page-lead">{fr ? "Trouvez une filière, une annonce, un document ou une réponse." : "Find a program, announcement, document or answer."}</p>
          </div>
        </section>
        <div className="page-shell">
          <form
            className="filter-bar"
            style={{ marginTop: 0, maxWidth: 860 }}
            onSubmit={(e) => {
              e.preventDefault();
              if (query.trim()) router.push(`/recherche?q=${encodeURIComponent(query.trim())}`);
            }}
          >
            <label className="field">
              <span>{fr ? "Votre recherche" : "Your search"}</span>
              <input value={query} onChange={(e) => setQuery(e.target.value)} type="search" placeholder={fr ? "Ex. génie, concours, stage..." : "E.g. engineering, exam, internship..."} />
            </label>
            <div>
              <button type="submit" className="button button-primary" style={{ marginTop: 22 }}>{fr ? "Rechercher" : "Search"}</button>
            </div>
          </form>

          {error && <div className="form-error" style={{ maxWidth: 860, marginTop: 16 }}>{fr ? "La recherche a échoué." : "Search failed."}</div>}
          {!error && initial && visible.length === 0 && <div className="empty-note" style={{ maxWidth: 860, marginTop: 16 }}><p className="muted">{fr ? `Aucun résultat pour « ${initial} ».` : `No results for "${initial}".`}</p></div>}

          <div style={{ display: "grid", gap: 12, maxWidth: 980, marginTop: 20 }}>
            {visible.map((r, index) => (
              <article className="dash-card" key={`${r.href}-${index}`}>
                <p className="eyebrow" style={{ marginBottom: 2 }}>{r.categorie}</p>
                <h2 style={{ fontSize: 26 }}><Link className="text-link" href={r.href}>{r.titre}</Link></h2>
                {r.description && <p className="muted">{r.description}</p>}
              </article>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
