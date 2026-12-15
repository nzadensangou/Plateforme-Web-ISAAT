"use client";

import { useEffect, useState } from "react";
import { RequireAuth } from "@/components/require-auth";
import { SpaceShell } from "@/components/space-shell";
import { useI18n } from "@/components/language-provider";
import { studentApi, type ReleveDto } from "@/lib/api";

export default function RelevePage() {
  const { t } = useI18n();
  return (
    <RequireAuth allowed={["ETUDIANT"]}>
      {(auth) => (
        <SpaceShell title={t.spaces.student} auth={auth}>
          <Releve token={auth.accessToken} />
        </SpaceShell>
      )}
    </RequireAuth>
  );
}

function Releve({ token }: { token: string }) {
  const [annee, setAnnee] = useState("2025-2026");
  const [releve, setReleve] = useState<ReleveDto | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    studentApi.releve(token, annee)
      .then((data) => { if (active) { setReleve(data); setError(false); } })
      .catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [token, annee]);

  return (
    <div style={{ display: "grid", gap: 20 }}>
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Espace étudiant</p>
          <h1>Relevé annuel</h1>
          <p className="muted">Document informatif, non officiel, visible après publication par l&apos;administration.</p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <label style={{ display: "grid", gap: 6 }}>
            <span className="muted">Année académique</span>
            <input value={annee} onChange={(e) => setAnnee(e.target.value)} aria-label="Année académique" />
          </label>
          <button type="button" className="btn-secondary" onClick={async () => {
            setError(false);
            try { await studentApi.downloadRelevePdf(token, annee); } catch { setError(true); }
          }}>Télécharger le PDF</button>
          <button type="button" className="btn-secondary" onClick={() => window.print()}>Imprimer</button>
        </div>
      </div>

      {error && <div className="form-error">Impossible de charger le relevé.</div>}
      {releve && releve.statut !== "PUBLIE" && (
        <div className="form-info">Le relevé de cette année n&apos;est pas encore publié.</div>
      )}
      {releve && releve.statut === "PUBLIE" && (
        <section className="dash-card">
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <div>
              <h2 style={{ margin: 0 }}>{releve.prenom} {releve.nom}</h2>
              <p className="muted" style={{ margin: "6px 0 0" }}>{releve.matricule} · {releve.filiere} · {releve.niveau}</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ margin: 0 }}><strong>{releve.moyenne !== undefined ? releve.moyenne.toFixed(2) : "—"}/20</strong></p>
              <p className="muted" style={{ margin: "6px 0 0" }}>
                Rang {releve.rang ?? "—"}{releve.effectifClasse ? ` / ${releve.effectifClasse}` : ""}
              </p>
            </div>
          </div>
          <p className="muted" style={{ marginTop: 10 }}>Publié le {releve.datePublication?.slice(0, 10) || "—"}</p>
          <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 18, fontSize: 14 }}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "1px solid rgba(255,255,255,.15)" }}>
                <th style={{ padding: "8px" }}>Matière</th>
                <th style={{ padding: "8px" }}>Évaluation</th>
                <th style={{ padding: "8px" }}>Note</th>
              </tr>
            </thead>
            <tbody>
              {releve.notes.map((n) => (
                <tr key={n.id} style={{ borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                  <td style={{ padding: "8px" }}>{n.matiere}</td>
                  <td style={{ padding: "8px" }}>{n.evaluation}</td>
                  <td style={{ padding: "8px" }}>{n.valeur}/20</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
