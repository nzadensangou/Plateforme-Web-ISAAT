import { createFileRoute } from "@tanstack/react-router";
import { Container, PageHero, SectionHeading } from "@/components/site/primitives";
import { SCHOOL } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/mentions-legales")({
  head: () => ({
    meta: pageMeta(
      "Mentions légales",
      "Mentions légales du prototype ISAAT Science Pathways : identification, hébergement, propriété intellectuelle et contact.",
    ),
  }),
  component: MentionsLegalesPage,
});

function MentionsLegalesPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        current={t("Mentions légales", "Legal notices")}
        eyebrow={t("Mentions légales", "Legal notices")}
        title={t("Mentions légales", "Legal notices")}
        lead={t(
          "Informations légales relatives au prototype ISAAT Science Pathways.",
          "Legal information regarding the ISAAT Science Pathways prototype.",
        )}
      />
      <section className="py-16 lg:py-24">
        <Container className="max-w-4xl">
          {/* 2.1 Identification du site */}
          <SectionHeading
            eyebrow={t("Identification du site", "Site identification")}
            title={t("Identification du site", "Site identification")}
          />
          <dl className="mt-6 space-y-4 text-base leading-relaxed">
            <div>
              <dt className="font-semibold">{t("Nom :", "Name:")}</dt>
              <dd className="mt-1 text-muted-foreground">ISAAT Science Pathways</dd>
            </div>
            <div>
              <dt className="font-semibold">{t("Nature :", "Nature:")}</dt>
              <dd className="mt-1 text-muted-foreground">
                {t("Prototype pédagogique universitaire", "University educational prototype")}
              </dd>
            </div>
            <div>
              <dt className="font-semibold">{t("Objet :", "Purpose:")}</dt>
              <dd className="mt-1 text-muted-foreground">
                {t(
                  "Conception et démonstration d'une plateforme web institutionnelle dans le cadre d'un projet universitaire en IHM.",
                  "Design and demonstration of an institutional web platform as part of a university HCI project.",
                )}
              </dd>
            </div>
            <div>
              <dt className="font-semibold">{t("Statut :", "Status:")}</dt>
              <dd className="mt-1 text-muted-foreground">
                {t(
                  "Site fictif, non officiel et non affilié à l'ISSAT.",
                  "Fictional site, non-official and not affiliated with ISSAT.",
                )}
              </dd>
            </div>
          </dl>

          {/* 2.2 Contexte universitaire */}
          <SectionHeading
            className="mt-16"
            eyebrow={t("Contexte universitaire", "University context")}
            title={t("Contexte universitaire", "University context")}
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {t(
              "Ce projet a été réalisé dans le cadre des études à l'École Nationale Supérieure Polytechnique de Yaoundé (ENSPY).",
              "This project was carried out as part of studies at the École Nationale Supérieure Polytechnique de Yaoundé (ENSPY).",
            )}
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {t(
              "Il ne saurait être entendu que l'ENSPY est propriétaire du site, qu'elle l'a officiellement publié ou qu'elle en assume la responsabilité juridique.",
              "It should not be understood that ENSPY owns the site, officially published it, or assumes its legal responsibility.",
            )}
          </p>

          {/* 2.3 Responsable de publication */}
          <SectionHeading
            className="mt-16"
            eyebrow={t("Responsable de publication", "Publication manager")}
            title={t("Responsable de publication", "Publication manager")}
          />
          <div className="mt-6">
            <blockquote className="border-l-2 border-brand bg-accent pl-4 py-3 text-base leading-relaxed text-foreground">
              <p className="font-semibold mb-2">
                {t("Responsable de publication", "Publication manager")}
              </p>
              <p>
                «{" "}
                {t(
                  "ISAAT Science Pathways est un prototype pédagogique universitaire indépendant, conçu dans le cadre d'un projet académique. Il ne constitue pas une publication officielle de l'ISSAT ou de l'ENSPY et n'engage pas ces établissements.",
                  "ISAAT Science Pathways is an independent university educational prototype, designed as part of an academic project. It does not constitute an official publication of ISSAT or ENSPY and does not engage these institutions.",
                )}{" "}
                »
              </p>
            </blockquote>
            <p className="mt-4 text-sm text-muted-foreground">
              {t(
                "Le nom personnel de l'étudiant concepteur du projet n'est pas affiché. Aucune coordonnée personnelle n'est indiquée dans cette rubrique.",
                "The student designer's personal name is not displayed. No personal contact information is listed in this section.",
              )}
            </p>
          </div>

          {/* 2.4 Hébergement */}
          <SectionHeading
            className="mt-16"
            eyebrow={t("Hébergement", "Hosting")}
            title={t("Hébergement", "Hosting")}
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {t(
              "Le projet est déployé sur <strong>Lovable</strong> (plateforme de développement d'applications web). Les modalités d'hébergement sont celles fournies par Lovable pour les projets déployés via leur plateforme.",
              "The project is deployed on <strong>Lovable</strong> (web application development platform). Hosting terms are those provided by Lovable for projects deployed via their platform.",
            )}
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {t(
              "Pour toute information technique détaillée sur l'infrastructure d'hébergement, se reporter à la documentation de Lovable : ",
              "For detailed technical information about the hosting infrastructure, refer to the Lovable documentation: ",
            )}
            <a
              href="https://lovable.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-brand-ink hover:text-brand"
            >
              lovable.dev
            </a>
          </p>

          {/* 2.5 Propriété intellectuelle */}
          <SectionHeading
            className="mt-16"
            eyebrow={t("Propriété intellectuelle", "Intellectual property")}
            title={t("Propriété intellectuelle", "Intellectual property")}
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {t(
              "Les contenus, logos, images et autres ressources appartenant à des tiers restent la propriété de leurs détenteurs respectifs.",
              "Content, logos, images and other resources belonging to third parties remain the property of their respective owners.",
            )}
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {t(
              "Le caractère pédagogique du projet ne signifie pas que les droits des tiers sont automatiquement transférés au projet. Toute utilisation de contenus tiers a été faite dans le respect des droits applicables ou à titre d'illustration dans le cadre de la démonstration.",
              "The educational nature of the project does not mean that third-party rights are automatically transferred to the project. Any use of third-party content has been made in compliance with applicable rights or for illustration purposes within the demonstration.",
            )}
          </p>

          {/* 2.6 Contact */}
          <SectionHeading
            className="mt-16"
            eyebrow={t("Contact", "Contact")}
            title={t("Contact", "Contact")}
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {t(
              "Pour toute question relative aux mentions légales, vous pouvez utiliser le formulaire de contact disponible sur le site :",
              "For any questions regarding legal notices, you can use the contact form available on the site:",
            )}
          </p>
          <p className="mt-4">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-ink hover:text-brand"
            >
              {t("Accéder au formulaire de contact →", "Access the contact form →")}
            </a>
          </p>

          <hr className="my-16 border-border" />

          <p className="text-sm text-muted-foreground text-center">
            {t("Dernière mise à jour : décembre 2026", "Last updated: December 2026")}
          </p>
        </Container>
      </section>
    </>
  );
}
