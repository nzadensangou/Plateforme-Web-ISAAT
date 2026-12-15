"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { RequireAuth } from "@/components/require-auth";
import { SpaceShell } from "@/components/space-shell";
import { useI18n } from "@/components/language-provider";
import { publicApi, studentApi, type Annonce, type ChangementDto, type NoteDto, type StudentMe } from "@/lib/api";

export default function EtudiantPage() {
  const { t } = useI18n();
  return (
    <RequireAuth allowed={["ETUDIANT"]}>
      {(auth) => (
        <SpaceShell title={t.spaces.student} auth={auth}>
          <StudentDashboard token={auth.accessToken} username={auth.username || ""} />
        </SpaceShell>
      )}
    </RequireAuth>
  );
}

function StudentDashboard({ token, username }: { token: string; username: string }) {
  const [me, setMe] = useState<StudentMe | null>(null);
  const [changes, setChanges] = useState<ChangementDto[]>([]);
  const [notes, setNotes] = useState<NoteDto[]>([]);
  const [annonces, setAnnonces] = useState<Annonce[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [profile, changements, mesNotes, avis] = await Promise.all([
          studentApi.me(token),
          studentApi.changements(token),
          studentApi.notes(token),
          publicApi.annonces(),
        ]);
        if (!active) return;
        setMe(profile);
        setChanges(changements);
        setNotes(mesNotes);
        setAnnonces(avis);
      } catch {
        if (active) setError(true);
      }
    })();
    return () => { active = false; };
  }, [token]);

  const urgent = annonces.filter((a) => a.urgent);

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">ISAAT</p>
          <h1>Bienvenue{username ? `, ${username}` : ""}</h1>
          <p className="muted">{me ? `${me.filiere} · ${me.niveau}` : "Votre espace personnel sécurisé."}</p>
          <p style={{ marginTop: 8 }}><Link className="text-link" href="/etudiant/profil">Profil &amp; sécurité <span aria-hidden="true">→</span></Link></p>
        </div>
      </div>

      {error && <div className="form-error">Impossible de charger certaines données de votre espace.</div>}
      {urgent.length > 0 && (
        <div className="form-info">
          <strong>Annonce urgente : </strong>{urgent[0].titreFr}
        </div>
      )}

      <div className="dashboard-grid">
        <article className="dash-card">
          <h2>Prochain cours</h2>
          <p>{me?.prochainCours || "Aucun cours à venir."}</p>
          <p style={{ marginTop: 12 }}><Link className="text-link" href="/etudiant/planning">Voir le planning <span aria-hidden="true">→</span></Link></p>
        </article>
        <article className="dash-card">
          <h2>Notes validées</h2>
          <p>{notes.length} note(s) disponible(s).</p>
          <p style={{ marginTop: 12 }}><Link className="text-link" href="/etudiant/notes">Consulter mes notes <span aria-hidden="true">→</span></Link></p>
        </article>
        <article className="dash-card">
          <h2>Changements récents</h2>
          <p>{changes.length} changement(s) sur les 7 prochains jours.</p>
          <p style={{ marginTop: 12 }}><Link className="text-link" href="/etudiant/planning">Voir les détails <span aria-hidden="true">→</span></Link></p>
        </article>
        <article className="dash-card">
          <h2>Relevé annuel</h2>
          <p>Moyenne, rang et notes de l&apos;année, après publication.</p>
          <p style={{ marginTop: 12 }}><Link className="text-link" href="/etudiant/releve">Ouvrir mon relevé <span aria-hidden="true">→</span></Link></p>
        </article>
        <article className="dash-card">
          <h2>Absences</h2>
          <p>Consultation seule, sans justification en ligne.</p>
          <p style={{ marginTop: 12 }}><Link className="text-link" href="/etudiant/absences">Voir mes absences <span aria-hidden="true">→</span></Link></p>
        </article>
        <article className="dash-card">
          <h2>Communiqués</h2>
          <p>{annonces.length} annonce(s) publique(s).</p>
          <p style={{ marginTop: 12 }}><Link className="text-link" href="/actualites">Lire les actualités <span aria-hidden="true">→</span></Link></p>
        </article>
        <article className="dash-card">
          <h2>Stages &amp; emplois</h2>
          <p>Opportunités des partenaires, en lecture seule.</p>
          <p style={{ marginTop: 12 }}><Link className="text-link" href="/etudiant/opportunites">Consulter les offres <span aria-hidden="true">→</span></Link></p>
        </article>
      </div>

      {changes.length > 0 && (
        <section className="dash-card">
          <h2>Changements récents</h2>
          <ul className="muted">
            {changes.map((c) => (
              <li key={c.id}>{c.dateSeance} · {c.matiere} · {c.type} : {c.ancienneValeur || "—"} → {c.nouvelleValeur || "—"}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
