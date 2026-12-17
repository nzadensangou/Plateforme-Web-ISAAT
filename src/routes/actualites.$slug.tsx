import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CalendarDays, Clock, MapPin } from "lucide-react";

import {
  Arrow,
  Container,
  ContentNotFound,
  PageHero,
  arrowLinkClass,
} from "@/components/site/primitives";
import { getNews } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/actualites/$slug")({
  loader: ({ params }) => {
    const item = getNews(params.slug);
    if (!item) throw notFound();
    return { item };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? pageMeta(loaderData.item.title, loaderData.item.excerpt)
      : [
          ...pageMeta("Article introuvable", "This article does not exist."),
          { name: "robots", content: "noindex" },
        ],
    // Note: les métadonnées spécifiques (og:title, etc.) sont définies dans pageMeta via le titre/excerpt
  }),
  notFoundComponent: ArticleNotFound,
  errorComponent: ArticleError,
  component: ArticlePage,
});

function ArticleNotFound() {
  const { t } = useLanguage();
  return <ContentNotFound what={t("Article", "Article")} />;
}

function ArticleError() {
  const { t } = useLanguage();
  return (
    <Container className="py-24">
      <p role="alert">
        {t(
          "Cette page n'a pas pu s'afficher. Rechargez la page ou revenez à l'accueil.",
          "This page could not be displayed. Reload the page or return to the homepage.",
        )}
      </p>
    </Container>
  );
}

function ArticlePage() {
  const { language, t } = useLanguage();
  const { item } = Route.useLoaderData();
  const isEvent = item.type === "evenement";
  const formattedDate = new Intl.DateTimeFormat(language === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${item.date}T12:00:00`));

  return (
    <>
      <PageHero
        parent="actualites"
        current={t(isEvent ? "Événement" : "Actualité", isEvent ? "Event" : "News")}
        eyebrow={t(isEvent ? "Événement" : "Actualité", isEvent ? "Event" : "News")}
        title={t(item.title, item.titleEn)}
        lead={t(item.excerpt, item.excerptEn)}
      />
      <article className="py-16 lg:py-20">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <img
              src={item.image}
              alt={t(item.imageAlt, item.imageAltEn)}
              width={1200}
              height={900}
              className="aspect-[3/2] w-full object-cover"
            />
            <div className="mt-10 space-y-6 text-lg leading-relaxed">
              {item.body.map((paragraph, index) => (
                <p key={paragraph}>{t(paragraph, item.bodyEn[index] ?? paragraph)}</p>
              ))}
            </div>
            <Link to="/actualites" className={`${arrowLinkClass} mt-12`}>
              {t("Retour aux actualités", "Back to news")} <Arrow />
            </Link>
          </div>
          <aside
            aria-label={t("Informations pratiques", "Practical information")}
            className="lg:col-span-4 lg:col-start-9"
          >
            <dl className="space-y-5 border-t-2 border-brand bg-secondary p-7 text-sm">
              <div className="flex gap-3">
                <CalendarDays
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-brand-ink"
                />
                <div>
                  <dt className="font-semibold">{t("Date", "Date")}</dt>
                  <dd>
                    <time dateTime={item.date}>{formattedDate}</time>
                  </dd>
                </div>
              </div>
              {item.time ? (
                <div className="flex gap-3">
                  <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-ink" />
                  <div>
                    <dt className="font-semibold">{t("Horaires", "Time")}</dt>
                    <dd>{t(item.time, item.timeEn ?? item.time)}</dd>
                  </div>
                </div>
              ) : null}
              {item.place ? (
                <div className="flex gap-3">
                  <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-ink" />
                  <div>
                    <dt className="font-semibold">{t("Lieu", "Venue")}</dt>
                    <dd>{t(item.place, item.placeEn ?? item.place)}</dd>
                  </div>
                </div>
              ) : null}
            </dl>
            <p className="mt-4 text-sm text-muted-foreground">
              {t(
                "Article de démonstration : les faits relatés sont fictifs.",
                "Demo article: the reported facts are fictional.",
              )}
            </p>
          </aside>
        </Container>
      </article>
    </>
  );
}
