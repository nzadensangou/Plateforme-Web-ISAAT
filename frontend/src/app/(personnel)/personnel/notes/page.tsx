"use client";

import { useEffect, useState } from "react";
import { RequireAuth } from "@/components/require-auth";
import { SpaceShell } from "@/components/space-shell";
import { useI18n } from "@/components/language-provider";
import { teacherApi, type EnseignantMatiereDto, type EnseignantNoteDto, type EtudiantCoursDto, type EvaluationDto } from "@/lib/api";

export default function PersonnelNotesPage() {
  const { t } = useI18n();
  return (
    <RequireAuth allowed={["ENSEIGNANT"]}>
      {(auth) => (
        <SpaceShell title={t.spaces.staff} auth={auth}>
          <NotesSaisie token={auth.accessToken} />
        </SpaceShell>
      )}
    </RequireAuth>
  );
}

function NotesSaisie({ token }: { token: string }) {
  const [matieres, setMatieres] = useState<EnseignantMatiereDto[]>([]);
  const [matiereId, setMatiereId] = useState("");
  const [evaluations, setEvaluations] = useState<EvaluationDto[]>([]);
  const [evaluationId, setEvaluationId] = useState("");
  const [etudiants, setEtudiants] = useState<EtudiantCoursDto[]>([]);
  const [notes, setNotes] = useState<EnseignantNoteDto[]>([]);
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    teacherApi.matieres(token)
      .then((data) => { if (active) setMatieres(data); })
      .catch(() => { if (active) setError("Impossible de charger vos matières."); });
    return () => { active = false; };
  }, [token]);

  useEffect(() => {
    if (!matiereId) return;
    let active = true;
    Promise.all([teacherApi.evaluations(token, matiereId), teacherApi.etudiants(token, matiereId)])
      .then(([evs, students]) => {
        if (!active) return;
        setEvaluations(evs);
        setEtudiants(students);
        setEvaluationId(evs[0]?.id || "");
      })
      .catch(() => { if (active) setError("Impossible de charger la classe."); });
    return () => { active = false; };
  }, [token, matiereId]);

  useEffect(() => {
    if (!evaluationId) return;
    let active = true;
    teacherApi.notes(token, evaluationId)
      .then((data) => {
        if (!active) return;
        setNotes(data);
        const next: Record<string, string> = {};
        data.forEach((n) => { next[n.etudiantId] = String(n.valeur); });
        setValues(next);
      })
      .catch(() => { if (active) setError("Impossible de charger les notes."); });
    return () => { active = false; };
  }, [token, evaluationId]);

  async function save(etudiant: EtudiantCoursDto) {
    if (!evaluationId || values[etudiant.id] === undefined || values[etudiant.id] === "") return;
    setError("");
    setMessage("");
    try {
      const value = Number(values[etudiant.id]);
      if (!Number.isFinite(value) || value < 0 || value > 20) throw new Error("invalid");
      await teacherApi.saveNote(token, { etudiantId: etudiant.id, evaluationId, valeur: value });
      const data = await teacherApi.notes(token, evaluationId);
      setNotes(data);
      setMessage(`Note enregistrée pour ${etudiant.prenom} ${etudiant.nom}.`);
    } catch {
      setError("La note doit être comprise entre 0 et 20.");
    }
  }

  async function submit() {
    if (!matiereId) return;
    setError("");
    setMessage("");
    try {
      const res = await teacherApi.submitNotes(token, matiereId);
      const data = await teacherApi.notes(token, evaluationId);
      setNotes(data);
      setMessage(`${res.submitted} note(s) soumise(s) à la validation.`);
    } catch {
      setError("La soumission a échoué.");
    }
  }

  return (
    <div style={{ display: "grid", gap: 20 }}>
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Espace personnel</p>
          <h1>Saisie des notes</h1>
          <p className="muted">Saisie en brouillon, puis soumission pour validation par l&apos;administration.</p>
        </div>
        {matiereId && <button type="button" className="btn-primary" onClick={submit}>Soumettre la matière</button>}
      </div>

      {message && <div className="form-info">{message}</div>}
      {error && <div className="form-error">{error}</div>}

      <div className="dash-card" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <label style={{ display: "grid", gap: 6 }}>
          <span className="muted">Matière</span>
          <select value={matiereId} onChange={(e) => setMatiereId(e.target.value)}>
            <option value="">Choisir une matière</option>
            {matieres.map((m) => <option key={m.id} value={m.id}>{m.code} · {m.nom} ({m.filiere} {m.niveau})</option>)}
          </select>
        </label>
        <label style={{ display: "grid", gap: 6 }}>
          <span className="muted">Évaluation</span>
          <select value={evaluationId} onChange={(e) => setEvaluationId(e.target.value)} disabled={!matiereId}>
            <option value="">Choisir une évaluation</option>
            {evaluations.map((e) => <option key={e.id} value={e.id}>{e.intitule} · poids {String(e.poids)}</option>)}
          </select>
        </label>
      </div>

      {matiereId && !evaluationId && <div className="dash-card"><p className="muted">Créez une évaluation dans l&apos;API ou utilisez l&apos;évaluation de démonstration.</p></div>}
      {evaluationId && etudiants.length === 0 && <div className="dash-card"><p className="muted">Aucun étudiant dans cette classe.</p></div>}

      {evaluationId && etudiants.length > 0 && (
        <div className="dash-card" style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "1px solid rgba(255,255,255,.15)" }}>
                <th style={{ padding: "8px" }}>Matricule</th>
                <th style={{ padding: "8px" }}>Étudiant</th>
                <th style={{ padding: "8px" }}>Note /20</th>
                <th style={{ padding: "8px" }}>Statut</th>
                <th style={{ padding: "8px" }}></th>
              </tr>
            </thead>
            <tbody>
              {etudiants.map((e) => {
                const note = notes.find((n) => n.etudiantId === e.id);
                return (
                  <tr key={e.id} style={{ borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                    <td style={{ padding: "8px" }}>{e.matricule}</td>
                    <td style={{ padding: "8px" }}>{e.prenom} {e.nom}</td>
                    <td style={{ padding: "8px" }}>
                      <input type="number" min="0" max="20" step="0.25" value={values[e.id] ?? ""} onChange={(ev) => setValues({ ...values, [e.id]: ev.target.value })} style={{ width: 90 }} />
                    </td>
                    <td style={{ padding: "8px" }}>{note?.statut || "NON SAISIE"}</td>
                    <td style={{ padding: "8px" }}><button type="button" className="btn-secondary" onClick={() => save(e)}>Enregistrer</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
