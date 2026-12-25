import { createFileRoute, Link } from "@tanstack/react-router";
import { Briefcase, GraduationCap, LogIn, Users } from "lucide-react";
import type { ReactNode } from "react";

import campusImg from "@/assets/campus.jpg";
import heroImg from "@/assets/hero.jpg";
import pedagogieImg from "@/assets/pedagogie.jpg";
import rechercheImg from "@/assets/recherche.jpg";
import vieImg from "@/assets/vie-etudiante.jpg";
import { NewsCard, ProgrammeCard } from "@/components/site/cards";
import {
  Arrow,
  Container,
  CtaBand,
  DemoNotice,
  Eyebrow,
  SectionHeading,
  arrowLinkClass,
} from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import {
  KEY_FIGURES,
  NEWS,
  PROGRAMMES,
  RESEARCH_AREAS,
  SCHOOL,
  TESTIMONIALS,
} from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";

// Pas d'og:image ici : l'hébergement fournit l'aperçu de partage du projet.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "Sciences des données et sécurité informatique",
      "ISSAT (Institut Supérieur des Sciences Appliquées et de Technologie) : Data Science et Sécurité informatique, de la licence au master 2. Contenu provisoire.",
    ),
  }),
  component: Index,
});

const tileClass =
  "group flex h-full flex-col border border-border bg-card p-6 transition-colors hover:border-foreground focus-visible:border-foreground";

function Tile({
  icon,
  title,
  text,
  action,
}: {
  icon: ReactNode;
  title: string;
  text: string;
  action: string;
}) {
  return (
    <>
      <span
        aria-hidden="true"
        className="flex size-11 items-center justify-center bg-accent text-brand-ink [&_svg]:size-5"
      >
        {icon}
      </span>
      <h3 className="mt-5 font-display text-xl font-medium">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
        {action} <Arrow />
      </span>
    </>
  );
}

function Index() {
  const { t } = useLanguage();

  const latest = [...NEWS]
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((n) => n.type === "actualite");
  const nextEvent = [...NEWS]
    .filter((n) => n.type === "evenement")
    .sort((a, b) => a.date.localeCompare(b.date))[0];
  const featured = nextEvent ? [...latest.slice(0, 2), nextEvent] : latest.slice(0, 3);
  const testimonial = TESTIMONIALS[0];

  return (
    <>
      {/* Héro */}
      <section className="relative isolate flex min-h-[38rem] items-end bg-ink text-ink-foreground lg:min-h-[44rem]">
        <img
          src={heroImg}
          alt={t(
            "Le campus de l'ISSAT à la tombée du jour : un bâtiment de pierre claire et de verre, éclairé de l'intérieur, devant lequel passent des étudiants.",
            "The ISSAT campus at dusk: a light stone and glass building, lit from within, with students passing in front.",
          )}
          fetchPriority="high"
          width={1920}
          height={1080}
          className="absolute inset-0 -z-20 size-full object-cover object-[70%_center]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/80 to-ink/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-ink/90 to-transparent"
        />
        <Container className="pb-16 pt-28 lg:pb-24">
          <div className="max-w-3xl">
            <DemoNotice className="rise-in -mt-18 relative -top-20">
              {t(
                "Prototype pédagogique universitaire — site fictif non officiel, non affilié à l'ISSAT et non validé par sa direction.",
                "University educational prototype — fictional non-official site, not affiliated with ISSAT and not validated by its administration.",
              )}
            </DemoNotice>
            <div className="rise-in rise-in-2 mt-3">
              <Eyebrow inverse>{t(SCHOOL.baseline, SCHOOL.baselineEn)}</Eyebrow>
            </div>
            <h1 className="rise-in rise-in-2 mt-6 font-display text-5xl font-medium leading-[1.02] tracking-tight text-balance sm:text-6xl lg:text-7xl">
              {t(SCHOOL.slogan, SCHOOL.sloganEn)}
            </h1>
            <p className="rise-in rise-in-3 mt-7 max-w-xl text-lg leading-relaxed text-ink-foreground/90 text-pretty">
              {t(
                "ISSAT forme les scientifiques des données et les spécialistes de la sécurité informatique dont la société a besoin, de la licence au master 2.",
                "ISSAT trains the data scientists and cybersecurity specialists that society needs, from bachelor's to master's level.",
              )}
            </p>
            <div className="rise-in rise-in-3 mt-9 flex flex-wrap gap-3">
              <Button asChild variant="brand" size="xl" className="font-semibold">
                <Link to="/formations">
                  {t("Découvrir nos formations", "Discover our programs")}
                </Link>
              </Button>
              <Button asChild variant="inverse" size="xl">
                <Link to="/admissions">{t("Candidater", "Apply")}</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Repères */}
      <section aria-labelledby="reperes" className="border-b border-border">
        <Container className="py-10">
          <h2 id="reperes" className="sr-only">
            {t("L'école en quelques repères", "The school in a few figures")}
          </h2>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {KEY_FIGURES.map((figure) => (
              <div
                key={figure.label}
                className="flex flex-col-reverse border-l-2 border-brand pl-4"
              >
                <dt className="mt-1 text-sm text-muted-foreground">
                  {t(figure.label, figure.labelEn)}
                </dt>
                <dd className="font-display text-4xl font-medium tracking-tight">{figure.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Présentation */}
      <section className="py-20 lg:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={t("Notre ambition", "Our ambition")}
              title={t(
                "Une école scientifique où la rigueur se met au service de la confiance.",
                "A scientific school where rigor serves trust.",
              )}
              lead={t(
                "Les données orientent les décisions, les systèmes numériques portent nos vies quotidiennes. Nous formons celles et ceux qui sauront les comprendre, les expliquer et les protéger.",
                "Data guides decisions, digital systems carry our daily lives. We train those who will know how to understand, explain, and protect them.",
              )}
            />
            <ul className="mt-8 space-y-3 text-base">
              {[
                t("Un socle scientifique exigeant", "A demanding scientific foundation"),
                t("Des projets concrets à chaque semestre", "Concrete projects every semester"),
                t(
                  "La recherche accessible dès le master",
                  "Research accessible from master's level",
                ),
              ].map((point) => (
                <li key={point} className="flex items-baseline gap-3">
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 -translate-y-0.5 bg-brand"
                  />
                  {point}
                </li>
              ))}
            </ul>
            <Link to="/ecole" className={`${arrowLinkClass} mt-10`}>
              {t("Découvrir l'école", "Discover the school")} <Arrow />
            </Link>
          </div>
          <div className="reveal lg:col-span-6">
            <img
              src={pedagogieImg}
              alt={t(
                "Une enseignante présente un schéma à un amphithéâtre d'étudiants attentifs.",
                "A teacher presents a diagram to an amphitheater of attentive students.",
              )}
              loading="lazy"
              width={1200}
              height={900}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </Container>
      </section>

      {/* Formations */}
      <section className="bg-secondary py-20 lg:py-28">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow={t("Formations", "Programs")}
              title={t(
                "Deux filières, trois niveaux, un même niveau d'exigence.",
                "Two tracks, three levels, the same level of excellence.",
              )}
              lead={t(
                "Chaque filière se suit en licence, en master 1 puis en master 2.",
                "Each track is followed in bachelor's, then master's 1 and master's 2.",
              )}
            />
            <Link to="/formations" className={`${arrowLinkClass} self-start lg:self-end`}>
              {t("Comparer les formations", "Compare programs")} <Arrow />
            </Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {PROGRAMMES.map((programme) => (
              <ProgrammeCard key={programme.slug} programme={programme} />
            ))}
          </div>
        </Container>
      </section>

      {/* Parcours par profil */}
      <section className="py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow={t("Vous êtes", "You are")}
            title={t(
              "Allez directement à ce qui vous concerne.",
              "Go directly to what concerns you.",
            )}
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <li className="reveal">
              <Link to="/admissions" className={tileClass}>
                <Tile
                  icon={<GraduationCap />}
                  title={t("Candidat", "Applicant")}
                  text={t(
                    "Étapes, conditions et calendrier pour préparer votre dossier.",
                    "Steps, conditions and calendar to prepare your application.",
                  )}
                  action={t("Voir les admissions", "View admissions")}
                />
              </Link>
            </li>
            <li className="reveal">
              <Link to="/vie-etudiante" className={tileClass}>
                <Tile
                  icon={<Users />}
                  title={t("Parent", "Parent")}
                  text={t(
                    "Le campus, l'accompagnement et le quotidien des étudiants.",
                    "The campus, support and daily life of students.",
                  )}
                  action={t("Découvrir la vie étudiante", "Discover student life")}
                />
              </Link>
            </li>
            <li className="reveal">
              <Link to="/contact" search={{ profil: "entreprise" }} className={tileClass}>
                <Tile
                  icon={<Briefcase />}
                  title={t("Entreprise ou partenaire", "Company or partner")}
                  text={t(
                    "Proposer un stage, une alternance ou un projet commun.",
                    "Offer an internship, apprenticeship or joint project.",
                  )}
                  action={t("Écrire à l'institut", "Write to the institute")}
                />
              </Link>
            </li>
            <li className="reveal">
              <Link to="/connexion" className={tileClass}>
                <Tile
                  icon={<LogIn />}
                  title={t("Étudiant", "Student")}
                  text={t("Accédez à votre espace.", "Access your space.")}
                  action={t("Se connecter", "Log in")}
                />
              </Link>
            </li>
          </ul>
        </Container>
      </section>

      {/* Recherche */}
      <section className="bg-ink py-20 text-ink-foreground lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-5">
            <img
              src={rechercheImg}
              alt={t(
                "Deux chercheurs échangent devant un tableau vitré couvert de schémas, près d'une baie de calcul.",
                "Two researchers exchange in front of a glass board covered with diagrams, near a compute rack.",
              )}
              loading="lazy"
              width={1200}
              height={900}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="lg:col-span-7">
            <SectionHeading
              inverse
              eyebrow={t("Recherche et innovation", "Research and innovation")}
              title={t(
                "La recherche nourrit chaque cours, chaque projet.",
                "Research feeds every course, every project.",
              )}
              lead={t(
                "Nos laboratoires travaillent sur des questions que nos étudiants rencontreront dans leur métier.",
                "Our laboratories work on questions that our students will encounter in their careers.",
              )}
            />
            <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {RESEARCH_AREAS.map((area, index) => (
                <li key={area.title} className="border-t border-ink-border pt-5">
                  <p className="font-mono text-xs text-brand">0{index + 1}</p>
                  <h3 className="mt-2 font-display text-xl font-medium">
                    {t(area.title, area.titleEn)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {t(area.text, area.textEn)}
                  </p>
                </li>
              ))}
            </ul>
            <Link to="/recherche" className={`${arrowLinkClass} mt-10 hover:text-brand`}>
              {t("Explorer la recherche", "Explore research")} <Arrow />
            </Link>
          </div>
        </Container>
      </section>

      {/* Vie étudiante */}
      <section className="py-20 lg:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={t("Vie étudiante", "Student life")}
              title={t(
                "Un campus où l'on apprend aussi les uns des autres.",
                "A campus where we also learn from each other.",
              )}
              lead={t(
                "Douze associations, des espaces de travail ouverts tard et un accompagnement attentif tout au long du parcours.",
                "Twelve associations, late-opening workspaces and attentive support throughout the journey.",
              )}
            />
            {testimonial ? (
              <figure className="mt-10 border-l-2 border-brand pl-6">
                <blockquote className="font-display text-xl italic leading-snug">
                  « {t(testimonial.quote, testimonial.quoteEn)} »
                </blockquote>
                <figcaption className="mt-4 text-sm text-muted-foreground">
                  {t("{name}, {role} — témoignage fictif", "{name}, {role} — fictional testimonial")
                    .replace("{name}", testimonial.name)
                    .replace("{role}", t(testimonial.role, testimonial.roleEn))}
                </figcaption>
              </figure>
            ) : null}
            <Link to="/vie-etudiante" className={`${arrowLinkClass} mt-10`}>
              {t("Découvrir la vie sur le campus", "Discover campus life")} <Arrow />
            </Link>
          </div>
          <div className="reveal grid grid-cols-5 gap-4 lg:col-span-7">
            <img
              src={vieImg}
              alt={t(
                "Cinq étudiants discutent en riant, assis sur les marches et la pelouse du campus.",
                "Five students chatting and laughing, sitting on the campus steps and lawn.",
              )}
              loading="lazy"
              width={1200}
              height={900}
              className="col-span-3 aspect-[4/5] size-full object-cover"
            />
            <img
              src={campusImg}
              alt={t(
                "La bibliothèque du campus, vaste et lumineuse, avec ses longues tables de travail.",
                "The campus library, vast and bright, with its long work tables.",
              )}
              loading="lazy"
              width={1200}
              height={900}
              className="col-span-2 mt-12 aspect-[3/5] size-full object-cover"
            />
          </div>
        </Container>
      </section>

      {/* Actualités */}
      <section className="border-t border-border py-20 lg:py-28">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow={t("Actualités", "News")}
              title={t("La vie de l'école, en ce moment.", "School life, right now.")}
            />
            <Link to="/actualites" className={`${arrowLinkClass} self-start lg:self-end`}>
              {t("Toutes les actualités", "All news")} <Arrow />
            </Link>
          </div>
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {featured.map((item) => (
              <li key={item.slug}>
                <NewsCard item={item} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand
        title={t(
          "Les candidatures 2027 ouvrent le 11 janvier.",
          "Applications for 2027 open on January 11.",
        )}
        text={t(
          "Consultez les étapes et le calendrier, puis demandez votre dossier.",
          "Check the steps and calendar, then request your application package.",
        )}
      >
        <Button asChild variant="brand" size="xl" className="font-semibold">
          <Link to="/admissions">{t("Candidater", "Apply")}</Link>
        </Button>
        <Button asChild variant="inverse" size="xl">
          <Link to="/contact">{t("Poser une question", "Ask a question")}</Link>
        </Button>
      </CtaBand>
    </>
  );
}
