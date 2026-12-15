"use client";

import { useEffect, useState } from "react";
import { RequireAuth } from "@/components/require-auth";
import { SpaceShell } from "@/components/space-shell";
import { useI18n } from "@/components/language-provider";
import { adminAcademicApi, type AbsenceDto, type EnseignantNoteDto, type ReleveDto } from "@/lib/api";

export default function ValidationPage() {
  const { t } = useI18n();
  return (
    <RequireAuth allowed={["ADMINISTRATION"]}>
      {(auth) => (
        <SpaceShell title={t.spaces.staff} auth={auth}>
          <Validation token={auth.accessToken} />
        </SpaceShell>
      )}
    </RequireAuth>
  );
}

function Validation({ token }: { token: string }) {
  const [pending, setPending] = useState<EnseignantNoteDto[]>([]);
  const [absences, setAbsences] = useState<AbsenceDto[]>([]);
  const [etudiantId, setEtudiantId] = useState("");
  const [annee, setAnnee] = useState("2025-2026");
  const [summary, setSummary] = useState<ReleveDto | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function refresh() {
    const [notes, abs] = await Promise.all([adminAcademicApi.notesEnAttente(token), adminAcademicApi.absences(token)]);
    setPending(notes);
    setAbsences(abs);
  }

  useEffect(() => {
    let active = true;
    Promise.all([adminAcademicApi.notesEnAttente(token), adminAcademicApi.absences(token)])
      .then(([notes, abs]) => { if (active) { setPending(notes); setAbsences(abs); } })
      .catch(() => { if (active) setError("Impossible de charger les données de validation."); });
    return () => { active = false; };
  }, [token]);

  const groups = new Map<string, { nom: string; notes: EnseignantNoteDto[] }>();
  pending.forEach((n) => {
    const g = groups.get(n.matiereId) || { nom: n.matiere, notes: [] };
    g.notes.push(n);
    groups.set(n.matiereId, g);
  });

  async function validate(matiereId: string) {
    setError("");
    setMessage("");
    try {
      const res = await adminAcademicApi.validateNotes(token, matiereId);
      setMessage(`${res.validated} note(s) validée(s).`);
      await refresh();
    } catch {
      setError("La validation a échoué.");
    }
  }

  async function cancel(id: string) {
    setError("");
    try {
      await adminAcademicApi.cancelAbsence(token, id);
      await refresh();
    } catch {
      setError("L'annulation a échoué.");
    }
  }

  async function releve(publish: boolean) {
    if (!etudiantId.trim()) return;
    setError("");
    setMessage("");
    try {
      const body = { etudiantId: etudiantId.trim(), anneeAcademique: annee };
      const res = publish ? await adminAcademicApi.publishReleve(token, body) : await adminAcademicApi.calculateReleve(token, body);
      setSummary(res);
      setMessage(publish ? "Relevé publié." : "Relevé calculé.");
    } catch {
      setError("L'opération sur le relevé a échoué.");
    }
  }

  return (
    <div style={{ display: "grid", gap: 20 }}>
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Administration académique</p>
          <h1>Validation académique</h1>
          <p className="muted">Validation des notes, annulation d&apos;absences et publication des relevés.</p>
        </div>
      </div>

      {message && <div className="form-info">{message}</div>}
      {error && <div className="form-error">{error}</div>}

      <section className="dash-card">
        <h2 style={{ marginTop: 0 }}>Notes en attente</h2>
        {pending.length === 0 && <p className="muted">Aucune note en attente de validation.</p>}
        {Array.from(groups.entries()).map(([id, g]) => (
          <article key={id} style={{ padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.08)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
              <strong>{g.nom} · {g.notes.length} note(s)</strong>
              <button type="button" className="btn-primary" onClick={() => validate(id)}>Valider la matière</button>
            </div>
            <p className="muted">{g.notes.map((n) => `${n.matricule} ${n.prenom} ${n.nom} : ${n.valeur}/20`).join(" · ")}</p>
          </article>
        ))}
      </section>

      <section className="dash-card">
        <h2 style={{ marginTop: 0 }}>Absences</h2>
        {absences.length === 0 && <p className="muted">Aucune absence enregistrée.</p>}
        {absences.map((a) => (
          <article key={a.id} style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.08)" }}>
            <span>{a.date} · {a.matiere} · {a.retard ? "Retard" : "Absence"} · {a.statut}</span>
            {a.statut !== "ANNULEE" && <button type="button" className="btn-secondary" onClick={() => cancel(a.id)}>Annuler</button>}
          </article>
        ))}
      </section>

      <section className="dash-card" style={{ display: "grid", gap: 12 }}>
        <h2 style={{ margin: 0 }}>Relevé annuel</h2>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <label style={{ display: "grid", gap: 6 }}>
            <span className="muted">ID étudiant</span>
            <input value={etudiantId} onChange={(e) => setEtudiantId(e.target.value)} placeholder="UUID de l'étudiant" />
          </label>
          <label style={{ display: "grid", gap: 6 }}>
            <span className="muted">Année</span>
            <input value={annee} onChange={(e) => setAnnee(e.target.value)} />
          </label>
          <div style={{ display: "flex", gap: 8, alignItems: "end" }}>
            <button type="button" className="btn-secondary" onClick={() => releve(false)}>Calculer</button>
            <button type="button" className="btn-primary" onClick={() => releve(true)}>Publier</button>
          </div>
        </div>
        {summary && <p className="muted">{summary.matricule} · moyenne {summary.moyenne === undefined ? "—" : String(summary.moyenne)}/20 · rang {summary.rang ?? "—"} · {summary.statut}</p>}
      </section>
    </div>
  );
}
