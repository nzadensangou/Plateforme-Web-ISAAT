import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, Clock, DoorOpen, Sparkles } from "lucide-react";

import {
  Arrow,
  Container,
  ContentNotFound,
  CtaBand,
  PageHero,
  SectionHeading,
  arrowLinkClass,
} from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PROGRAMMES, getProgramme } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/formations/$slug")({
  loader: ({ params }) => {
    const programme = getProgramme(params.slug);
    if (!programme) throw notFound();
    return { programme };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? pageMeta(
          `${loaderData.programme.name} : licence, master 1 et master 2`,
          `${loaderData.programme.taglineEn} Objectives, courses and career prospects of the ${loaderData.programme.nameEn} track at ISSAT. Provisional content.`,
        )
      : [
          ...pageMeta("Formation introuvable", "This program does not exist."),
          { name: "robots", content: "noindex" },
        ],
  }),
  notFoundComponent: ProgrammeNotFound,
  errorComponent: ProgrammeError,
  component: ProgrammePage,
});

function ProgrammeNotFound() {
  const { t } = useLanguage();
  return <ContentNotFound what={t("Formation", "Program")} />;
}

function ProgrammeError() {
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

function ProgrammePage() {
  const { t } = useLanguage();
  const { programme } = Route.useLoaderData();
  const other = PROGRAMMES.find((p) => p.slug !== programme.slug);

  return (
    <>
      <PageHero
        parent="formations"
        current={t(programme.name, programme.nameEn)}
        eyebrow={t("Filière", "Track")}
        title={t(programme.name, programme.nameEn)}
        lead={t(programme.intro, programme.introEn)}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="brand" size="xl" className="font-semibold">
            <Link to="/admissions">{t("Candidater", "Apply")}</Link>
          </Button>
          <Button asChild variant="inverse" size="xl">
            <a href="#niveaux">{t("Voir les trois niveaux", "View the three levels")}</a>
          </Button>
        </div>
      </PageHero>

      <section className="py-20 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-6">
            <img
              src={programme.image}
              alt={t(programme.imageAlt, programme.imageAltEn)}
              width={1200}
              height={900}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={t("Objectifs", "Objectives")}
              title={t("Ce que vous saurez faire.", "What you will be able to do.")}
            />
            <ul className="mt-8 space-y-5">
              {programme.objectives.map((objective, index) => (
                <li key={objective} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex size-6 shrink-0 items-center justify-center bg-brand text-brand-foreground"
                  >
                    <Check className="size-4" />
                  </span>
                  <span className="leading-relaxed">
                    {t(objective, programme.objectivesEn[index] ?? objective)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section id="niveaux" className="bg-secondary py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow={t("Niveaux", "Levels")}
            title={t("Licence, master 1, master 2.", "Licence, Master 1, Master 2.")}
            lead={t(
              "Sélectionnez un niveau pour afficher sa durée, ses conditions d'accès et ses enseignements.",
              "Select a level to view its duration, admission requirements and courses.",
            )}
          />
          <Tabs defaultValue="licence" className="mt-10">
            <TabsList className="grid h-auto w-full grid-cols-3 rounded-none border border-border bg-card p-1 sm:w-auto sm:inline-grid">
              {programme.levels.map((level) => (
                <TabsTrigger
                  key={level.id}
                  value={level.id}
                  className="rounded-none px-3 py-3 text-sm font-semibold text-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none sm:px-8"
                >
                  {t(level.label, level.labelEn)}
                </TabsTrigger>
              ))}
            </TabsList>
            {programme.levels.map((level) => (
              <TabsContent
                key={level.id}
                value={level.id}
                className="mt-6 border border-border bg-card p-6 sm:p-10"
              >
                <div className="grid gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <h3 className="font-display text-3xl font-medium tracking-tight">
                      {t(level.label, level.labelEn)} {t(programme.name, programme.nameEn)}
                    </h3>
                    <p className="mt-4 leading-relaxed text-muted-foreground">
                      {t(level.summary, level.summaryEn)}
                    </p>
                    <dl className="mt-8 space-y-4 text-sm">
                      <div className="flex gap-3">
                        <Clock
                          aria-hidden="true"
                          className="mt-0.5 size-4 shrink-0 text-brand-ink"
                        />
                        <div>
                          <dt className="font-semibold">{t("Durée", "Duration")}</dt>
                          <dd className="text-muted-foreground">
                            {t(level.duration, level.durationEn)}
                          </dd>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <DoorOpen
                          aria-hidden="true"
                          className="mt-0.5 size-4 shrink-0 text-brand-ink"
                        />
                        <div>
                          <dt className="font-semibold">
                            {t("Conditions d'accès", "Admission requirements")}
                          </dt>
                          <dd className="text-muted-foreground">
                            {t(level.access, level.accessEn)}
                          </dd>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <Sparkles
                          aria-hidden="true"
                          className="mt-0.5 size-4 shrink-0 text-brand-ink"
                        />
                        <div>
                          <dt className="font-semibold">{t("Temps fort", "Highlight")}</dt>
                          <dd className="text-muted-foreground">
                            {t(level.highlight, level.highlightEn)}
                          </dd>
                        </div>
                      </div>
                    </dl>
                  </div>
                  <div className="lg:col-span-7">
                    <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-brand-ink">
                      {t("Enseignements principaux", "Main courses")}
                    </h4>
                    <ul className="mt-5 divide-y divide-border border-y border-border">
                      {level.courses.map((course, index) => (
                        <li key={course} className="flex items-baseline gap-5 py-4">
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs text-muted-foreground"
                          >
                            0{index + 1}
                          </span>
                          <span className="font-medium">
                            {t(course, level.coursesEn[index] ?? course)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </Container>
      </section>

      <section className="py-20 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={t("Débouchés", "Career prospects")}
              title={t("Des métiers et des poursuites d'études.", "Careers and further studies.")}
              lead={t(
                "Exemples de fonctions visées à l'issue du master. Liste indicative, donnée à titre de démonstration.",
                "Examples of roles targeted after the Master's. Indicative list, provided for demonstration purposes.",
              )}
            />
          </div>
          <ul className="grid content-start gap-x-10 sm:grid-cols-2 lg:col-span-7">
            {programme.careers.map((career, index) => (
              <li
                key={career}
                className="border-t border-border py-5 font-display text-xl font-medium"
              >
                {t(career, programme.careersEn[index] ?? career)}
              </li>
            ))}
          </ul>
        </Container>
        {other ? (
          <Container className="mt-14">
            <Link to="/formations/$slug" params={{ slug: other.slug }} className={arrowLinkClass}>
              {t("Voir aussi la filière", "Also see the")} {t(other.name, other.nameEn)} <Arrow />
            </Link>
          </Container>
        ) : null}
      </section>

      <CtaBand
        title={t(`Rejoindre la filière ${programme.name}`, `Join the ${programme.nameEn} track`)}
        text={t(
          "Consultez les conditions et le calendrier, puis demandez votre dossier de candidature.",
          "Check requirements and calendar, then request your application package.",
        )}
      >
        <Button asChild variant="brand" size="xl" className="font-semibold">
          <Link to="/admissions">{t("Candidater", "Apply")}</Link>
        </Button>
        <Button asChild variant="inverse" size="xl">
          <Link to="/contact" search={{ objet: "formations" }}>
            {t("Poser une question", "Ask a question")}
          </Link>
        </Button>
      </CtaBand>
    </>
  );
}
