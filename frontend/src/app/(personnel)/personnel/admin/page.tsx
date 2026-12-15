"use client";

import { FormEvent, useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { RequireAuth } from "@/components/require-auth";
import { SpaceShell } from "@/components/space-shell";
import {
  adminApi,
  type Affectation,
  type CsvPreview,
  type Departement,
  type FiliereAdmin,
  type Matiere,
  type PersonnelAccount,
  type Salle,
  type Student,
} from "@/lib/api";
import { useI18n } from "@/components/language-provider";

export default function AdminDataPage() {
  const { t } = useI18n();
  return (
    <RequireAuth allowed={["ADMINISTRATION", "ADMIN_SYS"]}>
      {(auth) => (
        <SpaceShell title={t.spaces.staff} auth={auth}>
          <AdminInner token={auth.accessToken} />
        </SpaceShell>
      )}
    </RequireAuth>
  );
}

type Notice = { kind: "ok" | "error"; text: string } | null;

function AdminInner({ token }: { token: string }) {
  const [deps, setDeps] = useState<Departement[]>([]);
  const [filieres, setFilieres] = useState<FiliereAdmin[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [matieres, setMatieres] = useState<Matiere[]>([]);
  const [salles, setSalles] = useState<Salle[]>([]);
  const [affectations, setAffectations] = useState<Affectation[]>([]);
  const [personnel, setPersonnel] = useState<PersonnelAccount[]>([]);
  const [notice, setNotice] = useState<Notice>(null);

  const [depForm, setDepForm] = useState({ code: "", nom: "", description: "" });
  const [filForm, setFilForm] = useState({ code: "", nom: "", niveau: "Licence", departementId: "", description: "", objectifs: "", debouches: "", duree: "" });
  const [stuForm, setStuForm] = useState({ matricule: "", nom: "", prenom: "", filiereId: "", niveau: "L1", email: "", temporaryPassword: "" });
  const [matForm, setMatForm] = useState({ code: "", nom: "", coefficient: "1", semestre: "", filiereId: "", archivee: false });
  const [salForm, setSalForm] = useState({ code: "", nom: "", capacite: "", batiment: "" });
  const [affForm, setAffForm] = useState({ enseignantUserId: "", matiereId: "", filiereId: "", niveau: "L1", anneeAcademique: "2026-2027" });

  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [defaultPassword, setDefaultPassword] = useState("");
  const [preview, setPreview] = useState<CsvPreview | null>(null);

  function ok(text: string) { setNotice({ kind: "ok", text }); }
  function fail(text: string) { setNotice({ kind: "error", text }); }

  async function load() {
    const [d, f, s, m, sa, a, p] = await Promise.all([
      adminApi.departements(token),
      adminApi.filieres(token),
      adminApi.students(token),
      adminApi.matieres(token),
      adminApi.salles(token),
      adminApi.affectations(token),
      adminApi.personnel(token),
    ]);
    setDeps(d);
    setFilieres(f);
    setStudents(s);
    setMatieres(m);
    setSalles(sa);
    setAffectations(a);
    setPersonnel(p);
    setFilForm((v) => ({ ...v, departementId: v.departementId || d[0]?.id || "" }));
    setStuForm((v) => ({ ...v, filiereId: v.filiereId || f[0]?.id || "" }));
    setMatForm((v) => ({ ...v, filiereId: v.filiereId || f[0]?.id || "" }));
    setAffForm((v) => ({
      ...v,
      filiereId: v.filiereId || f[0]?.id || "",
      matiereId: v.matiereId || m[0]?.id || "",
      enseignantUserId: v.enseignantUserId || p.find((person) => person.role === "ENSEIGNANT")?.id || "",
    }));
  }

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [d, f, s, m, sa, a, p] = await Promise.all([
          adminApi.departements(token),
          adminApi.filieres(token),
          adminApi.students(token),
          adminApi.matieres(token),
          adminApi.salles(token),
          adminApi.affectations(token),
          adminApi.personnel(token),
        ]);
        if (!active) return;
        setDeps(d);
        setFilieres(f);
        setStudents(s);
        setMatieres(m);
        setSalles(sa);
        setAffectations(a);
        setPersonnel(p);
        setFilForm((v) => ({ ...v, departementId: v.departementId || d[0]?.id || "" }));
        setStuForm((v) => ({ ...v, filiereId: v.filiereId || f[0]?.id || "" }));
        setMatForm((v) => ({ ...v, filiereId: v.filiereId || f[0]?.id || "" }));
        setAffForm((v) => ({
          ...v,
          filiereId: v.filiereId || f[0]?.id || "",
          matiereId: v.matiereId || m[0]?.id || "",
          enseignantUserId: v.enseignantUserId || p.find((person) => person.role === "ENSEIGNANT")?.id || "",
        }));
      } catch {
        if (active) setNotice({ kind: "error", text: "Impossible de charger les données (vérifiez vos droits)." });
      }
    })();
    return () => { active = false; };
  }, [token]);

  async function run(action: () => Promise<void>, success: string, failure: string) {
    setNotice(null);
    try {
      await action();
      ok(success);
      await load();
    } catch {
      fail(failure);
    }
  }

  async function submitDep(e: FormEvent) {
    e.preventDefault();
    await run(async () => {
      await adminApi.createDepartement(token, depForm);
      setDepForm({ code: "", nom: "", description: "" });
    }, "Département créé.", "Erreur lors de la création du département.");
  }

  async function submitFil(e: FormEvent) {
    e.preventDefault();
    await run(async () => {
      await adminApi.createFiliere(token, filForm);
      setFilForm((v) => ({ ...v, code: "", nom: "", description: "", objectifs: "", debouches: "", duree: "" }));
    }, "Filière créée.", "Erreur lors de la création de la filière.");
  }

  async function submitStu(e: FormEvent) {
    e.preventDefault();
    await run(async () => {
      await adminApi.createStudent(token, stuForm);
      setStuForm((v) => ({ ...v, matricule: "", nom: "", prenom: "", email: "", temporaryPassword: "" }));
    }, "Étudiant créé.", "Erreur lors de la création de l'étudiant.");
  }

  async function submitMat(e: FormEvent) {
    e.preventDefault();
    await run(async () => {
      await adminApi.createMatiere(token, { ...matForm, coefficient: Number(matForm.coefficient) });
      setMatForm((v) => ({ ...v, code: "", nom: "", semestre: "" }));
    }, "Matière créée.", "Erreur lors de la création de la matière.");
  }

  async function submitSal(e: FormEvent) {
    e.preventDefault();
    await run(async () => {
      await adminApi.createSalle(token, { ...salForm, capacite: salForm.capacite ? Number(salForm.capacite) : null });
      setSalForm({ code: "", nom: "", capacite: "", batiment: "" });
    }, "Salle créée.", "Erreur lors de la création de la salle.");
  }

  async function submitAff(e: FormEvent) {
    e.preventDefault();
    await run(async () => {
      await adminApi.createAffectation(token, affForm);
    }, "Affectation créée.", "Erreur lors de la création de l'affectation.");
  }

  async function previewImport() {
    if (!csvFile) { fail("Sélectionnez un fichier CSV."); return; }
    setNotice(null);
    try { setPreview(await adminApi.previewStudentsImport(token, csvFile)); }
    catch { fail("Impossible de lire l'aperçu du CSV."); }
  }

  async function importCsv() {
    if (!csvFile) { fail("Sélectionnez un fichier CSV."); return; }
    await run(async () => {
      const result = await adminApi.importStudents(token, csvFile, defaultPassword);
      setDefaultPassword("");
      setPreview(null);
      if (result.errors.length) fail(`${result.imported} étudiant(s) importé(s), ${result.errors.length} erreur(s).`);
      else ok(`${result.imported} étudiant(s) importé(s).`);
    }, "Import terminé.", "Erreur lors de l'import.");
  }

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <div>
        <p className="eyebrow">Administration</p>
        <h1 style={{ color: "var(--navy)", fontFamily: "Georgia, serif", fontSize: 38, fontWeight: 400, margin: 0 }}>Données de base</h1>
        <p className="muted">Départements, filières, matières, salles, étudiants et affectations.</p>
        <p style={{ marginTop: 10 }}>
          <Link className="text-link" href="/personnel/admin/contenus">Gérer les contenus publics <span aria-hidden="true">→</span></Link>
        </p>
        <p style={{ marginTop: 6 }}>
          <Link className="text-link" href="/personnel/admin/pages">Pages du site & documents (FR/EN, versions) <span aria-hidden="true">→</span></Link>
        </p>
      </div>
      {notice && <div className={notice.kind === "ok" ? "form-info" : "form-error"}>{notice.text}</div>}

      <section className="dash-card">
        <h2>Départements</h2>
        <form onSubmit={submitDep} style={formStyle}>
          <input aria-label="Code du département" placeholder="Code" value={depForm.code} onChange={(e) => setDepForm({ ...depForm, code: e.target.value })} required style={inp} />
          <input aria-label="Nom du département" placeholder="Nom" value={depForm.nom} onChange={(e) => setDepForm({ ...depForm, nom: e.target.value })} required style={inp} />
          <input aria-label="Description du département" placeholder="Description" value={depForm.description} onChange={(e) => setDepForm({ ...depForm, description: e.target.value })} style={inp} />
          <button className="button button-primary" type="submit">Ajouter</button>
        </form>
        <ul className="muted">{deps.map((d) => <li key={d.id}>{d.code} — {d.nom}</li>)}</ul>
      </section>

      <section className="dash-card">
        <h2>Filières</h2>
        <form onSubmit={submitFil} style={formStyle}>
          <input aria-label="Code de la filière" placeholder="Code" value={filForm.code} onChange={(e) => setFilForm({ ...filForm, code: e.target.value })} required style={inp} />
          <input aria-label="Nom de la filière" placeholder="Nom" value={filForm.nom} onChange={(e) => setFilForm({ ...filForm, nom: e.target.value })} required style={inp} />
          <input aria-label="Niveau de la filière" placeholder="Niveau" value={filForm.niveau} onChange={(e) => setFilForm({ ...filForm, niveau: e.target.value })} required style={inp} />
          <select aria-label="Département" value={filForm.departementId} onChange={(e) => setFilForm({ ...filForm, departementId: e.target.value })} style={inp} required>
            <option value="">Département</option>
            {deps.map((d) => <option key={d.id} value={d.id}>{d.nom}</option>)}
          </select>
          <input aria-label="Description de la filière" placeholder="Description" value={filForm.description} onChange={(e) => setFilForm({ ...filForm, description: e.target.value })} style={inp} />
          <input aria-label="Objectifs" placeholder="Objectifs" value={filForm.objectifs} onChange={(e) => setFilForm({ ...filForm, objectifs: e.target.value })} style={inp} />
          <input aria-label="Débouchés" placeholder="Débouchés" value={filForm.debouches} onChange={(e) => setFilForm({ ...filForm, debouches: e.target.value })} style={inp} />
          <input aria-label="Durée" placeholder="Durée" value={filForm.duree} onChange={(e) => setFilForm({ ...filForm, duree: e.target.value })} style={inp} />
          <button className="button button-primary" type="submit">Ajouter</button>
        </form>
        <ul className="muted">{filieres.map((f) => <li key={f.id}>{f.code} — {f.nom} ({f.niveau}, {f.departementNom})</li>)}</ul>
      </section>

      <section className="dash-card">
        <h2>Matières</h2>
        <form onSubmit={submitMat} style={formStyle}>
          <input aria-label="Code de la matière" placeholder="Code" value={matForm.code} onChange={(e) => setMatForm({ ...matForm, code: e.target.value })} required style={inp} />
          <input aria-label="Nom de la matière" placeholder="Nom" value={matForm.nom} onChange={(e) => setMatForm({ ...matForm, nom: e.target.value })} required style={inp} />
          <input aria-label="Coefficient" placeholder="Coefficient" type="number" min="0.25" step="0.25" value={matForm.coefficient} onChange={(e) => setMatForm({ ...matForm, coefficient: e.target.value })} required style={inp} />
          <input aria-label="Semestre" placeholder="Semestre" value={matForm.semestre} onChange={(e) => setMatForm({ ...matForm, semestre: e.target.value })} style={inp} />
          <select aria-label="Filière de la matière" value={matForm.filiereId} onChange={(e) => setMatForm({ ...matForm, filiereId: e.target.value })} style={inp} required>
            <option value="">Filière</option>
            {filieres.map((f) => <option key={f.id} value={f.id}>{f.nom}</option>)}
          </select>
          <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input type="checkbox" checked={matForm.archivee} onChange={(e) => setMatForm({ ...matForm, archivee: e.target.checked })} />
            Archivée
          </label>
          <button className="button button-primary" type="submit">Ajouter</button>
        </form>
        <ul className="muted">{matieres.map((m) => <li key={m.id}>{m.code} — {m.nom} ({m.coefficient}, {m.filiereNom})</li>)}</ul>
      </section>

      <section className="dash-card">
        <h2>Salles</h2>
        <form onSubmit={submitSal} style={formStyle}>
          <input aria-label="Code de la salle" placeholder="Code" value={salForm.code} onChange={(e) => setSalForm({ ...salForm, code: e.target.value })} required style={inp} />
          <input aria-label="Nom de la salle" placeholder="Nom" value={salForm.nom} onChange={(e) => setSalForm({ ...salForm, nom: e.target.value })} required style={inp} />
          <input aria-label="Capacité" placeholder="Capacité" type="number" min="1" value={salForm.capacite} onChange={(e) => setSalForm({ ...salForm, capacite: e.target.value })} style={inp} />
          <input aria-label="Bâtiment" placeholder="Bâtiment" value={salForm.batiment} onChange={(e) => setSalForm({ ...salForm, batiment: e.target.value })} style={inp} />
          <button className="button button-primary" type="submit">Ajouter</button>
        </form>
        <ul className="muted">{salles.map((s) => <li key={s.id}>{s.code} — {s.nom}{s.capacite ? ` (${s.capacite} places)` : ""}</li>)}</ul>
      </section>

      <section className="dash-card">
        <h2>Étudiants</h2>
        <form onSubmit={submitStu} style={formStyle}>
          <input aria-label="Matricule" placeholder="Matricule" value={stuForm.matricule} onChange={(e) => setStuForm({ ...stuForm, matricule: e.target.value })} required style={inp} />
          <input aria-label="Nom de l'étudiant" placeholder="Nom" value={stuForm.nom} onChange={(e) => setStuForm({ ...stuForm, nom: e.target.value })} required style={inp} />
          <input aria-label="Prénom de l'étudiant" placeholder="Prénom" value={stuForm.prenom} onChange={(e) => setStuForm({ ...stuForm, prenom: e.target.value })} required style={inp} />
          <select aria-label="Filière de l'étudiant" value={stuForm.filiereId} onChange={(e) => setStuForm({ ...stuForm, filiereId: e.target.value })} style={inp} required>
            <option value="">Filière</option>
            {filieres.map((f) => <option key={f.id} value={f.id}>{f.nom}</option>)}
          </select>
          <input aria-label="Niveau de l'étudiant" placeholder="Niveau" value={stuForm.niveau} onChange={(e) => setStuForm({ ...stuForm, niveau: e.target.value })} required style={inp} />
          <input aria-label="Email de l'étudiant" placeholder="Email (optionnel)" value={stuForm.email} onChange={(e) => setStuForm({ ...stuForm, email: e.target.value })} style={inp} />
          <input aria-label="Mot de passe provisoire" placeholder="Mot de passe provisoire" value={stuForm.temporaryPassword} onChange={(e) => setStuForm({ ...stuForm, temporaryPassword: e.target.value })} required minLength={10} style={inp} />
          <button className="button button-primary" type="submit">Créer</button>
        </form>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead><tr style={{ textAlign: "left", borderBottom: "1px solid #e6e9e5" }}>
              <th style={{ padding: 8 }}>Matricule</th><th style={{ padding: 8 }}>Nom</th><th style={{ padding: 8 }}>Filière</th><th style={{ padding: 8 }}>Niveau</th><th style={{ padding: 8 }}>Statut</th>
            </tr></thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id} style={{ borderBottom: "1px solid #f0f2ef" }}>
                  <td style={{ padding: 8 }}>{s.matricule}</td><td style={{ padding: 8 }}>{s.nom} {s.prenom}</td><td style={{ padding: 8 }}>{s.filiereNom}</td><td style={{ padding: 8 }}>{s.niveau}</td>
                  <td style={{ padding: 8 }}>{s.mustChangePassword ? "Mdp provisoire" : "Actif"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="dash-card">
        <h2>Import CSV étudiants</h2>
        <p className="muted">Colonnes requises : matricule ; nom ; prenom ; filiereCode ; niveau. Colonne facultative : email.</p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "12px 0", alignItems: "center" }}>
          <input aria-label="Fichier CSV" type="file" accept=".csv,text/csv" onChange={(e) => { setCsvFile(e.target.files?.[0] ?? null); setPreview(null); }} style={inp} />
          <input aria-label="Mot de passe provisoire pour l'import" placeholder="Mot de passe provisoire" value={defaultPassword} onChange={(e) => setDefaultPassword(e.target.value)} minLength={10} style={inp} />
          <button className="button button-outline" type="button" onClick={previewImport}>Prévisualiser</button>
          <button className="button button-primary" type="button" onClick={importCsv}>Importer</button>
        </div>
        {preview && (
          <div style={{ overflowX: "auto" }}>
            <p className="muted">{preview.rowCount} ligne(s) détectée(s).</p>
            {preview.errors.length > 0 && <div className="form-error">{preview.errors.join(" · ")}</div>}
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
              <thead><tr style={{ textAlign: "left" }}>{preview.headers.map((h) => <th key={h} style={{ padding: 8 }}>{h}</th>)}</tr></thead>
              <tbody>
                {preview.sampleRows.map((row, i) => (
                  <tr key={i}>{preview.headers.map((h) => <td key={h} style={{ padding: 8 }}>{row[h]}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="dash-card">
        <h2>Affectations</h2>
        <form onSubmit={submitAff} style={formStyle}>
          <select aria-label="Enseignant" value={affForm.enseignantUserId} onChange={(e) => setAffForm({ ...affForm, enseignantUserId: e.target.value })} style={inp} required>
            <option value="">Enseignant</option>
            {personnel.filter((p) => p.role === "ENSEIGNANT").map((p) => <option key={p.id} value={p.id}>{p.nom} {p.prenom}</option>)}
          </select>
          <select aria-label="Matière" value={affForm.matiereId} onChange={(e) => setAffForm({ ...affForm, matiereId: e.target.value })} style={inp} required>
            <option value="">Matière</option>
            {matieres.map((m) => <option key={m.id} value={m.id}>{m.nom}</option>)}
          </select>
          <select aria-label="Filière" value={affForm.filiereId} onChange={(e) => setAffForm({ ...affForm, filiereId: e.target.value })} style={inp} required>
            <option value="">Filière</option>
            {filieres.map((f) => <option key={f.id} value={f.id}>{f.nom}</option>)}
          </select>
          <input aria-label="Niveau" placeholder="Niveau" value={affForm.niveau} onChange={(e) => setAffForm({ ...affForm, niveau: e.target.value })} required style={inp} />
          <input aria-label="Année académique" placeholder="Année académique" value={affForm.anneeAcademique} onChange={(e) => setAffForm({ ...affForm, anneeAcademique: e.target.value })} required style={inp} />
          <button className="button button-primary" type="submit">Affecter</button>
        </form>
        <ul className="muted">{affectations.map((a) => <li key={a.id}>{a.enseignantNom} → {a.matiereNom} ({a.filiereNom}, {a.niveau}, {a.anneeAcademique})</li>)}</ul>
      </section>
    </div>
  );
}

const formStyle: CSSProperties = { display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", margin: "12px 0" };
const inp: CSSProperties = { minHeight: 44, padding: "0 10px", border: "1px solid #b9c3c4", font: "inherit", width: "100%" };
