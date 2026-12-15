"use client";

import { RequireAuth } from "@/components/require-auth";
import { SpaceShell } from "@/components/space-shell";
import { OpportunitesList } from "@/components/opportunites-list";
import { useI18n } from "@/components/language-provider";

export default function EtudiantOpportunitesPage() {
  const { t } = useI18n();
  return (
    <RequireAuth allowed={["ETUDIANT"]}>
      {(auth) => (
        <SpaceShell title={t.spaces.student} auth={auth}>
          <div style={{ display: "grid", gap: 20 }}>
            <div className="dashboard-header">
              <div>
                <p className="eyebrow">Espace étudiant</p>
                <h1>Stages et emplois</h1>
                <p className="muted">Consultation seule des opportunités publiées.</p>
              </div>
            </div>
            <OpportunitesList />
          </div>
        </SpaceShell>
      )}
    </RequireAuth>
  );
}
