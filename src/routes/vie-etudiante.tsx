import { createFileRoute, Link } from "@tanstack/react-router";

import campusImg from "@/assets/campus.jpg";
import hackathonImg from "@/assets/hackathon.jpg";
import vieImg from "@/assets/vie-etudiante.jpg";
import { Container, CtaBand, PageHero, SectionHeading } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { ASSOCIATIONS, CAMPUS_FACILITIES, TESTIMONIALS, YEAR_HIGHLIGHTS } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/vie-etudiante")({
  head: () => ({
    meta: pageMeta(
      "Vie étudiante : campus, associations et activités",
      "ISSAT campus, student societies, highlights and student support. Provisional content.",
    ),
  }),
  component: ViePage,
});

function ViePage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        current={t("Vie étudiante", "Student life")}
        eyebrow={t("Vie étudiante", "Student life")}
        title={t("Étudier, s'engager, trouver sa place.", "Study, get involved, find your place.")}
        lead={t(
          "Un campus à taille humaine, des associations actives et un accompagnement présent du premier au dernier jour.",
          "A human-scale campus, active student societies and support present from the first to the last day.",
        )}
      />

      <section className="py-20 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-6">
            <img
              src={campusImg}
              alt={t(
                "La bibliothèque du campus, vaste et lumineuse, avec ses longues tables de travail.",
                "The campus library, vast and bright, with its long work tables.",
              )}
              width={1200}
              height={900}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={t("Le campus", "The campus")}
              title={t(
                "Des lieux pensés pour travailler et se retrouver.",
                "Spaces designed for working and meeting.",
              )}
            />
            <ul className="mt-8">
              {CAMPUS_FACILITIES.map((facility) => (
                <li key={facility.title} className="border-t border-border py-5">
                  <h3 className="font-semibold">{t(facility.title, facility.titleEn)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {t(facility.text, facility.textEn)}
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
            eyebrow={t("Associations", "Student societies")}
            title={t(
              "Douze associations, dont six à découvrir ici.",
              "Twelve societies, six featured here.",
            )}
          />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ASSOCIATIONS.map((asso) => (
              <li key={asso.name} className="reveal border border-border bg-card p-7">
                <p className="font-mono text-xs uppercase tracking-wider text-brand-ink">
                  {t(asso.category, asso.categoryEn)}
                </p>
                <h3 className="mt-3 font-display text-xl font-medium">
                  {t(asso.name, asso.nameEn)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {t(asso.text, asso.textEn)}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={t("Activités", "Activities")}
              title={t("Les temps forts de l'année.", "The year's highlights.")}
            />
            <ol className="mt-8">
              {YEAR_HIGHLIGHTS.map((item) => (
                <li
                  key={item.title}
                  className="grid gap-1 border-t border-border py-5 sm:grid-cols-[8rem_1fr] sm:gap-6"
                >
                  <p className="font-mono text-sm text-brand-ink">{t(item.when, item.whenEn)}</p>
                  <div>
                    <h3 className="font-semibold">{t(item.title, item.titleEn)}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {t(item.text, item.textEn)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="reveal grid grid-cols-2 gap-4 lg:col-span-6">
            <img
              src={hackathonImg}
              alt={t(
                "Des équipes d'étudiants travaillent de nuit autour de tables couvertes d'ordinateurs et de notes.",
                "Student teams work through the night at tables covered with laptops and notes.",
              )}
              loading="lazy"
              width={1200}
              height={900}
              className="aspect-[3/4] size-full object-cover"
            />
            <img
              src={vieImg}
              alt={t(
                "Cinq étudiants discutent en riant, assis sur les marches et la pelouse du campus.",
                "Five students chatting and laughing, sitting on the campus steps and lawn.",
              )}
              loading="lazy"
              width={1200}
              height={900}
              className="mt-10 aspect-[3/4] size-full object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="bg-ink py-20 text-ink-foreground lg:py-24">
        <Container>
          <SectionHeading
            inverse
            eyebrow={t("Expérience étudiante", "Student experience")}
            title={t("Ils en parlent.", "They talk about it.")}
            lead={t(
              "Témoignages fictifs, rédigés pour cette démonstration.",
              "Fictional testimonials, written for this demo.",
            )}
          />
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            {TESTIMONIALS.map((testimonial) => (
              <figure key={testimonial.name} className="border-l-2 border-brand pl-6">
                <blockquote className="font-display text-2xl italic leading-snug">
                  « {t(testimonial.quote, testimonial.quoteEn)} »
                </blockquote>
                <figcaption className="mt-5 text-sm text-ink-muted">
                  {testimonial.name}, {t(testimonial.role, testimonial.roleEn)}
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        title={t("Venez voir le campus par vous-même.", "Come see the campus for yourself.")}
        text={t(
          "Journée portes ouvertes le 6 février 2027, de 10 h à 17 h.",
          "Open day on February 6, 2027, from 10 am to 5 pm.",
        )}
      >
        <Button asChild variant="brand" size="xl" className="font-semibold">
          <Link to="/actualites/$slug" params={{ slug: "journee-portes-ouvertes" }}>
            {t("Voir le programme", "View the program")}
          </Link>
        </Button>
        <Button asChild variant="inverse" size="xl">
          <Link to="/admissions">{t("Candidater", "Apply")}</Link>
        </Button>
      </CtaBand>
    </>
  );
}
