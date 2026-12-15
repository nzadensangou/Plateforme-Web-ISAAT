"use client";

import { useEffect, useMemo, useState } from "react";
import { RequireAuth } from "@/components/require-auth";
import { SpaceShell } from "@/components/space-shell";
import { useI18n } from "@/components/language-provider";
import { studentApi, type NoteDto } from "@/lib/api";

export default function NotesPage() {
  const { t } = useI18n();
  return (
    <RequireAuth allowed={["ETUDIANT"]}>
      {(auth) => (
        <SpaceShell title={t.spaces.student} auth={auth}>
          <Notes token={auth.accessToken} />
        </SpaceShell>
      )}
    </RequireAuth>
  );
}

function Notes({ token }: { token: string }) {
  const [notes, setNotes] = useState<NoteDto[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    studentApi.notes(token)
      .then((data) => { if (active) { setNotes(data); setError(false); } })
      .catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [token]);

  const groups = useMemo(() => {
    const map = new Map<string, { notes: NoteDto[]; total: number; poids: number }>();
    for (const n of notes) {
      const g = map.get(n.matiere) || { notes: [], total: 0, poids: 0 };
      g.notes.push(n);
      g.total += n.valeur * n.poids;
      g.poids += n.poids;
      map.set(n.matiere, g);
    }
    return Array.from(map.entries());
  }, [notes]);

  return (
    <div style={{ display: "grid", gap: 20 }}>
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Espace étudiant</p>
          <h1>Mes notes</h1>
          <p className="muted">Lecture seule ; seules les notes validées par l&apos;administration sont affichées.</p>
        </div>
      </div>

      {error && <div className="form-error">Impossible de charger vos notes.</div>}
      {!error && notes.length === 0 && <div className="dash-card"><p className="muted">Aucune note validée pour le moment.</p></div>}

      {groups.map(([matiere, g]) => (
        <section className="dash-card" key={matiere}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <h2 style={{ margin: 0 }}>{matiere}</h2>
            <p className="muted" style={{ margin: 0 }}>Moyenne pondérée : <strong>{(g.total / (g.poids || 1)).toFixed(2)}/20</strong></p>
          </div>
          <ul style={{ marginTop: 14, paddingLeft: 18 }}>
            {g.notes.map((n) => (
              <li key={n.id} style={{ marginBottom: 6 }}>
                {n.evaluation} · <strong>{n.valeur}/20</strong> · poids {n.poids}
                {n.dateValidation ? ` · validée le ${n.dateValidation.slice(0, 10)}` : ""}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
