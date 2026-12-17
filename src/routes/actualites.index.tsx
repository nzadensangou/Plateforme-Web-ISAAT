import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";

import { NewsCard } from "@/components/site/cards";
import { Container, PageHero, SectionHeading } from "@/components/site/primitives";
import { NEWS } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/actualites/")({
  validateSearch: z.object({ type: z.string().optional() }),
  head: () => ({
    meta: pageMeta(
      "Actualités et événements",
      "ISSAT news and upcoming events. Provisional content.",
    ),
  }),
  component: ActualitesPage,
});

const filterClass =
  "inline-flex min-h-11 items-center border px-4 text-sm font-semibold transition-colors";

function ActualitesPage() {
  const { t } = useLanguage();
  const { type } = Route.useSearch();
  const filter = type === "actualite" || type === "evenement" ? type : "tout";
  const articles = NEWS.filter((n) => n.type === "actualite").sort((a, b) =>
    b.date.localeCompare(a.date),
  );
  const events = NEWS.filter((n) => n.type === "evenement").sort((a, b) =>
    a.date.localeCompare(b.date),
  );
  const cls = (active: boolean) =>
    cn(
      filterClass,
      active
        ? "border-primary bg-primary text-primary-foreground"
        : "border-border bg-card hover:border-foreground",
    );

  return (
    <>
      <PageHero
        current={t("Actualités", "News")}
        eyebrow={t("Actualités", "News")}
        title={t("Actualités et événements.", "News and events.")}
        lead={t(
          "Ce qui se passe à l'école et les prochains rendez-vous ouverts au public.",
          "What's happening at the school and upcoming public events.",
        )}
      />
      <section className="py-16 lg:py-20">
        <Container>
          <nav
            aria-label={t("Filtrer les contenus", "Filter content")}
            className="flex flex-wrap gap-2"
          >
            <Link
              to="/actualites"
              search={{}}
              aria-current={filter === "tout" ? "true" : undefined}
              className={cls(filter === "tout")}
            >
              {t("Tout afficher", "Show all")}
            </Link>
            <Link
              to="/actualites"
              search={{ type: "actualite" }}
              aria-current={filter === "actualite" ? "true" : undefined}
              className={cls(filter === "actualite")}
            >
              {t("Actualités", "News")}
            </Link>
            <Link
              to="/actualites"
              search={{ type: "evenement" }}
              aria-current={filter === "evenement" ? "true" : undefined}
              className={cls(filter === "evenement")}
            >
              {t("Événements", "Events")}
            </Link>
          </nav>

          {filter !== "evenement" ? (
            <div className="mt-14">
              <SectionHeading
                eyebrow={t("À la une", "Featured")}
                title={t("Dernières actualités", "Latest news")}
              />
              <ul className="mt-10 grid gap-10 md:grid-cols-3">
                {articles.map((item) => (
                  <li key={item.slug}>
                    <NewsCard item={item} />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {filter !== "actualite" ? (
            <div className="mt-20">
              <SectionHeading
                eyebrow={t("Agenda", "Agenda")}
                title={t("Prochains événements", "Upcoming events")}
              />
              <ul className="mt-10 grid gap-10 md:grid-cols-3">
                {events.map((item) => (
                  <li key={item.slug}>
                    <NewsCard item={item} />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Container>
      </section>
    </>
  );
}
