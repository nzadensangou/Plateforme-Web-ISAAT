import { createFileRoute, Link } from "@tanstack/react-router";

import {
  Container,
  CtaBand,
  DemoNotice,
  PageHero,
  SectionHeading,
} from "@/components/site/primitives";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  ADMISSION_CALENDAR,
  ADMISSION_FAQ,
  ADMISSION_REQUIREMENTS,
  ADMISSION_STEPS,
} from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/admissions")({
  head: () => ({
    meta: pageMeta(
      "Admissions : étapes, conditions et calendrier 2027",
      "Apply to ISSAT (Yaoundé): entrance exam for Licence after Baccalauréat or GCE Advanced Level, file review for Master, 2027 calendar. Provisional content.",
    ),
  }),
  component: AdmissionsPage,
});

const anchorClass = "underline decoration-brand decoration-2 underline-offset-4 hover:text-brand";

function AdmissionsPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        current={t("Admissions", "Admissions")}
        eyebrow={t("Admissions", "Admissions")}
        title={t("Candidater en quatre étapes.", "Apply in four steps.")}
        lead={t(
          "Concours d'entrée en licence, étude de dossier en master : la voie d'admission dépend du niveau visé. Les candidatures pour la rentrée 2027 ouvrent le 11 janvier.",
          "Entrance exam for Licence, file review for Master: the admission path depends on the targeted level. Applications for the 2027 intake open on January 11.",
        )}
      >
        <nav
          aria-label={t("Dans cette page", "On this page")}
          className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold"
        >
          <a href="#etapes" className={anchorClass}>
            {t("Étapes", "Steps")}
          </a>
          <a href="#conditions" className={anchorClass}>
            {t("Conditions", "Requirements")}
          </a>
          <a href="#calendrier" className={anchorClass}>
            {t("Calendrier", "Calendar")}
          </a>
          <a href="#questions" className={anchorClass}>
            {t("Questions fréquentes", "Frequent questions")}
          </a>
        </nav>
      </PageHero>

      <section id="etapes" className="py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow={t("Étapes", "Steps")}
            title={t("De votre choix à votre inscription.", "From your choice to your enrollment.")}
          />
          <ol className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {ADMISSION_STEPS.map((step, index) => (
              <li key={step.title} className="reveal bg-background p-8">
                <p aria-hidden="true" className="font-display text-5xl font-medium text-brand-ink">
                  {index + 1}
                </p>
                <h3 className="mt-6 font-display text-xl font-medium text-balance">
                  <span className="sr-only">
                    {t("Étape", "Step")} {index + 1} :{" "}
                  </span>
                  {t(step.title, step.titleEn)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {t(step.text, step.textEn)}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="conditions" className="bg-secondary py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow={t("Conditions", "Requirements")}
            title={t("Ce qui est attendu à chaque niveau.", "What is expected at each level.")}
            lead={t(
              "La voie d'admission n'est pas la même pour tous : elle dépend du niveau et, pour certaines épreuves, de la filière.",
              "The admission path is not the same for everyone: it depends on the level and, for some exams, on the program.",
            )}
          />
          <ul className="mt-12 grid gap-6 lg:grid-cols-3">
            {ADMISSION_REQUIREMENTS.map((req) => (
              <li key={req.level} className="reveal border border-border bg-card p-8">
                <h3 className="font-display text-2xl font-medium">{t(req.level, req.levelEn)}</h3>
                <dl className="mt-6 space-y-5 text-sm">
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-wider text-brand-ink">
                      {t("Diplôme requis", "Required diploma")}
                    </dt>
                    <dd className="mt-1 leading-relaxed">{t(req.diploma, req.diplomaEn)}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-wider text-brand-ink">
                      {t("Voie d'admission", "Admission path")}
                    </dt>
                    <dd className="mt-1 leading-relaxed">{t(req.route, req.routeEn)}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-wider text-brand-ink">
                      {t("Profil attendu", "Expected profile")}
                    </dt>
                    <dd className="mt-1 leading-relaxed">{t(req.profile, req.profileEn)}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-wider text-brand-ink">
                      {t("Pièces du dossier", "Application documents")}
                    </dt>
                    <dd className="mt-1 leading-relaxed">{t(req.documents, req.documentsEn)}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="calendrier" className="py-20 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={t("Calendrier", "Calendar")}
              title={t("Les dates de la rentrée 2027.", "Dates for the 2027 intake.")}
            />
            <DemoNotice className="mt-8">
              {t(
                "Dates, conditions et modalités sont des exemples fictifs : elles ne constituent pas une information officielle.",
                "Dates, conditions and procedures are fictional examples: they do not constitute official information.",
              )}
            </DemoNotice>
          </div>
          <ol className="lg:col-span-7">
            {ADMISSION_CALENDAR.map((entry) => (
              <li
                key={entry.title}
                className="grid gap-1 border-t border-border py-5 sm:grid-cols-[12rem_1fr] sm:gap-6"
              >
                <p className="font-mono text-sm text-brand-ink">{t(entry.date, entry.dateEn)}</p>
                <div>
                  <h3 className="font-semibold">{t(entry.title, entry.titleEn)}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {t(entry.text, entry.textEn)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="questions" className="border-t border-border py-20 lg:py-24">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow={t("Questions fréquentes", "Frequent questions")}
            title={t("Les réponses aux questions courantes.", "Answers to common questions.")}
          />
          <Accordion type="single" collapsible className="mt-10">
            {ADMISSION_FAQ.map((item) => (
              <AccordionItem key={item.q} value={item.q}>
                <AccordionTrigger className="text-left text-base font-semibold">
                  {t(item.q, item.qEn)}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                  {t(item.a, item.aEn)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Container>
      </section>

      <CtaBand
        title={t("Prêt à déposer votre candidature ?", "Ready to submit your application?")}
        text={t(
          "Demandez votre dossier : le service des admissions vous répond par e-mail.",
          "Request your application package: the admissions office will reply by email.",
        )}
      >
        <Button asChild variant="brand" size="xl" className="font-semibold">
          <Link to="/contact" search={{ profil: "candidat", objet: "candidature" }}>
            {t("Demander un dossier de candidature", "Request an application package")}
          </Link>
        </Button>
        <Button asChild variant="inverse" size="xl">
          <Link to="/formations">{t("Découvrir nos formations", "Discover our programs")}</Link>
        </Button>
      </CtaBand>
    </>
  );
}
