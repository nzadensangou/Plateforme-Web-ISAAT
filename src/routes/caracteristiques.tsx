import { createFileRoute } from "@tanstack/react-router";
import { Container, PageHero, SectionHeading, DemoNotice } from "@/components/site/primitives";
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/caracteristiques")({
  head: () => ({
    meta: pageMeta(
      "Caractéristiques",
      "Technical and functional specifications of the ISAAT Science Pathways prototype: technologies, features, user spaces, compatibility and languages.",
    ),
  }),
  component: CaracteristiquesPage,
});

function CaracteristiquesPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        current={t("Caractéristiques", "Features")}
        eyebrow={t("Caractéristiques", "Features")}
        title={t(
          "Caractéristiques techniques et fonctionnelles",
          "Technical and functional specifications",
        )}
        lead={t(
          "Présentation transparente de l'architecture, des technologies et des fonctionnalités du prototype ISAAT Science Pathways.",
          "Transparent presentation of the architecture, technologies, and features of the ISAAT Science Pathways prototype.",
        )}
      />
      <section className="py-16 lg:py-24">
        <Container className="max-w-4xl">
          {/* 4.1 Présentation générale */}
          <SectionHeading
            eyebrow={t("Présentation générale", "General overview")}
            title={t("Présentation générale", "General overview")}
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {t(
              "ISAAT Science Pathways est un prototype de plateforme web institutionnelle destiné à illustrer la centralisation des informations et services d'un établissement d'enseignement supérieur.",
              "ISAAT Science Pathways is an institutional web platform prototype designed to illustrate the centralization of information and services of a higher education institution.",
            )}
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {t(
              "Ce prototype a été réalisé dans le cadre d'un projet universitaire en IHM (Interaction Homme-Machine) à l'École Nationale Supérieure Polytechnique de Yaoundé (ENSPY). Il prend l'ISSAT comme établissement de référence pour concevoir une plateforme institutionnelle fictive.",
              "This prototype was developed as part of a university HCI (Human-Computer Interaction) project at the École Nationale Supérieure Polytechnique de Yaoundé (ENSPY). It uses ISSAT as a reference institution to design a fictional institutional platform.",
            )}
          </p>

          {/* 4.2 Objectifs */}
          <SectionHeading
            className="mt-16"
            eyebrow={t("Objectifs", "Objectives")}
            title={t("Objectifs du prototype", "Prototype objectives")}
          />
          <ul className="mt-6 space-y-3 text-base leading-relaxed text-muted-foreground">
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Présenter l'établissement de manière structurée",
                "Present the institution in a structured way",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Faciliter l'accès aux informations académiques",
                "Facilitate access to academic information",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Proposer une navigation claire et cohérente",
                "Provide clear and consistent navigation",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Illustrer les possibilités d'une plateforme universitaire moderne",
                "Illustrate the possibilities of a modern university platform",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Organiser les services selon les différents profils d'utilisateurs",
                "Organize services according to different user profiles",
              )}
            </li>
          </ul>

          {/* 4.3 Technologies utilisées */}
          <SectionHeading
            className="mt-16"
            eyebrow={t("Technologies utilisées", "Technologies used")}
            title={t("Technologies utilisées", "Technologies used")}
          />
          <dl className="mt-6 space-y-6 text-base leading-relaxed">
            <div>
              <dt className="font-semibold">{t("Frontend", "Frontend")}</dt>
              <dd className="mt-2 text-muted-foreground">
                <ul className="space-y-1 list-disc list-inside">
                  <li>
                    <strong>React 19</strong> ({t("avec TypeScript", "with TypeScript")})
                  </li>
                  <li>
                    <strong>TanStack Router</strong> (
                    {t(
                      "routage côté client, file-based routing",
                      "client-side routing, file-based routing",
                    )}
                    )
                  </li>
                  <li>
                    <strong>TanStack Query</strong> (
                    {t(
                      "gestion d'état serveur, cache, mutations",
                      "server state management, cache, mutations",
                    )}
                    )
                  </li>
                  <li>
                    <strong>TanStack React Start</strong> (
                    {t("SSR, Server Functions", "SSR, Server Functions")})
                  </li>
                  <li>
                    <strong>Tailwind CSS v4</strong> (
                    {t(
                      "utilitaire CSS, design system avec tokens oklch",
                      "CSS utility, design system with oklch tokens",
                    )}
                    )
                  </li>
                  <li>
                    <strong>Radix UI / shadcn/ui</strong> (
                    {t("composants accessibles non stylés", "unstyled accessible components")})
                  </li>
                  <li>
                    <strong>Lucide React</strong> ({t("icônes", "icons")})
                  </li>
                  <li>
                    <strong>Zod</strong> ({t("validation de schémas", "schema validation")})
                  </li>
                  <li>
                    <strong>React Hook Form</strong> (
                    {t("gestion de formulaires", "form management")})
                  </li>
                  <li>
                    <strong>Hookform Resolvers</strong> (
                    {t("intégration Zod + RHF", "Zod + RHF integration")})
                  </li>
                </ul>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">{t("Backend / API", "Backend / API")}</dt>
              <dd className="mt-2 text-muted-foreground">
                <ul className="space-y-1 list-disc list-inside">
                  <li>
                    <strong>TanStack React Start Server Functions</strong> (
                    {t("API routes, exécution serveur", "API routes, server execution")})
                  </li>
                  <li>
                    <strong>TypeScript</strong> (
                    {t("partagé client/serveur", "shared client/server")})
                  </li>
                </ul>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">{t("Base de données", "Database")}</dt>
              <dd className="mt-2 text-muted-foreground">
                <ul className="space-y-1 list-disc list-inside">
                  <li>
                    <strong>Supabase</strong> ({t("PostgreSQL hébergé", "hosted PostgreSQL")})
                  </li>
                  <li>
                    {t("Table", "Table")}{" "}
                    <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
                      contact_submissions
                    </code>{" "}
                    {t("pour le formulaire de contact", "for the contact form")}
                  </li>
                  <li>
                    {t(
                      "Client Supabase Admin (clé service) pour les écritures serveur",
                      "Supabase Admin Client (service key) for server writes",
                    )}
                  </li>
                </ul>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">{t("Authentification", "Authentication")}</dt>
              <dd className="mt-2 text-muted-foreground">
                <ul className="space-y-1 list-disc list-inside">
                  <li>
                    <strong>{t("Système de démonstration", "Demo system")}</strong> :{" "}
                    {t("comptes fictifs codés en dur", "hardcoded fictional accounts")} (
                    <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
                      demo-auth.ts
                    </code>
                    )
                  </li>
                  <li>
                    {t("Deux rôles :", "Two roles:")}{" "}
                    <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
                      etudiant
                    </code>{" "}
                    {t("et", "and")}{" "}
                    <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
                      administration
                    </code>
                  </li>
                  <li>
                    {t("Session stockée dans", "Session stored in")}{" "}
                    <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
                      localStorage
                    </code>{" "}
                    ({t("clé", "key")}{" "}
                    <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
                      issat-demo-session
                    </code>
                    )
                  </li>
                  <li>
                    <strong>{t("Aucune sécurité réelle", "No real security")}</strong> :{" "}
                    {t(
                      "pas de hachage, pas de JWT, pas de vérification serveur",
                      "no hashing, no JWT, no server verification",
                    )}
                  </li>
                </ul>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">
                {t("Hébergement et déploiement", "Hosting and deployment")}
              </dt>
              <dd className="mt-2 text-muted-foreground">
                <ul className="space-y-1 list-disc list-inside">
                  <li>
                    <strong>Lovable</strong> (
                    {t(
                      "plateforme de développement et déploiement",
                      "development and deployment platform",
                    )}
                    )
                  </li>
                  <li>
                    {t(
                      "Build Vite + SSR via TanStack Start",
                      "Vite build + SSR via TanStack Start",
                    )}
                  </li>
                  <li>
                    {t(
                      "Variables d'environnement gérées par Lovable (secrets)",
                      "Environment variables managed by Lovable (secrets)",
                    )}
                  </li>
                </ul>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">{t("Outils de développement", "Development tools")}</dt>
              <dd className="mt-2 text-muted-foreground">
                <ul className="space-y-1 list-disc list-inside">
                  <li>
                    <strong>Bun</strong> (
                    {t("runtime, package manager", "runtime, package manager")})
                  </li>
                  <li>
                    <strong>Vite</strong> ({t("build, dev server", "build, dev server")})
                  </li>
                  <li>
                    <strong>ESLint</strong> ({t("linting", "linting")})
                  </li>
                  <li>
                    <strong>Prettier</strong> ({t("formatage", "formatting")})
                  </li>
                  <li>
                    <strong>Vitest</strong> ({t("tests unitaires", "unit tests")})
                  </li>
                  <li>
                    <strong>Drizzle ORM</strong> (
                    {t("configuré, migrations dans", "configured, migrations in")}{" "}
                    <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
                      drizzle/
                    </code>
                    )
                  </li>
                </ul>
              </dd>
            </div>
          </dl>

          <DemoNotice className="mt-8">
            {t(
              "Cette liste reflète les technologies effectivement utilisées dans le code source au moment de la rédaction. Le prototype peut évoluer dans le cadre du travail pédagogique.",
              "This list reflects the technologies actually used in the source code at the time of writing. The prototype may evolve as part of the educational work.",
            )}
          </DemoNotice>

          {/* 4.4 Fonctionnalités */}
          <SectionHeading
            className="mt-16"
            eyebrow={t("Fonctionnalités", "Features")}
            title={t("Fonctionnalités", "Features")}
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            <strong>
              {t(
                "Fonctionnalités opérationnelles (implémentées et testées) :",
                "Operational features (implemented and tested):",
              )}
            </strong>
          </p>
          <ul className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Navigation sur les pages publiques (accueil, école, formations, admissions, recherche, vie étudiante, actualités, contact)",
                "Navigation on public pages (home, school, programs, admissions, research, student life, news, contact)",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Consultation des informations institutionnelles (filières, niveaux, calendrier, actualités)",
                "Access to institutional information (programs, levels, calendar, news)",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Recherche full-text côté client (dialog de recherche avec index des pages)",
                "Client-side full-text search (search dialog with page index)",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Gestion des langues (français / anglais, persistance dans localStorage)",
                "Language management (French / English, persistence in localStorage)",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Formulaire de contact avec validation (Zod), envoi via Server Function, stockage Supabase, notification e-mail (Lovable)",
                "Contact form with validation (Zod), submission via Server Function, Supabase storage, email notification (Lovable)",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Authentification de démonstration (comptes fictifs, redirection vers espaces selon rôle)",
                "Demo authentication (fictional accounts, redirect to spaces by role)",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Espace étudiant : tableau de bord, emploi du temps, notes, documents (données fictives)",
                "Student space: dashboard, schedule, grades, documents (fictional data)",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Espace administration : tableau de bord, gestion étudiants, enseignants, formations, actualités, annonces, comptes (données fictives)",
                "Admin space: dashboard, student management, teachers, programs, news, announcements, accounts (fictional data)",
              )}
            </li>
          </ul>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            <strong>
              {t("Fonctionnalités en démonstration / partielles :", "Demo / partial features:")}
            </strong>
          </p>
          <ul className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Authentification : système de démo uniquement, aucune sécurité réelle",
                "Authentication: demo system only, no real security",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Espaces privés : interfaces de démonstration avec données statiques (pas de CRUD réel)",
                "Private spaces: demo interfaces with static data (no real CRUD)",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Paiement en ligne, inscription administrative, dépôt de dossier : non implémentés",
                "Online payment, administrative registration, file submission: not implemented",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              {t(
                "Notifications temps réel, messagerie interne : non implémentés",
                "Real-time notifications, internal messaging: not implemented",
              )}
            </li>
          </ul>

          {/* 4.5 Espaces utilisateurs */}
          <SectionHeading
            className="mt-16"
            eyebrow={t("Espaces utilisateurs", "User spaces")}
            title={t("Organisation par profils utilisateurs", "Organization by user profiles")}
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {t(
              "La plateforme prévoit une organisation par profils avec authentification centralisée et permissions propres à chaque rôle :",
              "The platform provides organization by profiles with centralized authentication and role-specific permissions:",
            )}
          </p>
          <dl className="mt-6 space-y-6 text-base leading-relaxed">
            <div>
              <dt className="font-semibold">{t("Étudiant", "Student")}</dt>
              <dd className="mt-2 text-muted-foreground">
                {t("Accès :", "Access:")}{" "}
                <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
                  /espace-etudiant/*
                </code>
                <br />
                {t("Compte de démo :", "Demo account:")}{" "}
                <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
                  nadege.mbarga@etu.issat.example
                </code>{" "}
                /{" "}
                <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">demo-2026</code>
                <br />
                {t(
                  "Fonctionnalités : tableau de bord, emploi du temps, notes, documents (données fictives)",
                  "Features: dashboard, schedule, grades, documents (fictional data)",
                )}
              </dd>
            </div>
            <div>
              <dt className="font-semibold">{t("Enseignant", "Teacher")}</dt>
              <dd className="mt-2 text-muted-foreground">
                {t(
                  "Prévu dans l'architecture (rôle non encore implémenté dans l'authentification de démo). L'espace enseignant n'est pas accessible dans le prototype actuel.",
                  "Planned in the architecture (role not yet implemented in demo authentication). The teacher space is not accessible in the current prototype.",
                )}
              </dd>
            </div>
            <div>
              <dt className="font-semibold">{t("Administration", "Administration")}</dt>
              <dd className="mt-2 text-muted-foreground">
                {t("Accès :", "Access:")}{" "}
                <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
                  /espace-administration/*
                </code>
                <br />
                {t("Compte de démo :", "Demo account:")}{" "}
                <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
                  admin@issat.example
                </code>{" "}
                /{" "}
                <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">demo-admin</code>
                <br />
                {t(
                  "Fonctionnalités : tableau de bord, gestion étudiants, enseignants, formations, actualités, annonces, comptes (données fictives)",
                  "Features: dashboard, student management, teachers, programs, news, announcements, accounts (fictional data)",
                )}
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-sm text-muted-foreground">
            {t(
              "L'accès aux espaces privés repose sur une authentification centralisée (",
              "Access to private spaces relies on centralized authentication (",
            )}
            <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">demo-auth.ts</code>
            {t(") et des permissions propres à chaque rôle. ", ") and role-specific permissions. ")}
            <strong>{t("État actuel :", "Current state:")}</strong>{" "}
            {t(
              "seuls les rôles « étudiant » et « administration » sont fonctionnels dans la démo ; le rôle « enseignant » est prévu mais non implémenté.",
              'only the "student" and "administration" roles are functional in the demo; the "teacher" role is planned but not implemented.',
            )}
          </p>

          {/* 4.6 Compatibilité */}
          <SectionHeading
            className="mt-16"
            eyebrow={t("Compatibilité", "Compatibility")}
            title={t("Compatibilité navigateurs et appareils", "Browser and device compatibility")}
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {t(
              "Le prototype a été testé sur les configurations suivantes :",
              "The prototype has been tested on the following configurations:",
            )}
          </p>
          <ul className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              <strong>{t("Desktop :", "Desktop:")}</strong>{" "}
              {t(
                "Chrome 120+, Firefox 120+, Safari 17+, Edge 120+",
                "Chrome 120+, Firefox 120+, Safari 17+, Edge 120+",
              )}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              <strong>{t("Mobile :", "Mobile:")}</strong>{" "}
              {t("Chrome Android 120+, Safari iOS 17+", "Chrome Android 120+, Safari iOS 17+")}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              <strong>{t("Résolutions :", "Resolutions:")}</strong>{" "}
              {t(
                "320px à 1920px+ (responsive, breakpoints Tailwind sm/md/lg/xl/2xl)",
                "320px to 1920px+ (responsive, Tailwind breakpoints sm/md/lg/xl/2xl)",
              )}
            </li>
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">
            {t(
              "Le site utilise des fonctionnalités web modernes (ES2022+, CSS Grid, Flexbox, variables CSS oklch). Les navigateurs obsolètes (IE11, anciennes versions mobiles) ne sont pas pris en charge.",
              "The site uses modern web features (ES2022+, CSS Grid, Flexbox, oklch CSS variables). Obsolete browsers (IE11, old mobile versions) are not supported.",
            )}
          </p>

          {/* 4.7 Langues */}
          <SectionHeading
            className="mt-16"
            eyebrow={t("Langues", "Languages")}
            title={t("Langues disponibles", "Available languages")}
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {t(
              "Le prototype prend en charge deux langues :",
              "The prototype supports two languages:",
            )}
          </p>
          <ul className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              <strong>{t("Français (FR)", "French (FR)")}</strong> :{" "}
              {t("langue par défaut, contenu complet", "default language, complete content")}
            </li>
            <li className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
              <strong>{t("Anglais (EN)", "English (EN)")}</strong> :{" "}
              {t(
                "traduction de l'interface et des contenus éditoriaux (via ",
                "translation of the interface and editorial content (via ",
              )}
              <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
                language-context.tsx
              </code>
              )
            </li>
          </ul>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {t(
              "La langue est sélectionnable via le sélecteur dans l'en-tête (desktop et mobile). Le choix est persisté dans ",
              "The language is selectable via the selector in the header (desktop and mobile). The choice is persisted in ",
            )}
            <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">localStorage</code>.
          </p>

          {/* 4.8 Évolution */}
          <SectionHeading
            className="mt-16"
            eyebrow={t("Évolution", "Evolution")}
            title={t("Évolution du prototype", "Prototype evolution")}
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {t(
              "Ce prototype est un travail pédagogique en cours. Il peut évoluer à tout moment dans le cadre du projet universitaire : ajouts de fonctionnalités, modifications de l'interface, refonte de l'architecture, changement de technologies ou de contenu.",
              "This prototype is an ongoing educational work. It may evolve at any time as part of the university project: feature additions, interface modifications, architecture refactoring, technology or content changes.",
            )}
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {t(
              "Aucune garantie de stabilité, de maintenance ou de continuité de service n'est offerte. Les URLs, les API et les structures de données peuvent changer sans préavis.",
              "No guarantee of stability, maintenance, or service continuity is offered. URLs, APIs, and data structures may change without notice.",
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
