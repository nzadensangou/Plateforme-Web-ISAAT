"use client";

import { useEffect, useState } from "react";
import { RequireAuth } from "@/components/require-auth";
import { SpaceShell } from "@/components/space-shell";
import { auditApi, type AuditEntry } from "@/lib/api";
import type { AuthState } from "@/lib/auth";

export default function AuditPage() {
  return (
    <RequireAuth allowed={["ADMINISTRATION", "ADMIN_SYS"]}>
      {(auth) => (
        <SpaceShell title="Audit" auth={auth}>
          <AuditView auth={auth} />
        </SpaceShell>
      )}
    </RequireAuth>
  );
}

function AuditView({ auth }: { auth: AuthState }) {
  const isSys = auth.roles.includes("ADMIN_SYS");
  const [tab, setTab] = useState<"notes" | "comptes" | "connexions">(isSys ? "connexions" : "notes");
  const [items, setItems] = useState<AuditEntry[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const load = async () => {
      setError("");
      try {
        const res = tab === "notes"
          ? await auditApi.notes(auth.accessToken)
          : tab === "comptes"
            ? await auditApi.comptes(auth.accessToken)
            : await auditApi.connexions(auth.accessToken);
        if (active) setItems(res.content || []);
      } catch {
        if (active) setError("Impossible de charger le journal d'audit.");
      }
    };
    load();
    return () => { active = false; };
  }, [auth.accessToken, tab]);

  return (
    <div style={{ display: "grid", gap: 20 }}>
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Administration</p>
          <h1>Journal d&apos;audit</h1>
          <p className="muted">Consultation en lecture seule. Les entrées ne sont ni modifiables ni supprimables.</p>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button type="button" className={tab === "notes" ? "btn-primary" : "btn-secondary"} onClick={() => setTab("notes")}>Notes</button>
        {isSys && <button type="button" className={tab === "comptes" ? "btn-primary" : "btn-secondary"} onClick={() => setTab("comptes")}>Comptes</button>}
        {isSys && <button type="button" className={tab === "connexions" ? "btn-primary" : "btn-secondary"} onClick={() => setTab("connexions")}>Connexions</button>}
      </div>

      {error && <div className="form-error">{error}</div>}

      <div className="dash-card" style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ textAlign: "left", borderBottom: "1px solid rgba(255,255,255,.15)" }}>
              <th style={{ padding: "10px 8px" }}>Date</th>
              <th style={{ padding: "10px 8px" }}>Acteur</th>
              <th style={{ padding: "10px 8px" }}>Action</th>
              <th style={{ padding: "10px 8px" }}>Cible</th>
              <th style={{ padding: "10px 8px" }}>Résultat</th>
              <th style={{ padding: "10px 8px" }}>Détails</th>
            </tr>
          </thead>
          <tbody>
            {items.map((a) => (
              <tr key={a.id} style={{ borderBottom: "1px solid rgba(255,255,255,.07)" }}>
                <td style={{ padding: "10px 8px" }}>{new Date(a.occurredAt).toLocaleString("fr-FR")}</td>
                <td style={{ padding: "10px 8px" }}>{a.actorUsername || "—"}{a.actorRole ? ` (${a.actorRole})` : ""}</td>
                <td style={{ padding: "10px 8px" }}>{a.action}</td>
                <td style={{ padding: "10px 8px" }}>{a.targetType || "—"}{a.targetId ? ` / ${a.targetId}` : ""}</td>
                <td style={{ padding: "10px 8px" }}>{a.outcome}</td>
                <td style={{ padding: "10px 8px" }}>{a.details || "—"}</td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan={6} style={{ padding: "12px 8px" }} className="muted">Aucune entrée.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
