"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useI18n } from "@/components/language-provider";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { publicApi, type Concours, type ResultatConcours } from "@/lib/api";
import { ph } from "@/lib/placeholders";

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
  const steps = fr
    ? [
        { t: "Choisir une filière", d: "Identifiez la formation qui correspond à votre projet." },
        { t: "Vérifier l’éligibilité", d: "Consultez les conditions et le profil attendu." },
        { t: "Constituer le dossier", d: "Préparez les pièces requises avant la date limite." },
        { t: "Passer le concours", d: "Présentez-vous au centre et à la date indiqués." },
        { t: "Consulter les résultats", d: "Vérifiez votre admission en ligne." },
      ]
    : [
        { t: "Choose a program", d: "Identify the program that fits your goals." },
        { t: "Check eligibility", d: "Review requirements and the expected profile." },
        { t: "Prepare your file", d: "Gather required documents before the deadline." },
        { t: "Take the exam", d: "Attend at the indicated center and date." },
        { t: "Check results", d: "See your admission status online." },
      ];

  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <section className="page-hero-visual">
          <div className="hero-media" aria-hidden="true">
            <Image src={ph.graduation} alt="" fill priority sizes="100vw" />
            <div className="hero-scrim" />
          </div>
          <div className="page-hero-inner">
            <Breadcrumbs home={fr ? "Accueil" : "Home"} items={[{ label: t.placeholders.admission.title }]} />
            <p className="eyebrow">{fr ? "Admissions" : "Admissions"}</p>
            <h1>{t.placeholders.admission.title}</h1>
            <p className="page-lead">
              {fr
                ? "Tout ce qu’il faut savoir pour candidater : conditions, dossier, frais, dates et résultats du concours."
                : "Everything you need to apply: requirements, documents, fees, dates and exam results."}
            </p>
          </div>
        </section>

        <div className="page-shell">
          <div className="section-head" style={{ marginBottom: 8 }}>
            <p className="eyebrow">{fr ? "Parcours" : "Process"}</p>
            <h2 className="section-title" style={{ fontSize: "clamp(30px,3.5vw,44px)" }}>{fr ? "Candidater en 5 étapes" : "Apply in 5 steps"}</h2>
          </div>
          <div className="steps-grid">
            {steps.map((s, i) => (
              <div className="step-card" key={s.t}>
                <span className="step-num">0{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>

          <section style={{ marginTop: 56 }}>
            <div className="section-head-row">
              <div className="section-head">
                <p className="eyebrow">{fr ? "Sessions" : "Sessions"}</p>
                <h2 className="section-title" style={{ fontSize: "clamp(30px,3.5vw,44px)" }}>{fr ? "Concours & informations" : "Exam & information"}</h2>
              </div>
            </div>
            {loading ? <p className="muted">{t.spaces.loading}</p> : (
              <div className="info-split">
                <div style={{ display: "grid", gap: 20 }}>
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
                  {concours.length === 0 && <p className="empty-note">{fr ? "Aucune information de concours publiée pour le moment." : "No exam information published yet."}</p>}
                </div>
                <aside className="info-aside">
                  <p className="eyebrow">{fr ? "À préparer" : "To prepare"}</p>
                  <h3>{fr ? "Dossier de candidature" : "Application file"}</h3>
                  <p className="muted" style={{ marginBottom: 14 }}>{fr ? "Les pièces exactes sont précisées dans l’avis de concours. Préparez généralement :" : "Exact documents are listed in the official notice. Usually prepare:"}</p>
                  <ul>
                    <li>{fr ? "Acte de naissance / pièce d’identité" : "Birth certificate / ID"}</li>
                    <li>{fr ? "Diplômes et relevés requis" : "Required diplomas and transcripts"}</li>
                    <li>{fr ? "Photos d’identité" : "ID photos"}</li>
                    <li>{fr ? "Reçu des frais de concours" : "Exam fee receipt"}</li>
                  </ul>
                  <div className="callout" style={{ marginTop: 20 }}>
                    <strong>{fr ? "Besoin d’aide ?" : "Need help?"}</strong><br />
                    {fr ? "L’administration répond par email ou téléphone." : "The administration replies by email or phone."}
                    <div style={{ marginTop: 12 }}><Link className="text-link" href="/contact">{fr ? "Contacter l’ISAAT" : "Contact ISAAT"} <span aria-hidden="true">→</span></Link></div>
                  </div>
                </aside>
              </div>
            )}
          </section>

          <section className="result-panel" id="resultats" aria-labelledby="results-title">
            <div className="section-head">
              <p className="eyebrow">{fr ? "Résultats" : "Results"}</p>
              <h2 id="results-title" className="section-title" style={{ fontSize: "clamp(30px,3.5vw,44px)" }}>{fr ? "Consulter les résultats" : "Check results"}</h2>
              <p className="section-lead">{fr ? "Sélectionnez une session puis recherchez un nom." : "Select a session then search by name."}</p>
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
            <div className="table-wrap" style={{ marginTop: 16 }}>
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
                    <tr><td colSpan={4} className="muted" style={{ padding: "18px 12px" }}>{fr ? "Aucun résultat." : "No results."}</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
