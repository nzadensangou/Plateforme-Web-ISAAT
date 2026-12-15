"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RequireAuth } from "@/components/require-auth";
import { SpaceShell } from "@/components/space-shell";
import { contentAdminApi, type DocumentAdmin, type PageAdmin, type PageRevision } from "@/lib/api";
import type { AuthState } from "@/lib/auth";

export default function AdminPages() {
  return (
    <RequireAuth allowed={["ADMINISTRATION", "ADMIN_SYS"]}>
      {(auth) => <SpaceShell title="Contenu du site" auth={auth}><Inner auth={auth} /></SpaceShell>}
    </RequireAuth>
  );
}

function Inner({ auth }: { auth: AuthState }) {
  const token = auth.accessToken;
  const [pages, setPages] = useState<PageAdmin[]>([]);
  const [docs, setDocs] = useState<DocumentAdmin[]>([]);
  const [selected, setSelected] = useState<PageAdmin | null>(null);
  const [revisions, setRevisions] = useState<PageRevision[]>([]);
  const [msg, setMsg] = useState(""); const [err, setErr] = useState("");
  const [form, setForm] = useState({ slug: "", titreFr: "", titreEn: "", contenuFr: "", contenuEn: "" });
  const [docForm, setDocForm] = useState({ titreFr: "", titreEn: "", categorie: "", file: null as File | null });

  useEffect(() => {
    let active = true;
    Promise.all([contentAdminApi.pages(token), contentAdminApi.documents(token)])
      .then(([p, d]) => { if (active) { setPages(p); setDocs(d); } })
      .catch(() => { if (active) setErr("Chargement impossible."); });
    return () => { active = false; };
  }, [token]);
  useEffect(() => {
    if (!selected) return;
    let active = true;
    contentAdminApi.revisions(token, selected.id).then((r) => { if (active) setRevisions(r); }).catch(() => { if (active) setRevisions([]); });
    return () => { active = false; };
  }, [selected, token]);
  async function reload() {
    const [p, d] = await Promise.all([contentAdminApi.pages(token), contentAdminApi.documents(token)]);
    setPages(p); setDocs(d);
  }

  function pick(p: PageAdmin) { setSelected(p); setForm({ slug: p.slug, titreFr: p.titreFr, titreEn: p.titreEn || "", contenuFr: p.contenuFr, contenuEn: p.contenuEn || "" }); }
  async function run(fn: () => Promise<void>, ok: string) { setErr(""); setMsg(""); try { await fn(); setMsg(ok); await reload(); } catch { setErr("Action échouée."); } }

  return (
    <div style={{ display: "grid", gap: 20 }}>
      <div>
        <p className="eyebrow">Administration</p>
        <h1 style={{ color: "var(--navy)", fontFamily: "Georgia, serif", fontSize: 38, fontWeight: 400, margin: 0 }}>Pages & documents</h1>
        <p className="muted">Contenu vitrine bilingue (brouillon/publié), historique/restauration, documents téléchargeables.</p>
        <p style={{ marginTop: 10 }}><Link className="text-link" href="/personnel/admin/contenus">← Annonces/concours</Link></p>
      </div>
      {msg && <div className="form-info">{msg}</div>}
      {err && <div className="form-error">{err}</div>}

      <section className="dash-card">
        <h2>Pages du site</h2>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "10px 0" }}>
          {pages.map(p => <button key={p.id} type="button" className={selected?.id===p.id?"btn-primary":"btn-secondary"} onClick={() => pick(p)}>{p.slug} · {p.statut}</button>)}
          <button type="button" className="btn-secondary" onClick={() => { setSelected(null); setForm({ slug: "", titreFr: "", titreEn: "", contenuFr: "", contenuEn: "" }); }}>+ Nouvelle page</button>
        </div>
        <div style={{ display: "grid", gap: 10 }}>
          <input placeholder="slug (ex: ecole)" value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} disabled={!!selected} />
          <input placeholder="Titre FR" value={form.titreFr} onChange={e => setForm({ ...form, titreFr: e.target.value })} />
          <input placeholder="Titre EN" value={form.titreEn} onChange={e => setForm({ ...form, titreEn: e.target.value })} />
          <textarea placeholder="Contenu FR (texte, ## pour sous-titre)" value={form.contenuFr} onChange={e => setForm({ ...form, contenuFr: e.target.value })} rows={8} />
          <textarea placeholder="Contenu EN" value={form.contenuEn} onChange={e => setForm({ ...form, contenuEn: e.target.value })} rows={6} />
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button type="button" className="button button-primary" onClick={() => run(async () => { const saved = await contentAdminApi.savePage(token, form, selected?.id); setSelected(saved); }, "Page enregistrée (brouillon).")}>Enregistrer</button>
            {selected && <button type="button" className="button button-outline" onClick={() => run(async () => { setSelected(await contentAdminApi.publishPage(token, selected.id)); }, "Page publiée.")}>Publier</button>}
            {selected && <button type="button" className="button button-outline" onClick={() => run(async () => { setSelected(await contentAdminApi.draftPage(token, selected.id)); }, "Page remise en brouillon.")}>Brouillon</button>}
          </div>
        </div>
        {selected && revisions.length > 0 && (
          <div style={{ marginTop: 16 }}>
            <h3>Historique / restauration</h3>
            <ul className="muted">
              {revisions.map(r => (
                <li key={r.id} style={{ marginBottom: 8 }}>
                  {new Date(r.creeLe).toLocaleString("fr-FR")} · {r.note || "révision"} · {r.statut} · {r.creePar || "—"}
                  <button type="button" className="button button-outline" style={{ marginLeft: 8, minHeight: 30 }} onClick={() => run(async () => { const restored = await contentAdminApi.restoreRevision(token, selected.id, r.id); setSelected(restored); pick(restored); }, "Version restaurée.")}>Restaurer</button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="dash-card">
        <h2>Documents téléchargeables</h2>
        <div style={{ display: "grid", gap: 10, maxWidth: 700 }}>
          <input placeholder="Titre FR" value={docForm.titreFr} onChange={e => setDocForm({ ...docForm, titreFr: e.target.value })} />
          <input placeholder="Titre EN" value={docForm.titreEn} onChange={e => setDocForm({ ...docForm, titreEn: e.target.value })} />
          <input placeholder="Catégorie (brochure, notice, guide...)" value={docForm.categorie} onChange={e => setDocForm({ ...docForm, categorie: e.target.value })} />
          <input type="file" accept=".pdf,.png,.jpg,.jpeg,.csv" onChange={e => setDocForm({ ...docForm, file: e.target.files?.[0] || null })} />
          <div><button type="button" className="button button-primary" onClick={() => run(async () => {
            if (!docForm.file || !docForm.titreFr) throw new Error("missing");
            const fd = new FormData(); fd.append("titreFr", docForm.titreFr); fd.append("titreEn", docForm.titreEn); fd.append("categorie", docForm.categorie); fd.append("file", docForm.file);
            await contentAdminApi.uploadDocument(token, fd); setDocForm({ titreFr: "", titreEn: "", categorie: "", file: null });
          }, "Document téléversé (brouillon).")}>Téléverser</button></div>
        </div>
        <ul className="muted" style={{ marginTop: 12 }}>
          {docs.map(d => (
            <li key={d.id} style={{ marginBottom: 8 }}>
              {d.titreFr} · {d.categorie || "—"} · {d.statut} · {(d.taille/1024).toFixed(0)} Ko
              {d.statut !== "PUBLIE"
                ? <button type="button" className="button button-outline" style={{ marginLeft: 8, minHeight: 30 }} onClick={() => run(() => contentAdminApi.publishDocument(token, d.id).then(() => undefined), "Document publié.")}>Publier</button>
                : <button type="button" className="button button-outline" style={{ marginLeft: 8, minHeight: 30 }} onClick={() => run(() => contentAdminApi.draftDocument(token, d.id).then(() => undefined), "Document remis en brouillon.")}>Brouillon</button>}
              <button type="button" className="button button-outline" style={{ marginLeft: 8, minHeight: 30 }} onClick={() => run(() => contentAdminApi.deleteDocument(token, d.id), "Document supprimé.")}>Supprimer</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
