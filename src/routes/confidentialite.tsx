import { createFileRoute } from "@tanstack/react-router";
import { Container, PageHero, SectionHeading, DemoNotice } from "@/components/site/primitives";
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/confidentialite")({
  head: () => ({
    meta: pageMeta(
      "Confidentialité",
      "Politique de confidentialité du prototype ISAAT Science Pathways : données collectées, finalités, stockage, droits des utilisateurs et cadre juridique camerounais.",
    ),
  }),
  component: ConfidentialitePage,
});

function ConfidentialitePage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        current={t("Confidentialité", "Privacy")}
        eyebrow={t("Confidentialité", "Privacy")}
        title={t("Politique de confidentialité", "Privacy policy")}
        lead={t(
          "Cette page décrit les pratiques réelles du prototype ISAAT Science Pathways en matière de traitement de données personnelles.",
          "This page describes the actual practices of the ISAAT Science Pathways prototype regarding personal data processing.",
        )}
      />
      <section className="py-16 lg:py-24">
        <Container className="max-w-4xl">
          {/* 3.1 Responsable du traitement */}
          <SectionHeading
            eyebrow={t("Responsable du traitement", "Data controller")}
            title={t("Responsable du traitement", "Data controller")}
          />
          <div className="mt-6">
            <blockquote className="border-l-2 border-brand bg-accent pl-4 py-3 text-base leading-relaxed text-foreground">
              <p className="font-semibold mb-2">
                {t("Responsable du traitement", "Data controller")}
              </p>
              <p>
                «{" "}
                {t(
                  "Les éventuels traitements de données personnelles effectués dans le cadre de cette plateforme sont réalisés exclusivement dans le contexte de son fonctionnement pédagogique et démonstratif.",
                  "Any personal data processing carried out within the framework of this platform is performed exclusively in the context of its educational and demonstration operation.",
                )}{" "}
                »
              </p>
              <p className="mt-3">
                «{" "}
                {t(
                  "Cette plateforme constitue un prototype universitaire indépendant. Elle n'est ni une plateforme officielle ni un service administré par l'ISSAT ou l'ENSPY.",
                  "This platform is an independent university prototype. It is neither an official platform nor a service administered by ISSAT or ENSPY.",
                )}{" "}
                »
              </p>
            </blockquote>
            <p className="mt-4 text-sm text-muted-foreground">
              {t(
                "Cette présentation publique neutre ne doit pas être interprétée comme une suppression des obligations légales applicables au véritable responsable du traitement. Aucune identité n'est inventée ni attribuée à une institution sans fondement.",
                "This neutral public presentation must not be interpreted as a waiver of the legal obligations applicable to the actual data controller. No identity is invented or attributed to an institution without basis.",
              )}
            </p>
          </div>

          {/* 3.2 Données collectées */}
          <SectionHeading
            className="mt-16"
            eyebrow={t("Données collectées", "Data collected")}
            title={t("Données collectées", "Data collected")}
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {t(
              "Le site comporte un formulaire de contact susceptible de collecter les données suivantes :",
              "The site includes a contact form that may collect the following data:",
            )}
          </p>
          <ul className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t("Nom et prénom", "Full name")}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t("Adresse e-mail", "Email address")}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Profil du visiteur (candidat, étudiant, parent, entreprise ou partenaire, autre)",
                "Visitor profile (applicant, student, parent, company or partner, other)",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Objet de la demande (candidature, formations, partenariat, recherche, autre)",
                "Subject of the request (application, programs, partnership, research, other)",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Contenu du message (20 à 1500 caractères)",
                "Message content (20 to 1500 characters)",
              )}
            </li>
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">
            {t(
              "Un champ piège invisible (honeypot) est présent pour détecter les soumissions automatisées ; il n'est pas affiché aux visiteurs humains.",
              "An invisible trap field (honeypot) is present to detect automated submissions; it is not displayed to human visitors.",
            )}
          </p>

          <DemoNotice className="mt-6">
            {t(
              "Aucune autre donnée personnelle n'est collectée activement par le site. Les données techniques standards (adresse IP, type de navigateur, pages visitées) peuvent être traitées par l'hébergeur et les services tiers qu'il utilise.",
              "No other personal data is actively collected by the site. Standard technical data (IP address, browser type, visited pages) may be processed by the hosting provider and the third-party services it uses.",
            )}
          </DemoNotice>

          {/* 3.3 Finalités du traitement */}
          <SectionHeading
            className="mt-16"
            eyebrow={t("Finalités du traitement", "Processing purposes")}
            title={t("Finalités du traitement", "Processing purposes")}
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {t(
              "Les données collectées via le formulaire de contact sont traitées pour :",
              "Data collected via the contact form is processed for:",
            )}
          </p>
          <ul className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Réception des demandes adressées à l'école",
                "Receiving requests addressed to the school",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t("Traitement et qualification des messages", "Processing and qualifying messages")}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t("Réponse aux visiteurs par e-mail", "Responding to visitors by email")}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Fonctionnement de la fonctionnalité de contact du prototype",
                "Operation of the prototype's contact functionality",
              )}
            </li>
          </ul>

          {/* 3.4 Stockage des données */}
          <SectionHeading
            className="mt-16"
            eyebrow={t("Stockage des données", "Data storage")}
            title={t("Stockage des données", "Data storage")}
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {t(
              "Le projet utilise <strong>Supabase</strong> (base de données PostgreSQL hébergée) pour stocker les soumissions du formulaire de contact.",
              "The project uses <strong>Supabase</strong> (hosted PostgreSQL database) to store contact form submissions.",
            )}
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {t("Les données enregistrées dans la table ", "Data recorded in the ")}
            <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
              contact_submissions
            </code>
            {t(
              " sont : identifiant unique (UUID), nom complet, adresse e-mail, profil, objet, message, date de création. Le champ piège (honeypot) est également stocké à des fins de détection de robots.",
              " are: unique identifier (UUID), full name, email address, profile, subject, message, creation date. The trap field (honeypot) is also stored for bot detection purposes.",
            )}
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {t(
              "L'accès à la base de données est géré par Supabase. Les clés d'API et la configuration sont stockées dans les variables d'environnement du projet (non exposées côté client).",
              "Database access is managed by Supabase. API keys and configuration are stored in the project's environment variables (not exposed client-side).",
            )}
          </p>

          <DemoNotice className="mt-6">
            {t(
              "Cette description reflète l'architecture technique actuelle du prototype. Aucune déclaration de conformité ou de certification de sécurité n'est faite.",
              "This description reflects the prototype's current technical architecture. No compliance statement or security certification is made.",
            )}
          </DemoNotice>

          {/* 3.5 Conservation */}
          <SectionHeading
            className="mt-16"
            eyebrow={t("Conservation", "Retention")}
            title={t("Conservation des données", "Data retention")}
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {t(
              "Les messages envoyés via le formulaire de contact sont conservés dans la base de données Supabase pour la durée nécessaire au traitement des demandes et à la démonstration du prototype.",
              "Messages sent via the contact form are stored in the Supabase database for the duration necessary to process requests and demonstrate the prototype.",
            )}
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {t(
              "En l'absence de politique de suppression automatique configurée dans ce prototype, les données restent stockées tant que le projet est déployé. Une suppression manuelle peut être effectuée par l'administrateur de la base de données Supabase.",
              "In the absence of an automatic deletion policy configured in this prototype, data remains stored as long as the project is deployed. Manual deletion can be performed by the Supabase database administrator.",
            )}
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {t(
              "Aucune durée de conservation fixe n'est définie contractuellement dans ce prototype pédagogique.",
              "No fixed retention period is contractually defined in this educational prototype.",
            )}
          </p>

          {/* 3.6 Partage des données */}
          <SectionHeading
            className="mt-16"
            eyebrow={t("Partage des données", "Data sharing")}
            title={t("Partage des données", "Data sharing")}
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {t(
              "Les données du formulaire de contact peuvent être transmises aux prestataires techniques suivants :",
              "Contact form data may be transmitted to the following technical service providers:",
            )}
          </p>
          <ul className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              <strong>Supabase</strong> :{" "}
              {t(
                "hébergement de la base de données (stockage des soumissions)",
                "database hosting (submission storage)",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              <strong>{t("Prestataire d'hébergement", "Hosting provider")}</strong> :{" "}
              {t(
                "plateforme de déploiement et d'hébergement de l'application",
                "application deployment and hosting platform",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              <strong>
                {t("Service de notification par e-mail", "Email notification service")}
              </strong>{" "}
              :{" "}
              {t(
                "service d'envoi de notification par e-mail au destinataire du formulaire (voir ",
                "email notification service to the form recipient (see ",
              )}
              <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
                contact.functions.ts
              </code>
              )
            </li>
          </ul>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {t(
              "Ces prestataires traitent les données en tant que sous-traitants pour le compte du responsable du traitement, conformément à leurs propres politiques de confidentialité et conditions d'utilisation. Aucune donnée n'est vendue, louée ou partagée à des fins commerciales.",
              "These providers process data as subcontractors on behalf of the data controller, in accordance with their own privacy policies and terms of use. No data is sold, rented, or shared for commercial purposes.",
            )}
          </p>

          {/* 3.7 Droits des utilisateurs */}
          <SectionHeading
            className="mt-16"
            eyebrow={t("Droits des utilisateurs", "User rights")}
            title={t("Droits des utilisateurs", "User rights")}
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {t(
              "Conformément à la réglementation applicable, notamment la loi n° 2024/017 du 23 décembre 2024 relative à la protection des données à caractère personnel au Cameroun, les personnes concernées disposent des droits suivants :",
              "In accordance with applicable regulations, notably Law No. 2024/017 of 23 December 2024 on personal data protection in Cameroon, data subjects have the following rights:",
            )}
          </p>
          <ul className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              <strong>{t("Droit d'accès :", "Right of access:")}</strong>{" "}
              {t(
                "obtenir la confirmation que des données sont traitées et y accéder",
                "obtain confirmation that data is being processed and access it",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              <strong>{t("Droit de rectification :", "Right to rectification:")}</strong>{" "}
              {t(
                "faire corriger des données inexactes ou incomplètes",
                "have inaccurate or incomplete data corrected",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              <strong>{t("Droit d'effacement :", "Right to erasure:")}</strong>{" "}
              {t(
                "demander la suppression des données dans les conditions prévues par la loi",
                "request deletion of data under conditions provided by law",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              <strong>{t("Droit d'opposition :", "Right to object:")}</strong>{" "}
              {t(
                "s'opposer au traitement pour des motifs légitimes, lorsque celui-ci est applicable",
                "object to processing for legitimate reasons, where applicable",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              <strong>{t("Droit à la limitation :", "Right to restriction:")}</strong>{" "}
              {t(
                "demander la limitation du traitement dans certains cas",
                "request restriction of processing in certain cases",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              <strong>{t("Droit à la portabilité :", "Right to portability:")}</strong>{" "}
              {t(
                "recevoir les données dans un format structuré, couramment utilisé et lisible par machine",
                "receive data in a structured, commonly used, and machine-readable format",
              )}
            </li>
          </ul>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {t(
              "Pour exercer ces droits, vous pouvez utiliser le formulaire de contact en précisant l'objet de votre demande :",
              "To exercise these rights, you can use the contact form specifying the subject of your request:",
            )}
          </p>
          <p className="mt-4">
            <a
              href="/contact?objet=autre"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-ink hover:text-brand"
            >
              {t("Accéder au formulaire de contact →", "Access the contact form →")}
            </a>
          </p>

          {/* 3.8 Cookies */}
          <SectionHeading
            className="mt-16"
            eyebrow={t("Cookies", "Cookies")}
            title={t("Cookies et technologies similaires", "Cookies and similar technologies")}
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {t(
              "Le site utilise les technologies suivantes :",
              "The site uses the following technologies:",
            )}
          </p>
          <ul className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              <strong>
                {t(
                  "Cookies techniques strictement nécessaires :",
                  "Strictly necessary technical cookies:",
                )}
              </strong>{" "}
              {t(
                "TanStack Router (navigation côté client), TanStack Query (cache de données), gestion de la langue (préférence FR/EN)",
                "TanStack Router (client-side navigation), TanStack Query (data cache), language management (FR/EN preference)",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              <strong>
                {t("Stockage local (localStorage) :", "Local storage (localStorage):")}
              </strong>{" "}
              {t(
                "sauvegarde de la préférence de langue, session de démonstration pour les espaces privés (clé ",
                "language preference storage, demo session for private areas (key ",
              )}
              <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
                issat-demo-session
              </code>
              )
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              <strong>{t("Cookies tiers :", "Third-party cookies:")}</strong>{" "}
              {t(
                "l'hébergeur et Supabase peuvent déposer leurs propres cookies pour la gestion de session, la sécurité et l'analytics de leur infrastructure",
                "the hosting provider and Supabase may set their own cookies for session management, security, and their infrastructure analytics",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              <strong>{t("Polices Google Fonts :", "Google Fonts:")}</strong>{" "}
              {t("chargées via ", "loaded via ")}
              <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
                fonts.googleapis.com
              </code>
              {t(" avec ", " with ")}
              <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">preconnect</code>
              {t(
                " ; Google peut collecter des données techniques selon sa propre politique",
                "; Google may collect technical data according to its own policy",
              )}
            </li>
          </ul>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {t(
              "Aucun cookie publicitaire, de suivi analytique (Google Analytics, Matomo, etc.) ou de réseau social n'est déposé par le code du prototype lui-même.",
              "No advertising cookies, analytical tracking (Google Analytics, Matomo, etc.) or social network cookies are set by the prototype code itself.",
            )}
          </p>

          {/* 3.9 Cadre juridique */}
          <SectionHeading
            className="mt-16"
            eyebrow={t("Cadre juridique", "Legal framework")}
            title={t("Cadre juridique applicable", "Applicable legal framework")}
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {t(
              "Ce prototype est développé et hébergé dans un contexte camerounais. La législation applicable en matière de protection des données personnelles est notamment :",
              "This prototype is developed and hosted in a Cameroonian context. The applicable legislation regarding personal data protection includes:",
            )}
          </p>
          <ul className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              <strong>
                {t("Loi n° 2024/017 du 23 décembre 2024", "Law No. 2024/017 of 23 December 2024")}
              </strong>{" "}
              {t(
                "relative à la protection des données à caractère personnel (Cameroun)",
                "on personal data protection (Cameroon)",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Textes d'application et règlements pris pour son exécution",
                "Implementing texts and regulations adopted for its enforcement",
              )}
            </li>
          </ul>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {t(
              "Cette page reflète les pratiques réelles du projet et ne prétend pas garantir automatiquement sa conformité juridique. Le caractère pédagogique et démonstratif du prototype ne dispense pas des obligations légales qui s'appliquent au responsable du traitement effectif.",
              "This page reflects the project's actual practices and does not claim to automatically guarantee its legal compliance. The educational and demonstrative nature of the prototype does not exempt it from legal obligations applicable to the actual data controller.",
            )}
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
