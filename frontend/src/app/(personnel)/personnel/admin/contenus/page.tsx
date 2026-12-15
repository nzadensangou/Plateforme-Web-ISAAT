"use client";

import { FormEvent, useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { RequireAuth } from "@/components/require-auth";
import { SpaceShell } from "@/components/space-shell";
import { useI18n } from "@/components/language-provider";
import {
  adminApi,
  adminPublicApi,
  type AdminAnnonce,
  type AdminConcours,
  type AdminContact,
  type AdminFaq,
  type AdminResultat,
  type AdminRevision,
  type FiliereAdmin,
} from "@/lib/api";

export default function AdminPublicContentPage() {
  const { t } = useI18n();
  return (
    <RequireAuth allowed={["ADMINISTRATION", "ADMIN_SYS"]}>
      {(auth) => (
        <SpaceShell title={t.spaces.staff} auth={auth}>
          <AdminContentInner token={auth.accessToken} />
        </SpaceShell>
      )}
    </RequireAuth>
  );
}

type Notice = { kind: "ok" | "error"; text: string } | null;

function AdminContentInner({ token }: { token: string }) {
  const [annonces, setAnnonces] = useState<AdminAnnonce[]>([]);
  const [faqs, setFaqs] = useState<AdminFaq[]>([]);
  const [concours, setConcours] = useState<AdminConcours[]>([]);
  const [contacts, setContacts] = useState<AdminContact[]>([]);
  const [filieres, setFilieres] = useState<FiliereAdmin[]>([]);
  const [resultats, setResultats] = useState<AdminResultat[]>([]);
  const [selectedConcours, setSelectedConcours] = useState("");
  const [notice, setNotice] = useState<Notice>(null);
  const [selectedAnnonce, setSelectedAnnonce] = useState<AdminAnnonce | null>(null);
  const [annonceRevisions, setAnnonceRevisions] = useState<AdminRevision[]>([]);
  const [selectedFaq, setSelectedFaq] = useState<AdminFaq | null>(null);
  const [faqRevisions, setFaqRevisions] = useState<AdminRevision[]>([]);

  const [annonceForm, setAnnonceForm] = useState({ titreFr: "", titreEn: "", contenuFr: "", contenuEn: "", audience: "PUBLIC", urgent: false });
  const [faqForm, setFaqForm] = useState({ questionFr: "", questionEn: "", reponseFr: "", reponseEn: "", categorie: "", ordreAffichage: "0" });
  const [concoursForm, setConcoursForm] = useState({ annee: "2026", filiereId: "", titreFr: "", titreEn: "", descriptionFr: "", descriptionEn: "", dateLimite: "", dateConcours: "", centres: "", fraisInscription: "", dossierRequis: "" });
  const [resultatForm, setResultatForm] = useState({ nom: "", prenom: "", filiereId: "", statut: "ADMIS" });

  function ok(text: string) { setNotice({ kind: "ok", text }); }
  function fail(text: string) { setNotice({ kind: "error", text }); }

  async function loadResults(id: string) {
    if (!id) { setResultats([]); return; }
    setResultats(await adminPublicApi.resultats(token, id));
  }

  async function load() {
    const [a, q, c, m, f] = await Promise.all([
      adminPublicApi.annonces(token),
      adminPublicApi.faq(token),
      adminPublicApi.concours(token),
      adminPublicApi.contacts(token),
      adminApi.filieres(token),
    ]);
    setAnnonces(a); setFaqs(q); setConcours(c); setContacts(m); setFilieres(f);
    setSelectedConcours((current) => current || c[0]?.id || "");
    setConcoursForm((v) => ({ ...v, filiereId: v.filiereId || f[0]?.id || "" }));
    setResultatForm((v) => ({ ...v, filiereId: v.filiereId || f[0]?.id || "" }));
    if (selectedAnnonce) { const fresh = a.find(x => x.id === selectedAnnonce.id) || null; setSelectedAnnonce(fresh); }
    if (selectedFaq) { const fresh = q.find(x => x.id === selectedFaq.id) || null; setSelectedFaq(fresh); }
  }

  useEffect(() => {
    let active = true;
    Promise.all([adminPublicApi.annonces(token), adminPublicApi.faq(token), adminPublicApi.concours(token), adminPublicApi.contacts(token), adminApi.filieres(token)])
      .then(([a, q, c, m, f]) => {
        if (!active) return;
        setAnnonces(a); setFaqs(q); setConcours(c); setContacts(m); setFilieres(f);
        setSelectedConcours((cur) => cur || c[0]?.id || "");
        setConcoursForm((v) => ({ ...v, filiereId: v.filiereId || f[0]?.id || "" }));
        setResultatForm((v) => ({ ...v, filiereId: v.filiereId || f[0]?.id || "" }));
      })
      .catch(() => { if (active) setNotice({ kind: "error", text: "Impossible de charger les contenus." }); });
    return () => { active = false; };
  }, [token]);
  useEffect(() => {
    if (!selectedConcours) return;
    let active = true;
    adminPublicApi.resultats(token, selectedConcours).then((d) => { if (active) setResultats(d); }).catch(() => { if (active) setResultats([]); });
    return () => { active = false; };
  }, [selectedConcours, token]);
  useEffect(() => {
    if (!selectedAnnonce) return;
    let active = true;
    adminPublicApi.annonceRevisions(token, selectedAnnonce.id).then((d) => { if (active) setAnnonceRevisions(d); }).catch(() => { if (active) setAnnonceRevisions([]); });
    return () => { active = false; };
  }, [selectedAnnonce, token]);
  useEffect(() => {
    if (!selectedFaq) return;
    let active = true;
    adminPublicApi.faqRevisions(token, selectedFaq.id).then((d) => { if (active) setFaqRevisions(d); }).catch(() => { if (active) setFaqRevisions([]); });
    return () => { active = false; };
  }, [selectedFaq, token]);

  async function run(action: () => Promise<void>, success: string, failure: string) {
    setNotice(null);
    try { await action(); ok(success); await load(); if (selectedConcours) await loadResults(selectedConcours); }
    catch { fail(failure); }
  }

  function pickAnnonce(a: AdminAnnonce) {
    setSelectedAnnonce(a);
    setAnnonceForm({ titreFr: a.titreFr, titreEn: a.titreEn || "", contenuFr: a.contenuFr, contenuEn: a.contenuEn || "", audience: a.audience || "PUBLIC", urgent: a.urgent });
  }
  function pickFaq(f: AdminFaq) {
    setSelectedFaq(f);
    setFaqForm({ questionFr: f.questionFr, questionEn: f.questionEn || "", reponseFr: f.reponseFr, reponseEn: f.reponseEn || "", categorie: f.categorie || "", ordreAffichage: String(f.ordreAffichage ?? 0) });
  }

  async function submitAnnonce(e: FormEvent) {
    e.preventDefault();
    await run(async () => {
      if (selectedAnnonce) {
        const saved = await adminPublicApi.updateAnnonce(token, selectedAnnonce.id, annonceForm);
        setSelectedAnnonce(saved);
      } else {
        const created = await adminPublicApi.createAnnonce(token, annonceForm);
        setSelectedAnnonce(created);
      }
    }, "Annonce enregistrée (brouillon).", "Erreur lors de l'enregistrement de l'annonce.");
  }

  async function submitFaq(e: FormEvent) {
    e.preventDefault();
    const payload = { ...faqForm, ordreAffichage: Number(faqForm.ordreAffichage || 0) };
    await run(async () => {
      if (selectedFaq) {
        const saved = await adminPublicApi.updateFaq(token, selectedFaq.id, payload);
        setSelectedFaq(saved);
      } else {
        const created = await adminPublicApi.createFaq(token, payload);
        setSelectedFaq(created);
      }
    }, "FAQ enregistrée.", "Erreur lors de l'enregistrement de la FAQ.");
  }

  async function submitConcours(e: FormEvent) {
    e.preventDefault();
    await run(async () => {
      const payload = { ...concoursForm, annee: Number(concoursForm.annee), filiereId: concoursForm.filiereId || null, dateLimite: concoursForm.dateLimite || null, dateConcours: concoursForm.dateConcours || null, fraisInscription: concoursForm.fraisInscription ? Number(concoursForm.fraisInscription) : null };
      const created = await adminPublicApi.createConcours(token, payload);
      setConcoursForm((v) => ({ ...v, titreFr: "", titreEn: "", descriptionFr: "", descriptionEn: "", centres: "", fraisInscription: "", dossierRequis: "" }));
      setSelectedConcours(created.id);
    }, "Concours créé.", "Erreur lors de la création du concours.");
  }

  async function submitResultat(e: FormEvent) {
    e.preventDefault();
    if (!selectedConcours) { fail("Sélectionnez un concours."); return; }
    await run(async () => {
      await adminPublicApi.addResultat(token, selectedConcours, { ...resultatForm, filiereId: resultatForm.filiereId || null });
      setResultatForm((v) => ({ ...v, nom: "", prenom: "" }));
    }, "Résultat ajouté.", "Erreur lors de l'ajout du résultat.");
  }

  async function updateContact(id: string, statut: string, noteInterne: string) {
    await run(async () => { await adminPublicApi.updateContact(token, id, { statut, noteInterne }); }, "Message mis à jour.", "Erreur lors de la mise à jour du message.");
  }

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <div>
        <p className="eyebrow">Administration</p>
        <h1 style={{ color: "var(--navy)", fontFamily: "Georgia, serif", fontSize: 38, fontWeight: 400, margin: 0 }}>Contenus publics</h1>
        <p className="muted">Annonces, FAQ, concours, résultats et messages reçus. Brouillon/publié + historique/restauration.</p>
        <p style={{ marginTop: 10, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link className="text-link" href="/personnel/admin">← Données de base</Link>
          <Link className="text-link" href="/personnel/admin/pages">Pages & documents →</Link>
        </p>
      </div>
      {notice && <div className={notice.kind === "ok" ? "form-info" : "form-error"}>{notice.text}</div>}

      <section className="dash-card">
        <h2>Annonces (versionnées)</h2>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "10px 0" }}>
          {annonces.map((a) => <button key={a.id} type="button" className={selectedAnnonce?.id===a.id?"btn-primary":"btn-secondary"} onClick={() => pickAnnonce(a)}>{a.titreFr} · {a.statut}</button>)}
          <button type="button" className="btn-secondary" onClick={() => { setSelectedAnnonce(null); setAnnonceForm({ titreFr: "", titreEn: "", contenuFr: "", contenuEn: "", audience: "PUBLIC", urgent: false }); }}>+ Nouvelle annonce</button>
        </div>
        <form onSubmit={submitAnnonce} style={formStyle}>
          <input aria-label="Titre français" placeholder="Titre FR" value={annonceForm.titreFr} onChange={(e) => setAnnonceForm({ ...annonceForm, titreFr: e.target.value })} required style={inp} />
          <input aria-label="Titre anglais" placeholder="Titre EN" value={annonceForm.titreEn} onChange={(e) => setAnnonceForm({ ...annonceForm, titreEn: e.target.value })} style={inp} />
          <input aria-label="Contenu français" placeholder="Contenu FR" value={annonceForm.contenuFr} onChange={(e) => setAnnonceForm({ ...annonceForm, contenuFr: e.target.value })} required style={inp} />
          <input aria-label="Contenu anglais" placeholder="Contenu EN" value={annonceForm.contenuEn} onChange={(e) => setAnnonceForm({ ...annonceForm, contenuEn: e.target.value })} style={inp} />
          <select aria-label="Audience" value={annonceForm.audience} onChange={(e) => setAnnonceForm({ ...annonceForm, audience: e.target.value })} style={inp}>
            <option value="PUBLIC">Public</option>
            <option value="ETUDIANT">Étudiant</option>
            <option value="PERSONNEL">Personnel</option>
          </select>
          <label style={{ display: "flex", alignItems: "center", gap: 8 }}><input type="checkbox" checked={annonceForm.urgent} onChange={(e) => setAnnonceForm({ ...annonceForm, urgent: e.target.checked })} />Urgente</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button className="button button-primary" type="submit">Enregistrer</button>
            {selectedAnnonce && <button className="button button-outline" type="button" onClick={() => run(async () => { const s = await adminPublicApi.publishAnnonce(token, selectedAnnonce.id); setSelectedAnnonce(s); }, "Annonce publiée.", "Erreur publication.")}>Publier</button>}
            {selectedAnnonce && <button className="button button-outline" type="button" onClick={() => run(async () => { const s = await adminPublicApi.draftAnnonce(token, selectedAnnonce.id); setSelectedAnnonce(s); }, "Annonce en brouillon.", "Erreur brouillon.")}>Brouillon</button>}
          </div>
        </form>
        {selectedAnnonce && annonceRevisions.length > 0 && (
          <div style={{ marginTop: 10 }}>
            <h3>Historique</h3>
            <ul className="muted">{annonceRevisions.map(r => <li key={r.id} style={{ marginBottom: 8 }}>{new Date(r.creeLe).toLocaleString("fr-FR")} · {r.note || "révision"} · {r.statut} · {r.creePar || "—"} <button type="button" className="button button-outline" style={{ marginLeft: 8, minHeight: 30 }} onClick={() => run(async () => { const restored = await adminPublicApi.restoreAnnonceRevision(token, selectedAnnonce.id, r.id); setSelectedAnnonce(restored); pickAnnonce(restored); }, "Version restaurée.", "Erreur restauration.")}>Restaurer</button></li>)}</ul>
          </div>
        )}
      </section>

      <section className="dash-card">
        <h2>FAQ (versionnée)</h2>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "10px 0" }}>
          {faqs.map((f) => <button key={f.id} type="button" className={selectedFaq?.id===f.id?"btn-primary":"btn-secondary"} onClick={() => pickFaq(f)}>{f.questionFr.slice(0, 40)} · {f.publie ? "PUBLIÉ" : "BROUILLON"}</button>)}
          <button type="button" className="btn-secondary" onClick={() => { setSelectedFaq(null); setFaqForm({ questionFr: "", questionEn: "", reponseFr: "", reponseEn: "", categorie: "", ordreAffichage: "0" }); }}>+ Nouvelle FAQ</button>
        </div>
        <form onSubmit={submitFaq} style={formStyle}>
          <input aria-label="Question FR" placeholder="Question FR" value={faqForm.questionFr} onChange={(e) => setFaqForm({ ...faqForm, questionFr: e.target.value })} required style={inp} />
          <input aria-label="Question EN" placeholder="Question EN" value={faqForm.questionEn} onChange={(e) => setFaqForm({ ...faqForm, questionEn: e.target.value })} style={inp} />
          <input aria-label="Réponse FR" placeholder="Réponse FR" value={faqForm.reponseFr} onChange={(e) => setFaqForm({ ...faqForm, reponseFr: e.target.value })} required style={inp} />
          <input aria-label="Réponse EN" placeholder="Réponse EN" value={faqForm.reponseEn} onChange={(e) => setFaqForm({ ...faqForm, reponseEn: e.target.value })} style={inp} />
          <input aria-label="Catégorie" placeholder="Catégorie" value={faqForm.categorie} onChange={(e) => setFaqForm({ ...faqForm, categorie: e.target.value })} style={inp} />
          <input aria-label="Ordre" placeholder="Ordre" type="number" value={faqForm.ordreAffichage} onChange={(e) => setFaqForm({ ...faqForm, ordreAffichage: e.target.value })} style={inp} />
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button className="button button-primary" type="submit">Enregistrer</button>
            {selectedFaq && <button className="button button-outline" type="button" onClick={() => run(async () => { const s = await adminPublicApi.publishFaq(token, selectedFaq.id); setSelectedFaq(s); }, "FAQ publiée.", "Erreur publication.")}>Publier</button>}
            {selectedFaq && <button className="button button-outline" type="button" onClick={() => run(async () => { const s = await adminPublicApi.draftFaq(token, selectedFaq.id); setSelectedFaq(s); }, "FAQ en brouillon.", "Erreur brouillon.")}>Brouillon</button>}
          </div>
        </form>
        {selectedFaq && faqRevisions.length > 0 && (
          <div style={{ marginTop: 10 }}>
            <h3>Historique</h3>
            <ul className="muted">{faqRevisions.map(r => <li key={r.id} style={{ marginBottom: 8 }}>{new Date(r.creeLe).toLocaleString("fr-FR")} · {r.note || "révision"} · {r.statut} · {r.creePar || "—"} <button type="button" className="button button-outline" style={{ marginLeft: 8, minHeight: 30 }} onClick={() => run(async () => { const restored = await adminPublicApi.restoreFaqRevision(token, selectedFaq.id, r.id); setSelectedFaq(restored); pickFaq(restored); }, "Version restaurée.", "Erreur restauration.")}>Restaurer</button></li>)}</ul>
          </div>
        )}
      </section>

      <section className="dash-card">
        <h2>Concours</h2>
        <form onSubmit={submitConcours} style={formStyle}>
          <input aria-label="Année" placeholder="Année" type="number" value={concoursForm.annee} onChange={(e) => setConcoursForm({ ...concoursForm, annee: e.target.value })} required style={inp} />
          <select aria-label="Filière du concours" value={concoursForm.filiereId} onChange={(e) => setConcoursForm({ ...concoursForm, filiereId: e.target.value })} style={inp}>
            <option value="">Toutes les filières</option>
            {filieres.map((f) => <option key={f.id} value={f.id}>{f.nom}</option>)}
          </select>
          <input aria-label="Titre français du concours" placeholder="Titre FR" value={concoursForm.titreFr} onChange={(e) => setConcoursForm({ ...concoursForm, titreFr: e.target.value })} required style={inp} />
          <input aria-label="Titre anglais du concours" placeholder="Titre EN" value={concoursForm.titreEn} onChange={(e) => setConcoursForm({ ...concoursForm, titreEn: e.target.value })} style={inp} />
          <input aria-label="Date limite" placeholder="Date limite" type="date" value={concoursForm.dateLimite} onChange={(e) => setConcoursForm({ ...concoursForm, dateLimite: e.target.value })} style={inp} />
          <input aria-label="Date du concours" placeholder="Date du concours" type="date" value={concoursForm.dateConcours} onChange={(e) => setConcoursForm({ ...concoursForm, dateConcours: e.target.value })} style={inp} />
          <input aria-label="Centres" placeholder="Centres" value={concoursForm.centres} onChange={(e) => setConcoursForm({ ...concoursForm, centres: e.target.value })} style={inp} />
          <input aria-label="Frais d'inscription" placeholder="Frais inscription" type="number" min="0" step="0.01" value={concoursForm.fraisInscription} onChange={(e) => setConcoursForm({ ...concoursForm, fraisInscription: e.target.value })} style={inp} />
          <input aria-label="Dossier requis" placeholder="Dossier requis" value={concoursForm.dossierRequis} onChange={(e) => setConcoursForm({ ...concoursForm, dossierRequis: e.target.value })} style={inp} />
          <button className="button button-primary" type="submit">Créer</button>
        </form>
        <ul className="muted">{concours.map((c) => <li key={c.id} style={{ marginBottom: 8 }}>{c.annee} · {c.titreFr} · {c.statut}{c.statut !== "PUBLIE" && <button className="button button-outline" type="button" style={{ marginLeft: 8, minHeight: 30 }} onClick={() => run(async () => { await adminPublicApi.publishConcours(token, c.id); }, "Concours publié.", "Erreur lors de la publication.")}>Publier</button>}</li>)}</ul>
      </section>

      <section className="dash-card">
        <h2>Résultats de concours</h2>
        <div style={{ display: "grid", gap: 10, margin: "12px 0" }}>
          <select aria-label="Concours" value={selectedConcours} onChange={(e) => setSelectedConcours(e.target.value)} style={inp}>
            <option value="">Choisir un concours</option>
            {concours.map((c) => <option key={c.id} value={c.id}>{c.annee} · {c.titreFr}</option>)}
          </select>
        </div>
        <form onSubmit={submitResultat} style={formStyle}>
          <input aria-label="Nom" placeholder="Nom" value={resultatForm.nom} onChange={(e) => setResultatForm({ ...resultatForm, nom: e.target.value })} required style={inp} />
          <input aria-label="Prénom" placeholder="Prénom" value={resultatForm.prenom} onChange={(e) => setResultatForm({ ...resultatForm, prenom: e.target.value })} required style={inp} />
          <select aria-label="Filière du résultat" value={resultatForm.filiereId} onChange={(e) => setResultatForm({ ...resultatForm, filiereId: e.target.value })} style={inp}>
            <option value="">Aucune filière</option>
            {filieres.map((f) => <option key={f.id} value={f.id}>{f.nom}</option>)}
          </select>
          <select aria-label="Statut du résultat" value={resultatForm.statut} onChange={(e) => setResultatForm({ ...resultatForm, statut: e.target.value })} style={inp}>
            <option value="ADMIS">Admis</option>
            <option value="LISTE_ATTENTE">Liste d&apos;attente</option>
          </select>
          <button className="button button-primary" type="submit">Ajouter</button>
        </form>
        <ul className="muted">{resultats.map((r) => <li key={r.id}>{r.nom} {r.prenom} · {r.filiereNom || "—"} · {r.statut}</li>)}</ul>
      </section>

      <section className="dash-card">
        <h2>Messages de contact</h2>
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 14 }}>
          {contacts.map((c) => (
            <li key={c.id} style={{ borderBottom: "1px solid #e6e9e5", paddingBottom: 12 }}>
              <p style={{ margin: 0 }}><strong>{c.nom}</strong> · {c.email} · {c.sujet}</p>
              <p className="muted" style={{ margin: "6px 0" }}>{c.message}</p>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <select aria-label={`Statut du message de ${c.nom}`} defaultValue={c.statut} onChange={(e) => updateContact(c.id, e.target.value, c.noteInterne ?? "")} style={inp}>
                  <option value="NOUVEAU">Nouveau</option>
                  <option value="EN_COURS">En cours</option>
                  <option value="TRAITE">Traité</option>
                </select>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const formStyle: CSSProperties = { display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", margin: "12px 0" };
const inp: CSSProperties = { minHeight: 44, padding: "0 10px", border: "1px solid #b9c3c4", font: "inherit", width: "100%" };
