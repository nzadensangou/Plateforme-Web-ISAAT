"use client";

import { useEffect, useState } from "react";
import { publicApi, type Opportunite } from "@/lib/api";
import { useI18n } from "@/components/language-provider";

export function OpportunitesList() {
  const { locale } = useI18n();
  const fr = locale === "fr";
  const [type, setType] = useState<"TOUS" | "STAGE" | "EMPLOI">("TOUS");
  const [items, setItems] = useState<Opportunite[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    publicApi.opportunites(type === "TOUS" ? undefined : type)
      .then((data) => { if (active) { setItems(data); setError(false); } })
      .catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [type]);

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {(["TOUS", "STAGE", "EMPLOI"] as const).map((value) => (
          <button key={value} type="button" className={type === value ? "btn-primary" : "btn-secondary"} onClick={() => setType(value)}>
            {value === "TOUS" ? (fr ? "Toutes" : "All") : value === "STAGE" ? (fr ? "Stages" : "Internships") : (fr ? "Emplois" : "Jobs")}
          </button>
        ))}
      </div>
      {error && <div className="form-error">{fr ? "Impossible de charger les opportunités." : "Unable to load opportunities."}</div>}
      {!error && items.length === 0 && <div className="dash-card"><p className="muted">{fr ? "Aucune opportunité disponible." : "No opportunities available."}</p></div>}
      <div className="dashboard-grid">
        {items.map((o) => (
          <article className="dash-card" key={o.id}>
            <p className="eyebrow">{o.type === "STAGE" ? (fr ? "Stage" : "Internship") : (fr ? "Emploi" : "Job")} · {o.entreprise}</p>
            <h2 style={{ margin: 0 }}>{fr ? o.titreFr : (o.titreEn || o.titreFr)}</h2>
            <p className="muted">{fr ? o.descriptionFr : (o.descriptionEn || o.descriptionFr)}</p>
            <p className="muted">
              {o.lieu || (fr ? "Lieu non précisé" : "Location not specified")}
              {o.dateLimite ? ` · ${fr ? "Candidature jusqu'au" : "Apply until"} ${o.dateLimite}` : ""}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
