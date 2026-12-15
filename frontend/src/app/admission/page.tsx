"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useI18n } from "@/components/language-provider";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { publicApi, type Concours, type ResultatConcours } from "@/lib/api";

export default function AdmissionPage() {
  const { t, locale } = useI18n();
  const [concours, setConcours] = useState<Concours[]>([]);
  const [selected, setSelected] = useState<string>("");
  const [q, setQ] = useState("");
  const [resultats, setResultats] = useState<ResultatConcours[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    publicApi.concours().then((data) => {
      setConcours(data);
      if (data[0]) setSelected(data[0].id);
    }).catch(() => setConcours([])).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!selected) return;
    publicApi.resultats(selected, q).then(setResultats).catch(() => setResultats([]));
  }, [selected, q]);

  const fr = locale === "fr";

  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <div className="page-hero">
          <div className="page-hero-inner">
            <p className="eyebrow">ISAAT</p>
            <h1>{t.placeholders.admission.title}</h1>
            <p className="page-lead">
              {fr
                ? "Dates, conditions, frais et résultats du concours. L'inscription se fait selon les modalités officielles de l'ISAAT."
                : "Dates, requirements, fees, and exam results. Registration follows official ISAAT procedures."}
            </p>
          </div>
        </div>

        <div className="page-shell">
          {loading ? <p className="muted">{t.spaces.loading}</p> : (
            <div style={{ display: "grid", gap: 20, maxWidth: 980 }}>
              {concours.map((c) => (
                <article className="dash-card" key={c.id}>
                  <p className="eyebrow" style={{ marginBottom: 2 }}>{c.annee}{c.filiereNom ? ` · ${c.filiereNom}` : ""}</p>
                  <h2>{fr ? c.titreFr : (c.titreEn || c.titreFr)}</h2>
                  <p>{fr ? c.descriptionFr : (c.descriptionEn || c.descriptionFr)}</p>
                  <div style={{ display: "grid", gap: 8, marginTop: 8, fontSize: 14, color: "var(--muted)" }}>
                    {c.dateLimite && <div><strong style={{ color: "var(--navy)" }}>{fr ? "Date limite : " : "Deadline: "}</strong>{c.dateLimite}</div>}
                    {c.dateConcours && <div><strong style={{ color: "var(--navy)" }}>{fr ? "Date du concours : " : "Exam date: "}</strong>{c.dateConcours}</div>}
                    {c.centres && <div><strong style={{ color: "var(--navy)" }}>{fr ? "Centres : " : "Centers: "}</strong>{c.centres}</div>}
                    {c.fraisInscription != null && <div><strong style={{ color: "var(--navy)" }}>{fr ? "Frais : " : "Fee: "}</strong>{c.fraisInscription} FCFA</div>}
                    {c.dossierRequis && <div><strong style={{ color: "var(--navy)" }}>{fr ? "Dossier : " : "Documents: "}</strong>{c.dossierRequis}</div>}
                  </div>
                </article>
              ))}
              {concours.length === 0 && <p className="muted">{fr ? "Aucune information de concours publiée pour le moment." : "No exam information published yet."}</p>}
            </div>
          )}

          <section style={{ marginTop: 48, maxWidth: 980 }}>
            <div className="section-head" style={{ marginBottom: 18 }}>
              <p className="eyebrow">{fr ? "Résultats" : "Results"}</p>
              <h2>{fr ? "Résultats du concours" : "Exam results"}</h2>
              <p>{fr ? "Sélectionnez une session puis recherchez un nom." : "Select a session then search by name."}</p>
            </div>
            <div className="filter-bar" style={{ marginTop: 0 }}>
              <label className="field compact">
                <span>{fr ? "Session" : "Session"}</span>
                <select value={selected} onChange={(e) => setSelected(e.target.value)}>
                  {concours.map((c) => <option key={c.id} value={c.id}>{c.annee} — {fr ? c.titreFr : (c.titreEn || c.titreFr)}</option>)}
                </select>
              </label>
              <label className="field">
                <span>{fr ? "Rechercher un nom" : "Search a name"}</span>
                <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={fr ? "Nom ou prénom..." : "Last or first name..."} />
              </label>
            </div>
            <div className="dash-card table-wrap" style={{ padding: 0 }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>{fr ? "Nom" : "Last name"}</th>
                    <th>{fr ? "Prénom" : "First name"}</th>
                    <th>{fr ? "Filière" : "Program"}</th>
                    <th>{fr ? "Statut" : "Status"}</th>
                  </tr>
                </thead>
                <tbody>
                  {resultats.map((r) => (
                    <tr key={r.id}>
                      <td>{r.nom}</td>
                      <td>{r.prenom}</td>
                      <td>{r.filiereNom || "—"}</td>
                      <td style={{ fontWeight: 700, color: r.statut === "ADMIS" ? "var(--teal)" : "var(--muted)" }}>
                        {r.statut === "ADMIS" ? (fr ? "Admis" : "Admitted") : (fr ? "Liste d'attente" : "Waiting list")}
                      </td>
                    </tr>
                  ))}
                  {resultats.length === 0 && (
                    <tr><td colSpan={4} className="muted" style={{ padding: "16px 10px" }}>{fr ? "Aucun résultat." : "No results."}</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <p style={{ marginTop: 28 }}><Link className="text-link" href="/contact">{fr ? "Une question ? Contactez-nous" : "Questions? Contact us"} <span aria-hidden="true">→</span></Link></p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
