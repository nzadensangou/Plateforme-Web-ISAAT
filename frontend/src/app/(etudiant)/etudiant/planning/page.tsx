"use client";

import { useEffect, useState } from "react";
import { RequireAuth } from "@/components/require-auth";
import { SpaceShell } from "@/components/space-shell";
import { useI18n } from "@/components/language-provider";
import { studentApi, type SeanceDto } from "@/lib/api";

function isoDate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + days);
  return isoDate(d);
}

export default function PlanningPage() {
  const { t } = useI18n();
  return (
    <RequireAuth allowed={["ETUDIANT"]}>
      {(auth) => (
        <SpaceShell title={t.spaces.student} auth={auth}>
          <Planning token={auth.accessToken} />
        </SpaceShell>
      )}
    </RequireAuth>
  );
}

function Planning({ token }: { token: string }) {
  const [view, setView] = useState<"jour" | "semaine">("semaine");
  const [from, setFrom] = useState(() => isoDate(new Date()));
  const [seances, setSeances] = useState<SeanceDto[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    const to = view === "jour" ? from : addDays(from, 6);
    studentApi.planning(token, from, to)
      .then((data) => { if (active) { setSeances(data); setError(false); } })
      .catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [token, from, view]);

  return (
    <div style={{ display: "grid", gap: 20 }}>
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Espace étudiant</p>
          <h1>Planning</h1>
          <p className="muted">Cours, examens et rattrapages, avec les changements récents.</p>
        </div>
        <button type="button" className="btn-secondary" onClick={() => window.print()}>Imprimer</button>
      </div>

      <div className="dash-card" style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "end" }}>
        <label style={{ display: "grid", gap: 6 }}>
          <span className="muted">Date de début</span>
          <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
        </label>
        <div style={{ display: "flex", gap: 8 }}>
          <button type="button" className={view === "jour" ? "btn-primary" : "btn-secondary"} onClick={() => setView("jour")}>Jour</button>
          <button type="button" className={view === "semaine" ? "btn-primary" : "btn-secondary"} onClick={() => setView("semaine")}>Semaine</button>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button type="button" className="btn-secondary" onClick={() => setFrom(addDays(from, view === "jour" ? -1 : -7))}>←</button>
          <button type="button" className="btn-secondary" onClick={() => setFrom(isoDate(new Date()))}>Aujourd&apos;hui</button>
          <button type="button" className="btn-secondary" onClick={() => setFrom(addDays(from, view === "jour" ? 1 : 7))}>→</button>
        </div>
      </div>

      {error && <div className="form-error">Impossible de charger le planning.</div>}

      {seances.length === 0 ? (
        <div className="dash-card"><p className="muted">Aucune séance sur cette période.</p></div>
      ) : (
        <div className="dash-card" style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "1px solid rgba(255,255,255,.15)" }}>
                <th style={{ padding: "10px 8px" }}>Date</th>
                <th style={{ padding: "10px 8px" }}>Horaire</th>
                <th style={{ padding: "10px 8px" }}>Matière</th>
                <th style={{ padding: "10px 8px" }}>Salle</th>
                <th style={{ padding: "10px 8px" }}>Type</th>
                <th style={{ padding: "10px 8px" }}>Statut</th>
              </tr>
            </thead>
            <tbody>
              {seances.map((s) => (
                <tr key={s.id} style={{ borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                  <td style={{ padding: "10px 8px" }}>{s.date}</td>
                  <td style={{ padding: "10px 8px" }}>{s.debut.slice(0, 5)}–{s.fin.slice(0, 5)}</td>
                  <td style={{ padding: "10px 8px" }}>{s.matiere}{s.enseignant ? ` · ${s.enseignant}` : ""}</td>
                  <td style={{ padding: "10px 8px" }}>{s.salle || "Non définie"}</td>
                  <td style={{ padding: "10px 8px" }}>{s.type}</td>
                  <td style={{ padding: "10px 8px" }}>{s.statut}{s.consigne ? ` · ${s.consigne}` : ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
