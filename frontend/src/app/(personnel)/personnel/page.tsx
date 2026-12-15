"use client";

import Link from "next/link";
import { RequireAuth } from "@/components/require-auth";
import { SpaceShell } from "@/components/space-shell";
import { useI18n } from "@/components/language-provider";

export default function PersonnelPage() {
  const { t } = useI18n();
  return (
    <RequireAuth allowed={["ENSEIGNANT", "ADMINISTRATION", "ADMIN_SYS"]}>
      {(auth) => (
        <SpaceShell title={t.spaces.staff} auth={auth}>
          <div className="dashboard-header">
            <div>
              <p className="eyebrow">ISAAT</p>
              <h1>{t.spaces.welcome}{auth.username ? `, ${auth.username}` : ""}</h1>
              <p className="muted">Espace de gestion interne (selon votre rôle).</p>
            </div>
          </div>
          <div className="dashboard-grid">
            <article className="dash-card"><h2>Enseignement</h2><p>Saisie des notes et des absences (enseignant).</p><p style={{marginTop:10}}><Link className="text-link" href="/personnel/notes">Saisir les notes <span aria-hidden="true">→</span></Link></p></article>
            <article className="dash-card"><h2>Administration</h2><p>Contenus, admissions, planning et validations.</p><p style={{marginTop:10}}><Link className="text-link" href="/personnel/admin">Gérer les données de base <span aria-hidden="true">→</span></Link></p><p style={{marginTop:6}}><Link className="text-link" href="/personnel/admin/validation">Valider notes et relevés <span aria-hidden="true">→</span></Link></p></article>
            <article className="dash-card"><h2>Système</h2><p>Comptes du personnel, rôles et audit (admin système).</p><p style={{marginTop:10}}><Link className="text-link" href="/personnel/audit">Consulter le journal d&apos;audit <span aria-hidden="true">→</span></Link></p></article>
          </div>
        </SpaceShell>
      )}
    </RequireAuth>
  );
}
