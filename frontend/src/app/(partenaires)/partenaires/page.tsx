"use client";

import { RequireAuth } from "@/components/require-auth";
import { SpaceShell } from "@/components/space-shell";
import { useI18n } from "@/components/language-provider";

export default function PartenairesPage() {
  const { t } = useI18n();
  return (
    <RequireAuth allowed={["ALUMNI", "ENTREPRISE"]}>
      {(auth) => (
        <SpaceShell title={t.spaces.partner} auth={auth}>
          <div className="dashboard-header">
            <div>
              <p className="eyebrow">ISAAT</p>
              <h1>{t.spaces.welcome}{auth.username ? `, ${auth.username}` : ""}</h1>
              <p className="muted">Réseau alumni et entreprises partenaires.</p>
            </div>
          </div>
          <div className="dashboard-grid">
            <article className="dash-card"><h2>Offres</h2><p>Stages, emplois et PFE.</p></article>
            <article className="dash-card"><h2>Annuaire</h2><p>Réseau alumni (sur consentement).</p></article>
            <article className="dash-card"><h2>Partenariats</h2><p>Propositions et suivi.</p></article>
          </div>
        </SpaceShell>
      )}
    </RequireAuth>
  );
}
