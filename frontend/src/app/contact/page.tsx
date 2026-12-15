"use client";

import { FormEvent, useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useI18n } from "@/components/language-provider";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { publicApi, type PagePublic } from "@/lib/api";

export default function ContactPage() {
  const { locale } = useI18n();
  const fr = locale === "fr";
  const [form, setForm] = useState({ nom: "", email: "", sujet: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [page, setPage] = useState<PagePublic | null>(null);
  useEffect(() => { publicApi.page("contact").then(setPage).catch(() => setPage(null)); }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      await publicApi.contact(form);
      setStatus("ok");
      setForm({ nom: "", email: "", sujet: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  function set<K extends keyof typeof form>(k: K, v: string) { setForm((f) => ({ ...f, [k]: v })); }

  const title = page ? (fr ? page.titreFr : (page.titreEn || page.titreFr)) : (fr ? "Contact" : "Contact");
  const lead = page ? (fr ? page.contenuFr : (page.contenuEn || page.contenuFr)) : (fr ? "Posez votre question. L'administration vous répondra par email ou téléphone." : "Ask your question. The administration will reply by email or phone.");

  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <div className="page-hero">
          <div className="page-hero-inner">
            <p className="eyebrow">ISAAT</p>
            <h1>{title}</h1>
            <p className="page-lead" style={{ whiteSpace: "pre-line" }}>{lead}</p>
          </div>
        </div>
        <div className="page-shell">
          <div className="content-grid" style={{ alignItems: "start" }}>
            <div className="page-card" style={{ maxWidth: "none" }}>
              <h2 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: 30, fontWeight: 400, color: "var(--navy)", marginBottom: 6 }}>
                {fr ? "Écrire à l'administration" : "Write to the administration"}
              </h2>
              <p className="muted">{fr ? "Les champs marqués sont requis." : "All fields are required."}</p>

              <form className="form-stack" onSubmit={submit}>
                <div className="field">
                  <label htmlFor="nom">{fr ? "Nom complet" : "Full name"}</label>
                  <input id="nom" name="nom" autoComplete="name" value={form.nom} onChange={(e) => set("nom", e.target.value)} required maxLength={120} />
                </div>
                <div className="field">
                  <label htmlFor="email">{fr ? "Adresse email" : "Email address"}</label>
                  <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={(e) => set("email", e.target.value)} required maxLength={180} />
                </div>
                <div className="field">
                  <label htmlFor="sujet">{fr ? "Sujet" : "Subject"}</label>
                  <input id="sujet" name="sujet" value={form.sujet} onChange={(e) => set("sujet", e.target.value)} required maxLength={200} />
                </div>
                <div className="field">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" value={form.message} onChange={(e) => set("message", e.target.value)} required maxLength={4000} rows={7} />
                </div>
                {status === "ok" && <div className="form-info" role="status">{fr ? "Message envoyé. Merci." : "Message sent. Thank you."}</div>}
                {status === "error" && <div className="form-error" role="alert">{fr ? "Envoi impossible. Réessayez." : "Could not send. Please try again."}</div>}
                <div>
                  <button className="button button-primary" type="submit" disabled={status === "sending"}>
                    {status === "sending" ? (fr ? "Envoi..." : "Sending...") : (fr ? "Envoyer le message" : "Send message")}
                  </button>
                </div>
              </form>
            </div>

            <aside className="dash-card" style={{ gap: 16 }}>
              <p className="eyebrow" style={{ marginBottom: 0 }}>{fr ? "Coordonnées" : "Contact details"}</p>
              <h2>{fr ? "Nous joindre" : "Reach us"}</h2>
              <p><strong style={{ color: "var(--navy)" }}>ISAAT</strong><br />Yaoundé, Cameroun</p>
              <p className="muted" style={{ fontSize: 14 }}>
                {fr
                  ? "La réponse est faite par email ou par téléphone (hors plateforme). Les coordonnées officielles seront confirmées par l'établissement."
                  : "Replies are provided by email or phone (outside the platform). Official contact details will be confirmed by the institution."}
              </p>
            </aside>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
