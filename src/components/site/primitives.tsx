import { Link } from "@tanstack/react-router";
import { ChevronRight, Info } from "lucide-react";
import type { ReactNode } from "react";

import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12", className)}>
      {children}
    </div>
  );
}

export function Eyebrow({ children, inverse = false }: { children: ReactNode; inverse?: boolean }) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]",
        inverse ? "text-brand" : "text-brand-ink",
      )}
    >
      <span aria-hidden="true" className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  inverse = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  inverse?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? <Eyebrow inverse={inverse}>{eyebrow}</Eyebrow> : null}
      <h2 className="mt-4 font-display text-3xl font-medium leading-[1.12] tracking-tight text-balance sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed text-pretty",
            inverse ? "text-ink-muted" : "text-muted-foreground",
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}

/** Lien texte avec flèche : même apparence partout sur le site. */
export const arrowLinkClass =
  "group inline-flex items-center gap-2 border-b border-current pb-1 text-sm font-semibold transition-colors hover:text-brand-ink";

export function Arrow() {
  return (
    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
      →
    </span>
  );
}

/** En-tête commun des pages intérieures : fil d'Ariane, titre, chapeau. */
export function PageHero({
  eyebrow,
  title,
  lead,
  current,
  parent,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  /** Libellé de la page courante dans le fil d'Ariane. */
  current: string;
  parent?: "formations" | "actualites";
  children?: ReactNode;
}) {
  const { t } = useLanguage();
  const crumbLink = "underline-offset-4 hover:text-ink-foreground hover:underline";
  return (
    <section className="bg-ink text-ink-foreground">
      <Container className="pb-14 pt-8 lg:pb-20 lg:pt-10">
        <nav aria-label={t("Fil d'Ariane", "Breadcrumb")}>
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-muted">
            <li>
              <Link to="/" className={crumbLink}>
                {t("Accueil", "Home")}
              </Link>
            </li>
            {parent ? (
              <li className="flex items-center gap-1.5">
                <ChevronRight aria-hidden="true" className="size-3.5" />
                {parent === "formations" ? (
                  <Link to="/formations" className={crumbLink}>
                    {t("Formations", "Programs")}
                  </Link>
                ) : (
                  <Link to="/actualites" className={crumbLink}>
                    {t("Actualités", "News")}
                  </Link>
                )}
              </li>
            ) : null}
            <li className="flex items-center gap-1.5">
              <ChevronRight aria-hidden="true" className="size-3.5" />
              <span aria-current="page" className="text-ink-foreground">
                {current}
              </span>
            </li>
          </ol>
        </nav>
        <div className="rise-in mt-10 max-w-4xl lg:mt-14">
          <Eyebrow inverse>{eyebrow}</Eyebrow>
          <h1 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted text-pretty">
            {lead}
          </p>
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}

/** Bandeau d'appel à l'action de fin de page. */
export function CtaBand({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <section className="bg-ink text-ink-foreground">
      <Container className="grid gap-8 py-16 lg:grid-cols-[1fr_auto] lg:items-center lg:py-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-medium leading-tight tracking-tight text-balance sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">{children}</div>
      </Container>
    </section>
  );
}

/** Rappel explicite : contenu fictif de démonstration. */
export function DemoNotice({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      role="note"
      className={cn(
        "flex items-start gap-3 border-l-2 border-brand bg-accent px-4 py-3 text-sm leading-relaxed text-foreground",
        className,
      )}
    >
      <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-ink" />
      <span>{children}</span>
    </p>
  );
}

/** Affiché quand un contenu demandé (formation, article) n'existe pas. */
export function ContentNotFound({ what }: { what: string }) {
  return (
    <Container className="py-24 text-center">
      <h1 className="font-display text-4xl font-medium">{what} introuvable</h1>
      <p className="mx-auto mt-4 max-w-md text-muted-foreground">
        Ce contenu n'existe pas ou a été déplacé. Vous pouvez revenir à l'accueil ou utiliser le
        menu.
      </p>
      <Link to="/" className={cn(arrowLinkClass, "mt-8")}>
        Revenir à l'accueil <Arrow />
      </Link>
    </Container>
  );
}
