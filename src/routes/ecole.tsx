import { createFileRoute, Link } from "@tanstack/react-router";

import campusImg from "@/assets/campus.jpg";
import pedagogieImg from "@/assets/pedagogie.jpg";
import { Container, CtaBand, PageHero, SectionHeading } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { PEDAGOGY, VALUES } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/ecole")({
  head: () => ({
    meta: pageMeta(
      "L'institut : vision, mission et valeurs",
      "Discover the vision, mission, values and pedagogical approach of ISSAT, Institut Supérieur des Sciences Appliquées et de Technologie in Yaoundé, Cameroon. Provisional content.",
    ),
  }),
  component: EcolePage,
});

function EcolePage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        current={t("L'institut", "The Institute")}
        eyebrow={t("L'institut", "The Institute")}
        title={t(
          "Former des esprits rigoureux pour un numérique digne de confiance.",
          "Training rigorous minds for a trustworthy digital world.",
        )}
        lead={t(
          "L'ISSAT est un établissement d'enseignement supérieur camerounais, installé à Yaoundé, consacré à deux disciplines qui façonnent notre époque : la science des données et la sécurité informatique.",
          "ISSAT is a Cameroonian higher education institution, located in Yaoundé, dedicated to two disciplines that shape our time: data science and cybersecurity.",
        )}
      />

      <section className="py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <article>
            <SectionHeading
              eyebrow={t("Notre vision", "Our vision")}
              title={t(
                "Un monde numérique que chacun peut comprendre et auquel chacun peut se fier.",
                "A digital world that everyone can understand and trust.",
              )}
            />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {t(
                "Les décisions s'appuient de plus en plus sur des données, et nos activités sur des systèmes connectés. Nous pensons que ces outils doivent rester explicables, vérifiables et sûrs.",
                "Decisions increasingly rely on data, and our activities on connected systems. We believe these tools must remain explainable, verifiable and safe.",
              )}
            </p>
          </article>
          <article>
            <SectionHeading
              eyebrow={t("Notre mission", "Our mission")}
              title={t(
                "Transmettre la méthode scientifique et le sens des responsabilités.",
                "Transmitting the scientific method and a sense of responsibility.",
              )}
            />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {t(
                "Nous formons, de la licence au master 2, des professionnels capables d'analyser un problème, de construire une solution solide et d'en assumer les conséquences, au service de l'innovation au Cameroun, en Afrique et au-delà.",
                "We train, from bachelor's to master's level, professionals capable of analyzing a problem, building a solid solution and assuming its consequences, in service of innovation in Cameroon, Africa and beyond.",
              )}
            </p>
          </article>
        </Container>
      </section>

      <section className="bg-secondary py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow={t("Nos valeurs", "Our values")}
            title={t(
              "Quatre principes qui guident nos choix.",
              "Four principles that guide our choices.",
            )}
          />
          <ol className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value, index) => (
              <li key={value.title} className="reveal bg-card p-8">
                <p className="font-mono text-xs text-brand-ink">0{index + 1}</p>
                <h3 className="mt-6 font-display text-2xl font-medium">
                  {t(value.title, value.titleEn)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {t(value.text, value.textEn)}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={t("Approche pédagogique", "Pedagogical approach")}
              title={t(
                "Apprendre en faisant, progresser en étant accompagné.",
                "Learning by doing, progressing with support.",
              )}
              lead={t(
                "Notre pédagogie alterne cours fondamentaux, travaux pratiques et projets en équipe.",
                "Our pedagogy alternates fundamental courses, practical work and team projects.",
              )}
            />
            <img
              src={pedagogieImg}
              alt={t(
                "Une enseignante présente un schéma à un amphithéâtre d'étudiants attentifs.",
                "A teacher presents a diagram to an amphitheater of attentive students.",
              )}
              loading="lazy"
              width={1200}
              height={900}
              className="reveal mt-10 aspect-[4/3] w-full object-cover"
            />
          </div>
          <ul className="grid content-start gap-x-10 sm:grid-cols-2 lg:col-span-7">
            {PEDAGOGY.map((item) => (
              <li key={item.title} className="border-t border-border py-8">
                <h3 className="font-display text-xl font-medium">{t(item.title, item.titleEn)}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {t(item.text, item.textEn)}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-border py-20 lg:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-6">
            <img
              src={campusImg}
              alt={t(
                "La bibliothèque du campus, vaste et lumineuse, avec ses longues tables de travail.",
                "The campus library, vast and bright, with its long work tables.",
              )}
              loading="lazy"
              width={1200}
              height={900}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={t("Notre ambition", "Our ambition")}
              title={t(
                "Devenir une référence pour la qualité de ses diplômés, pas pour sa taille.",
                "Becoming a reference for the quality of its graduates, not for its size.",
              )}
            />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {t(
                "Nous faisons le choix de promotions à taille humaine et d'une progression exigeante. Notre ambition pour les années à venir : renforcer les liens entre nos laboratoires et nos enseignements, et former des talents qui portent l'innovation technologique au Cameroun, en Afrique centrale et à l'international.",
                "We choose human-scale classes and demanding progression. Our ambition for the coming years: strengthen the links between our laboratories and our teaching, and train talents who drive technological innovation in Cameroon, Central Africa and internationally.",
              )}
            </p>
            <p className="mt-6 text-sm text-muted-foreground">
              {t(
                "Contenu provisoire — informations à confirmer par l'administration de l'ISSAT.",
                "Provisional content — information to be confirmed by ISSAT administration.",
              )}
            </p>
          </div>
        </Container>
      </section>

      <CtaBand
        title={t("Envie d'aller plus loin ?", "Want to go further?")}
        text={t(
          "Découvrez le détail des deux filières et de leurs trois niveaux.",
          "Discover the details of the two programs and their three levels.",
        )}
      >
        <Button asChild variant="brand" size="xl" className="font-semibold">
          <Link to="/formations">{t("Découvrir nos formations", "Discover our programs")}</Link>
        </Button>
        <Button asChild variant="inverse" size="xl">
          <Link to="/vie-etudiante">{t("Voir la vie étudiante", "View student life")}</Link>
        </Button>
      </CtaBand>
    </>
  );
}
