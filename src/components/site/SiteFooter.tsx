import { Link } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone, Facebook, MessageSquare, Instagram } from "lucide-react";

import { NAV_ITEMS, PROGRAMMES, SCHOOL } from "@/data/content";

import { Logo } from "./Logo";
import { Container, DemoNotice } from "./primitives";
import { useLanguage } from "@/lib/language-context";

const linkClass =
  "text-ink-muted underline-offset-4 transition-colors hover:text-ink-foreground hover:underline";
const headingClass = "font-mono text-xs uppercase tracking-[0.18em] text-ink-foreground";
const socialLinkClass = "text-ink-muted transition-colors hover:text-brand";

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-ink-border bg-ink text-ink-foreground">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link
            to="/"
            aria-label={t("ISSAT, retour à l'accueil", "ISSAT, back to home")}
            className="inline-block"
          >
            <Logo tone="inverse" />
          </Link>
          <p className="mt-6 max-w-xs font-display text-xl leading-snug">
            {t(SCHOOL.slogan, SCHOOL.sloganEn)}
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
            {t(SCHOOL.baseline, SCHOOL.baselineEn)}.{" "}
            {t(
              "Deux filières, de la licence au master 2 : Data Science et Sécurité informatique.",
              "Two tracks, from bachelor to master 2: Data Science and Cybersecurity.",
            )}
          </p>
          <div className="mt-6 flex gap-4" aria-label={t("Réseaux sociaux", "Social networks")}>
            <a
              href="#"
              className={socialLinkClass}
              aria-label={t("Facebook (lien provisoire)", "Facebook (placeholder link)")}
              aria-disabled="true"
            >
              <Facebook aria-hidden="true" className="size-5" />
            </a>
            <a
              href="#"
              className={socialLinkClass}
              aria-label={t("WhatsApp (lien provisoire)", "WhatsApp (placeholder link)")}
              aria-disabled="true"
            >
              <MessageSquare aria-hidden="true" className="size-5" />
            </a>
            <a
              href="#"
              className={socialLinkClass}
              aria-label={t("Instagram (lien provisoire)", "Instagram (placeholder link)")}
              aria-disabled="true"
            >
              <Instagram aria-hidden="true" className="size-5" />
            </a>
          </div>
        </div>

        <nav aria-label={t("Formations", "Programs")}>
          <h2 className={headingClass}>{t("Formations", "Programs")}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {PROGRAMMES.map((p) => (
              <li key={p.slug}>
                <Link to="/formations/$slug" params={{ slug: p.slug }} className={linkClass}>
                  {t(p.name, p.nameEn)}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/formations" className={linkClass}>
                {t("Toutes les formations", "All programs")}
              </Link>
            </li>
            <li>
              <Link to="/admissions" className={linkClass}>
                {t("Candidater", "Apply")}
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label={t("Plan du site", "Site map")}>
          <h2 className={headingClass}>{t("L'institut", "The institute")}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV_ITEMS.filter((i) => i.to !== "/formations" && i.to !== "/admissions").map(
              (item) => (
                <li key={item.to}>
                  <Link to={item.to} className={linkClass}>
                    {t(item.label, item.labelEn)}
                  </Link>
                </li>
              ),
            )}
            <li>
              <Link to="/connexion" className={linkClass}>
                {t("Se connecter", "Log in")}
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className={headingClass}>{t("Nous trouver", "Find us")}</h2>
          <ul className="mt-5 space-y-4 text-sm text-ink-muted">
            <li className="flex gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" />
              <span>
                {t(SCHOOL.addressLine, SCHOOL.addressLineEn)}
                <br />
                {t(SCHOOL.city, SCHOOL.cityEn)}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" />
              <a href={SCHOOL.phoneHref} className={linkClass}>
                {SCHOOL.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" />
              <a
                href={`mailto:${SCHOOL.email}`}
                className={`${linkClass} break-all`}
                aria-disabled={SCHOOL.email.includes("issat.cm")}
              >
                {SCHOOL.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" />
              <span>{t(SCHOOL.hours, SCHOOL.hoursEn)}</span>
            </li>
          </ul>
        </div>
      </Container>

      {/* Mentions légales - à l'extrême droite, en dehors de la grille */}
      <nav aria-label={t("Mentions légales", "Legal notices")} className="relative right-0">
        <Container className="flex justify-end pt-4 pb-2">
          <ul className="flex flex-wrap items-center gap-4 text-sm" role="list">
            <li>
              <Link to="/mentions-legales" className={linkClass}>
                {t("Mentions légales", "Legal notices")}
              </Link>
            </li>
            <li>
              <Link to="/confidentialite" className={linkClass}>
                {t("Confidentialité", "Privacy")}
              </Link>
            </li>
            <li>
              <Link to="/caracteristiques" className={linkClass}>
                {t("Caractéristiques", "Specifications")}
              </Link>
            </li>
          </ul>
        </Container>
      </nav>

      <div className="border-t border-ink-border">
        <Container className="flex flex-col gap-3 py-6 text-xs leading-relaxed text-ink-muted md:flex-row md:items-center md:justify-between">
          <p>© 2026 ISSAT.</p>
          <DemoNotice className="text-xs py-2 px-3">
            {t(
              "Prototype pédagogique universitaire — non officiel et non affilié à l'ISSAT.",
              "University educational prototype — unofficial and not affiliated with ISSAT.",
            )}
          </DemoNotice>
        </Container>
      </div>
    </footer>
  );
}
