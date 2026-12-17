import { Link } from "@tanstack/react-router";
import { CalendarDays, MapPin } from "lucide-react";

import type { NewsItem, Programme } from "@/data/content";
import { useLanguage } from "@/lib/language-context";

import { Arrow } from "./primitives";

export function ProgrammeCard({ programme }: { programme: Programme }) {
  const { t } = useLanguage();

  return (
    <article className="reveal group relative flex flex-col border border-border bg-card transition-shadow hover:shadow-lg">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={programme.image}
          alt={t(programme.imageAlt, programme.imageAltEn)}
          loading="lazy"
          width={1200}
          height={900}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <h3 className="font-display text-3xl font-medium tracking-tight">
          <Link
            to="/formations/$slug"
            params={{ slug: programme.slug }}
            className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-ring"
          >
            {t(programme.name, programme.nameEn)}
          </Link>
        </h3>
        <p className="mt-3 text-muted-foreground">{t(programme.tagline, programme.taglineEn)}</p>
        <ul
          aria-label={t("Niveaux proposés", "Available levels")}
          className="mt-6 flex flex-wrap gap-2"
        >
          {programme.levels.map((level) => (
            <li
              key={level.id}
              className="border border-border px-3 py-1 font-mono text-xs uppercase tracking-wider"
            >
              {t(level.label, level.labelEn)}
            </li>
          ))}
        </ul>
        <p className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-ink">
          {t("Voir le programme", "View program")} <Arrow />
        </p>
      </div>
    </article>
  );
}

export function NewsCard({ item }: { item: NewsItem }) {
  const { language, t } = useLanguage();
  const isEvent = item.type === "evenement";
  const formattedDate = new Intl.DateTimeFormat(language === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${item.date}T12:00:00`));

  return (
    <article className="reveal group relative flex h-full flex-col">
      <div className="aspect-[3/2] overflow-hidden bg-muted">
        <img
          src={item.image}
          alt=""
          loading="lazy"
          width={1200}
          height={900}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col border-b border-border pb-6 pt-5">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
          <span
            className={
              isEvent
                ? "bg-brand px-2 py-0.5 text-brand-foreground"
                : "bg-secondary px-2 py-0.5 text-foreground"
            }
          >
            {t(isEvent ? "Événement" : "Actualité", isEvent ? "Event" : "News")}
          </span>
          <time dateTime={item.date} className="inline-flex items-center gap-1.5">
            <CalendarDays aria-hidden="true" className="size-3.5" />
            {formattedDate}
          </time>
        </p>
        <h3 className="mt-4 font-display text-xl font-medium leading-snug tracking-tight">
          <Link
            to="/actualites/$slug"
            params={{ slug: item.slug }}
            className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-brand group-hover:underline-offset-4 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-ring"
          >
            {t(item.title, item.titleEn)}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {t(item.excerpt, item.excerptEn)}
        </p>
        {item.place ? (
          <p className="mt-4 flex items-start gap-2 text-sm text-foreground">
            <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-ink" />
            <span>
              {item.time ? `${t(item.time, item.timeEn ?? item.time)} · ` : ""}
              {t(item.place, item.placeEn ?? item.place)}
            </span>
          </p>
        ) : null}
      </div>
    </article>
  );
}
