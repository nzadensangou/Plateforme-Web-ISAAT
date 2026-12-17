import { createFileRoute, Link } from "@tanstack/react-router";

import { ProgrammeCard } from "@/components/site/cards";
import { Container, CtaBand, PageHero, SectionHeading } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { PROGRAMMES } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/formations/")({
  head: () => ({
    meta: pageMeta(
      "Formations : Data Science et Sécurité informatique",
      "ISSAT's two programs, from Licence to Master 2: objectives, courses and career prospects. Provisional content.",
    ),
  }),
  component: FormationsPage,
});

function FormationsPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        current={t("Formations", "Programs")}
        eyebrow={t("Formations", "Programs")}
        title={t(
          "Deux filières, de la licence au master 2.",
          "Two tracks, from Licence to Master 2.",
        )}
        lead={t(
          "Choisissez une discipline, puis le niveau qui correspond à votre parcours. Chaque page détaille les objectifs, les enseignements et les débouchés.",
          "Choose a discipline, then the level matching your background. Each page details objectives, courses and career prospects.",
        )}
      />

      <section className="py-20 lg:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {PROGRAMMES.map((programme) => (
              <ProgrammeCard key={programme.slug} programme={programme} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-secondary py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow={t("Vue d'ensemble", "Overview")}
            title={t("Comparer les niveaux en un coup d'œil.", "Compare levels at a glance.")}
            lead={t(
              "Les deux filières suivent la même organisation.",
              "Both tracks follow the same structure.",
            )}
          />
          <div className="mt-10 overflow-x-auto border border-border bg-card">
            <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
              <caption className="sr-only">
                {t(
                  "Durée et conditions d'accès par filière et par niveau",
                  "Duration and admission requirements by track and level",
                )}
              </caption>
              <thead>
                <tr className="border-b border-border font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  <th scope="col" className="p-5 font-medium">
                    {t("Filière", "Track")}
                  </th>
                  <th scope="col" className="p-5 font-medium">
                    {t("Niveau", "Level")}
                  </th>
                  <th scope="col" className="p-5 font-medium">
                    {t("Durée", "Duration")}
                  </th>
                  <th scope="col" className="p-5 font-medium">
                    {t("Accès", "Admission")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {PROGRAMMES.flatMap((programme) =>
                  programme.levels.map((level, index) => (
                    <tr
                      key={`${programme.slug}-${level.id}`}
                      className="border-b border-border last:border-b-0"
                    >
                      {index === 0 ? (
                        <th
                          scope="rowgroup"
                          rowSpan={programme.levels.length}
                          className="p-5 align-top"
                        >
                          <Link
                            to="/formations/$slug"
                            params={{ slug: programme.slug }}
                            className="font-display text-xl font-medium underline decoration-brand decoration-2 underline-offset-4 hover:text-brand-ink"
                          >
                            {t(programme.name, programme.nameEn)}
                          </Link>
                        </th>
                      ) : null}
                      <td className="p-5 font-semibold">{t(level.label, level.labelEn)}</td>
                      <td className="p-5 text-muted-foreground">
                        {t(level.duration, level.durationEn)}
                      </td>
                      <td className="p-5 text-muted-foreground">
                        {t(level.access, level.accessEn)}
                      </td>
                    </tr>
                  )),
                )}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <CtaBand
        title={t("Vous avez choisi votre formation ?", "Chosen your program?")}
        text={t(
          "Consultez les étapes d'admission et le calendrier 2027.",
          "Check admission steps and the 2027 calendar.",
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
