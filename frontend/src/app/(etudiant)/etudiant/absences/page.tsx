"use client";

import { useEffect, useState } from "react";
import { RequireAuth } from "@/components/require-auth";
import { SpaceShell } from "@/components/space-shell";
import { useI18n } from "@/components/language-provider";
import { studentApi, type AbsenceDto } from "@/lib/api";

export default function AbsencesPage() {
  const { t } = useI18n();
  return (
    <RequireAuth allowed={["ETUDIANT"]}>
      {(auth) => (
        <SpaceShell title={t.spaces.student} auth={auth}>
          <Absences token={auth.accessToken} />
        </SpaceShell>
      )}
    </RequireAuth>
  );
}

function Absences({ token }: { token: string }) {
  const [absences, setAbsences] = useState<AbsenceDto[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    studentApi.absences(token)
      .then((data) => { if (active) { setAbsences(data); setError(false); } })
      .catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [token]);

  return (
    <div style={{ display: "grid", gap: 20 }}>
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Espace étudiant</p>
          <h1>Absences et retards</h1>
          <p className="muted">Consultation seule ; aucune justification ne peut être déposée ici.</p>
        </div>
      </div>

      {error && <div className="form-error">Impossible de charger vos absences.</div>}
      {!error && absences.length === 0 && <div className="dash-card"><p className="muted">Aucune absence ou retard enregistré.</p></div>}

      {absences.length > 0 && (
        <div className="dash-card" style={{ display: "grid", gap: 10 }}>
          {absences.map((a) => (
            <article key={a.id} style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.08)" }}>
              <div>
                <strong>{a.date}</strong> · {a.debut.slice(0, 5)} · {a.matiere}
              </div>
              <div className="muted">
                {a.retard ? "Retard" : "Absence"} · {a.statut} · saisi le {a.dateSaisie.slice(0, 10)}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
