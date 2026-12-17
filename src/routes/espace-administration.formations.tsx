import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  LogOut,
  Plus,
  Eye,
  Edit,
  MoreHorizontal,
  ChevronDown,
  Target,
  Clock,
  Users,
  ArrowRight,
  Download,
} from "lucide-react";
import { useEffect, useState } from "react";

import { Logo } from "@/components/site/Logo";
import { Container, DemoNotice } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { DEMO_SESSION_KEY } from "@/lib/demo-auth";
import { PROGRAMMES } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/espace-administration/formations")({
  head: () => ({
    meta: [
      ...pageMeta(
        "Espace administration : gestion des formations",
        "ISSAT training program management: content, levels, courses.",
      ),
      { name: "robots", content: "noindex" },
    ],
  }),
  component: FormationsPage,
});

function FormationsPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.sessionStorage.getItem(DEMO_SESSION_KEY)) setReady(true);
    else void navigate({ to: "/espace-administration", replace: true });
  }, [navigate]);

  if (!ready) {
    return (
      <p role="status" className="p-10 text-center text-muted-foreground">
        {t("Chargement de votre espace…", "Loading your space…")}
      </p>
    );
  }

  const logout = () => {
    window.sessionStorage.removeItem(DEMO_SESSION_KEY);
    void navigate({ to: "/espace-administration" });
  };

  return (
    <div className="min-h-screen bg-secondary">
      <header className="border-b border-border bg-background">
        <Container className="flex min-h-16 flex-wrap items-center justify-between gap-3 py-3">
          <Link
            to="/espace-administration/tableau-de-bord"
            aria-label={t("Retour au tableau de bord", "Back to dashboard")}
          >
            <Logo />
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden sm:block text-sm font-medium">
              {t("Administration · Formations", "Administration · Programs")}
            </span>
            <Button variant="outline" className="h-11 border-foreground/40" onClick={logout}>
              <LogOut aria-hidden="true" /> {t("Se déconnecter", "Log out")}
            </Button>
          </div>
        </Container>
      </header>

      <Container className="py-10 lg:py-14">
        <DemoNotice>
          {t(
            "Espace administration de démonstration : les formations sont celles du site public.",
            "Admin demo space: programs are those from the public site.",
          )}
        </DemoNotice>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-4xl font-medium tracking-tight">
              {t("Gestion des formations", "Program management")}
            </h1>
            <p className="mt-2 text-muted-foreground">
              {PROGRAMMES.length} {t("filière", "track")}
              {PROGRAMMES.length > 1 ? t("s", "s") : ""} · 3 {t("niveaux chacune", "levels each")}
            </p>
          </div>
          <Button variant="brand" size="lg" className="gap-2" aria-disabled="true">
            <Plus className="size-4" aria-hidden="true" />{" "}
            {t("Nouvelle formation (démo)", "New program (demo)")}
          </Button>
        </div>

        {/* Liste des formations */}
        <section className="mt-8 space-y-6" aria-labelledby="formations-title">
          <h2 id="formations-title" className="sr-only">
            {t("Formations", "Programs")}
          </h2>
          {PROGRAMMES.map((programme) => (
            <article
              key={programme.slug}
              className="border border-border bg-card rounded-lg overflow-hidden"
            >
              <div className="p-6 sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand-ink">
                      <BookOpen aria-hidden="true" className="size-7" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-medium">
                        {t(programme.name, programme.nameEn)}
                      </h3>
                      <p className="mt-1 text-muted-foreground">
                        {t(programme.tagline, programme.taglineEn)}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-3 text-sm">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-brand/10 text-brand-ink font-medium">
                          <Target className="size-3" aria-hidden="true" /> {programme.levels.length}{" "}
                          {t("niveaux", "levels")}
                        </span>
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-muted text-muted-foreground">
                          <Users className="size-3" aria-hidden="true" /> {programme.careers.length}{" "}
                          {t("débouchés", "career prospects")}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:ml-auto">
                    <Button asChild variant="outline" size="sm">
                      <a
                        href={`/formations/${programme.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ArrowRight className="size-4 mr-1" aria-hidden="true" />{" "}
                        {t("Voir site public", "View public site")}
                      </a>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={t(
                        `Voir détails ${programme.name}`,
                        `View details ${programme.nameEn}`,
                      )}
                    >
                      <Eye className="size-4" aria-hidden="true" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={t(`Modifier ${programme.name}`, `Edit ${programme.nameEn}`)}
                    >
                      <Edit className="size-4" aria-hidden="true" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={t(
                        `Plus d'actions pour ${programme.name}`,
                        `More actions for ${programme.nameEn}`,
                      )}
                    >
                      <MoreHorizontal className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>

                {/* Niveaux */}
                <div className="mt-6 border-t border-border pt-6">
                  <h4 className="font-medium">{t("Niveaux", "Levels")}</h4>
                  <dl className="mt-4 grid gap-4 sm:grid-cols-3">
                    {programme.levels.map((level) => (
                      <div
                        key={level.id}
                        className="border border-border rounded-lg p-4 bg-background"
                      >
                        <dt className="font-semibold text-lg">{t(level.label, level.labelEn)}</dt>
                        <dd className="mt-2 text-sm text-muted-foreground">
                          {t(level.duration, level.durationEn)}
                        </dd>
                        <dd className="mt-1 text-sm text-muted-foreground">
                          {t("Accès :", "Access:")} {t(level.access, level.accessEn)}
                        </dd>
                        <dd className="mt-2 text-sm leading-relaxed">
                          {t(level.summary, level.summaryEn)}
                        </dd>
                        <dd className="mt-3 text-xs font-medium text-brand-ink">
                          {t("Temps fort :", "Highlight:")} {t(level.highlight, level.highlightEn)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Enseignements par niveau */}
                <div className="mt-6">
                  <h4 className="font-medium">{t("Enseignements principaux", "Main courses")}</h4>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-border text-muted-foreground">
                          <th scope="col" className="px-3 py-2 font-medium">
                            {t("Niveau", "Level")}
                          </th>
                          <th scope="col" className="px-3 py-2 font-medium">
                            {t("Enseignements", "Courses")}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {programme.levels.map((level) => (
                          <tr key={level.id} className="border-b border-border last:border-b-0">
                            <th scope="row" className="px-3 py-3 font-medium">
                              {t(level.label, level.labelEn)}
                            </th>
                            <td className="px-3 py-3">
                              <ul className="space-y-1">
                                {level.courses.map((course, i) => (
                                  <li
                                    key={i}
                                    className="flex items-center gap-2 text-muted-foreground"
                                  >
                                    <span
                                      className="size-1.5 rounded-full bg-brand"
                                      aria-hidden="true"
                                    />
                                    {t(course, level.coursesEn[i] ?? course)}
                                  </li>
                                ))}
                              </ul>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Débouchés */}
                <div className="mt-6">
                  <h4 className="font-medium">
                    {t("Débouchés visés", "Targeted career prospects")}
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {programme.careers.map((career, index) => (
                      <li
                        key={career}
                        className="inline-flex items-center rounded-full bg-brand/10 px-3 py-1 text-sm font-medium text-brand-ink"
                      >
                        {t(career, programme.careersEn[index] ?? career)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Actions globales */}
        <section className="mt-8 border-t border-border pt-6">
          <h3 className="font-display text-xl font-medium">
            {t("Actions globales", "Global actions")}
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <Button variant="outline" className="gap-2" aria-disabled="true">
              <Plus className="size-4" aria-hidden="true" />{" "}
              {t("Importer un programme (démo)", "Import a program (demo)")}
            </Button>
            <Button variant="outline" className="gap-2" aria-disabled="true">
              <Download className="size-4" aria-hidden="true" />{" "}
              {t("Exporter tous les programmes (démo)", "Export all programs (demo)")}
            </Button>
            <Button asChild variant="outline" className="gap-2">
              <Link to="/formations">
                <Eye className="size-4" aria-hidden="true" />{" "}
                {t("Voir la page publique", "View public page")}
              </Link>
            </Button>
          </div>
        </section>
      </Container>
    </div>
  );
}
