import { createFileRoute, Link } from "@tanstack/react-router";

import rechercheImg from "@/assets/recherche.jpg";
import {
  Container,
  CtaBand,
  DemoNotice,
  PageHero,
  SectionHeading,
} from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { LABS, RESEARCH_AREAS, RESEARCH_PROJECTS } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/recherche")({
  head: () => ({
    meta: pageMeta(
      "Recherche et innovation",
      "Research areas, laboratories and projects at ISSAT. Provisional content, presented for demonstration purposes.",
    ),
  }),
  component: RecherchePage,
});

function RecherchePage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        current={t("Recherche", "Research")}
        eyebrow={t("Recherche et innovation", "Research and innovation")}
        title={t("Chercher pour mieux enseigner.", "Researching to teach better.")}
        lead={t(
          "Nos équipes travaillent sur la fiabilité des modèles et la sécurité des systèmes, et associent les étudiants de master à leurs travaux.",
          "Our teams work on model reliability and system security, and involve Master's students in their work.",
        )}
      />

      <section className="py-20 lg:py-24">
        <Container>
          <DemoNotice>
            {t(
              "Contenu de démonstration : les laboratoires, projets et effectifs présentés ici sont fictifs et ne décrivent aucun partenariat ni résultat réel.",
              "Demo content: the laboratories, projects and team sizes presented here are fictional and do not describe any real partnership or result.",
            )}
          </DemoNotice>
          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow={t("Domaines", "Areas")}
                title={t("Quatre axes de recherche.", "Four research axes.")}
              />
              <img
                src={rechercheImg}
                alt={t(
                  "Deux chercheurs échangent devant un tableau vitré couvert de schémas, près d'une baie de calcul.",
                  "Two researchers exchange in front of a glass board covered with diagrams, near a compute rack.",
                )}
                width={1200}
                height={900}
                className="reveal mt-10 aspect-[4/3] w-full object-cover"
              />
            </div>
            <ul className="grid content-start gap-x-10 sm:grid-cols-2 lg:col-span-7">
              {RESEARCH_AREAS.map((area, index) => (
                <li key={area.title} className="border-t border-border py-8">
                  <p className="font-mono text-xs text-brand-ink">0{index + 1}</p>
                  <h3 className="mt-3 font-display text-xl font-medium">
                    {t(area.title, area.titleEn)}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {t(area.text, area.textEn)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-secondary py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow={t("Laboratoires", "Laboratories")}
            title={t(
              "Trois structures, des équipes proches des étudiants.",
              "Three structures, teams close to students.",
            )}
          />
          <ul className="mt-12 grid gap-6 lg:grid-cols-3">
            {LABS.map((lab) => (
              <li key={lab.code} className="reveal border border-border bg-card p-8">
                <p className="inline-block bg-ink px-2 py-1 font-mono text-xs tracking-wider text-ink-foreground">
                  {lab.code}
                </p>
                <h3 className="mt-5 font-display text-2xl font-medium">
                  {t(lab.name, lab.nameEn)}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {t(lab.text, lab.textEn)}
                </p>
                <p className="mt-6 border-t border-border pt-4 text-sm">
                  {t(lab.team, lab.teamEn)}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow={t("Projets", "Projects")}
            title={t("Des travaux en cours et récents.", "Ongoing and recent work.")}
          />
          <ul className="mt-12">
            {RESEARCH_PROJECTS.map((project) => (
              <li
                key={project.name}
                className="grid gap-3 border-t border-border py-7 lg:grid-cols-[14rem_1fr_12rem] lg:gap-10"
              >
                <h3 className="font-display text-2xl font-medium">
                  {t(project.name, project.nameEn)}
                </h3>
                <p className="leading-relaxed text-muted-foreground">
                  {t(project.text, project.textEn)}
                </p>
                <p className="text-sm">
                  <span
                    className={
                      project.status === "En cours"
                        ? "bg-brand px-2 py-0.5 font-semibold text-brand-foreground"
                        : "bg-secondary px-2 py-0.5 font-semibold"
                    }
                  >
                    {t(project.status, project.status === "En cours" ? "Ongoing" : "Completed")}
                  </span>
                  <span className="mt-2 block text-muted-foreground">
                    {t(project.lab, project.labEn)} · {project.period}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand
        title={t("Une idée de projet commun ?", "Have a joint project idea?")}
        text={t(
          "Entreprises et organisations peuvent proposer un sujet de recherche, un stage ou un projet appliqué.",
          "Companies and organizations can propose a research topic, an internship or an applied project.",
        )}
      >
        <Button asChild variant="brand" size="xl" className="font-semibold">
          <Link to="/contact" search={{ profil: "entreprise", objet: "recherche" }}>
            {t("Contacter l'école", "Contact the school")}
          </Link>
        </Button>
      </CtaBand>
    </>
  );
}
