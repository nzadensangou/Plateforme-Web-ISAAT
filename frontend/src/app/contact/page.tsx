"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useI18n } from "@/components/language-provider";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { publicApi, type PagePublic } from "@/lib/api";
import { ph } from "@/lib/placeholders";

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
  const lead = page ? (fr ? page.contenuFr : (page.contenuEn || page.contenuFr)) : (fr ? "Une question sur l’admission, les filières ou la vie à l’ISAAT ? Écrivez-nous." : "A question about admission, programs or life at ISAAT? Write to us.");

  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <section className="page-hero-visual">
          <div className="hero-media" aria-hidden="true">
            <Image src={ph.campus} alt="" fill priority sizes="100vw" />
            <div className="hero-scrim" />
          </div>
          <div className="page-hero-inner">
            <Breadcrumbs home={fr ? "Accueil" : "Home"} items={[{ label: title }]} />
            <p className="eyebrow">{fr ? "Nous joindre" : "Get in touch"}</p>
            <h1>{title}</h1>
            <p className="page-lead" style={{ whiteSpace: "pre-line" }}>{lead}</p>
          </div>
        </section>

        <div className="page-shell">
          <div className="contact-grid">
            <div className="page-card" style={{ maxWidth: "none" }}>
              <p className="eyebrow">{fr ? "Message" : "Message"}</p>
              <h2 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: 34, fontWeight: 400, color: "var(--navy)", marginBottom: 8 }}>
                {fr ? "Écrire à l’administration" : "Write to the administration"}
              </h2>
              <p className="muted">{fr ? "Tous les champs sont requis. La réponse se fait par email ou téléphone." : "All fields are required. Replies are sent by email or phone."}</p>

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

            <div className="contact-aside">
              <div className="contact-card">
                <p className="eyebrow">{fr ? "Coordonnées" : "Contact details"}</p>
                <h2>{fr ? "ISAAT Yaoundé" : "ISAAT Yaoundé"}</h2>
                <p>{fr ? "L’administration vous répond pendant les heures ouvrables." : "The administration replies during business hours."}</p>
                <ul className="contact-list">
                  <li><span>{fr ? "Adresse" : "Address"}</span>Yaoundé, Cameroun</li>
                  <li><span>{fr ? "Téléphone" : "Phone"}</span>{fr ? "À confirmer par l’établissement" : "To be confirmed by the institution"}</li>
                  <li><span>Email</span>{fr ? "À confirmer par l’établissement" : "To be confirmed by the institution"}</li>
                  <li><span>{fr ? "Horaires" : "Hours"}</span>{fr ? "Lundi – Vendredi, horaires officiels" : "Monday – Friday, official hours"}</li>
                </ul>
              </div>
              <div className="map-placeholder" aria-label={fr ? "Localisation ISAAT" : "ISAAT location"}>
                <Image src={ph.yaounde} alt="" fill sizes="(max-width: 980px) 100vw, 40vw" />
                <div className="map-overlay">Yaoundé, Cameroun · ISAAT</div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
