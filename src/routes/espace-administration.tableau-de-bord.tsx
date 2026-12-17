import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Users,
  GraduationCap,
  BookOpen,
  Newspaper,
  AlertTriangle,
  LogOut,
  TrendingUp,
  FileText,
  Plus,
  Settings,
  Eye,
  ArrowRight,
} from "lucide-react";
import { useEffect, useState } from "react";

import { Logo } from "@/components/site/Logo";
import { Container, DemoNotice } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DEMO_ADMIN,
  DEMO_STUDENT,
  DEMO_TEACHER,
  DEMO_GRADES,
  PROGRAMMES,
  NEWS,
} from "@/data/content";
import { DEMO_SESSION_KEY } from "@/lib/demo-auth";
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/espace-administration/tableau-de-bord")({
  head: () => ({
    meta: [
      ...pageMeta(
        "Espace administration : tableau de bord",
        "ISSAT admin dashboard: statistics, alerts, quick actions.",
      ),
      { name: "robots", content: "noindex" },
    ],
  }),
  component: DashboardPage,
});

const cardClass = "border border-border bg-card p-6 sm:p-8";
const statCardClass = "border border-border bg-card p-6 rounded-lg";

function DashboardPage() {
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
    void navigate({ to: "/" });
  };

  // Stats
  const totalEtudiants = DEMO_ADMIN.statistiques.etudiantsInscrits;
  const totalEnseignants = DEMO_ADMIN.statistiques.enseignants;
  const totalFormations = DEMO_ADMIN.statistiques.formations;
  const inscriptionsEnCours = DEMO_ADMIN.statistiques.inscriptionsEnCours;

  // Recent alerts
  const alertes = DEMO_ADMIN.alertes;

  // Quick actions
  const quickActions = [
    {
      label: t("Nouvel étudiant", "New student"),
      href: "/espace-administration/etudiants",
      icon: Users,
      description: t("Inscrire un étudiant", "Register a student"),
    },
    {
      label: t("Saisir des notes", "Enter grades"),
      href: "/espace-administration/etudiants",
      icon: FileText,
      description: t("Gérer les notes", "Manage grades"),
    },
    {
      label: t("Publier actualité", "Publish news"),
      href: "/espace-administration/actualites",
      icon: Newspaper,
      description: t("Créer une actualité", "Create news"),
    },
    {
      label: t("Gérer formations", "Manage programs"),
      href: "/espace-administration/formations",
      icon: BookOpen,
      description: t("Modifier les programmes", "Edit programs"),
    },
    {
      label: t("Enseignants", "Teachers"),
      href: "/espace-administration/enseignants",
      icon: GraduationCap,
      description: t("Gérer le corps enseignant", "Manage teaching staff"),
    },
    {
      label: t("Paramètres", "Settings"),
      href: "/espace-administration/comptes",
      icon: Settings,
      description: t("Comptes et accès", "Accounts and access"),
    },
  ];

  return (
    <div className="min-h-screen bg-secondary">
      <header className="border-b border-border bg-background">
        <Container className="flex min-h-16 flex-wrap items-center justify-between gap-3 py-3">
          <Link to="/" aria-label={t("ISSAT, retour au site", "ISSAT, back to site")}>
            <Logo />
          </Link>
          <div className="flex items-center gap-3">
            <p className="hidden text-right text-sm sm:block">
              <span className="block font-semibold">
                {DEMO_ADMIN.prenom} {DEMO_ADMIN.nom}
              </span>
              <span className="text-muted-foreground">{DEMO_ADMIN.service}</span>
            </p>
            <Button variant="outline" className="h-11 border-foreground/40" onClick={logout}>
              <LogOut aria-hidden="true" /> {t("Se déconnecter", "Log out")}
            </Button>
          </div>
        </Container>
      </header>

      <Container className="py-10 lg:py-14">
        <DemoNotice>
          {t(
            "Espace administration de démonstration ISSAT : les données, statistiques et alertes sont fictives.",
            "ISSAT admin demo space: data, statistics and alerts are fictional.",
          )}
        </DemoNotice>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-4xl font-medium tracking-tight">
              {t("Bonjour Administrateur", "Hello Administrator")}
            </h1>
            <p className="mt-2 text-muted-foreground">{DEMO_ADMIN.service} · ISSAT</p>
          </div>
          <nav aria-label={t("Actions rapides", "Quick actions")} className="flex flex-wrap gap-2">
            <Button asChild variant="outline" size="sm" className="gap-2">
              <Link to="/espace-administration/etudiants">
                <Plus className="size-4" aria-hidden="true" /> {t("Nouvel étudiant", "New student")}
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm" className="gap-2">
              <Link to="/espace-administration/actualites">
                <Plus className="size-4" aria-hidden="true" /> {t("Nouvelle actualité", "New news")}
              </Link>
            </Button>
          </nav>
        </div>

        {/* Stats cards */}
        <section aria-labelledby="stats-title" className="mt-8">
          <h2 id="stats-title" className="sr-only">
            {t("Statistiques clés", "Key statistics")}
          </h2>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className={statCardClass}>
              <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users aria-hidden="true" className="size-4 text-brand-ink" />{" "}
                {t("Étudiants inscrits", "Enrolled students")}
              </dt>
              <dd className="mt-2 font-display text-3xl font-medium">
                {totalEtudiants.toLocaleString()}
              </dd>
              <dd className="mt-1 flex items-center gap-1 text-sm text-green-600">
                <TrendingUp className="size-3" aria-hidden="true" />{" "}
                {t("+12% vs 2025", "+12% vs 2025")}
              </dd>
            </div>
            <div className={statCardClass}>
              <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                <GraduationCap aria-hidden="true" className="size-4 text-brand-ink" />{" "}
                {t("Enseignants", "Teachers")}
              </dt>
              <dd className="mt-2 font-display text-3xl font-medium">{totalEnseignants}</dd>
              <dd className="mt-1 text-sm text-muted-foreground">
                {t("Dont 8 vacataires", "Including 8 adjuncts")}
              </dd>
            </div>
            <div className={statCardClass}>
              <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                <BookOpen aria-hidden="true" className="size-4 text-brand-ink" />{" "}
                {t("Formations", "Programs")}
              </dt>
              <dd className="mt-2 font-display text-3xl font-medium">{totalFormations}</dd>
              <dd className="mt-1 text-sm text-muted-foreground">
                {t("2 filières × 3 niveaux", "2 tracks × 3 levels")}
              </dd>
            </div>
            <div className={statCardClass}>
              <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                <FileText aria-hidden="true" className="size-4 text-brand-ink" />{" "}
                {t("Inscriptions en cours", "Ongoing registrations")}
              </dt>
              <dd className="mt-2 font-display text-3xl font-medium">{inscriptionsEnCours}</dd>
              <dd className="mt-1 text-sm text-muted-foreground">
                {t("Pour la rentrée 2027", "For the 2027 intake")}
              </dd>
            </div>
          </dl>
        </section>

        {/* Alerts */}
        {alertes.length > 0 && (
          <section aria-labelledby="alertes-title" className="mt-8">
            <div className="flex items-center justify-between">
              <h2
                id="alertes-title"
                className="flex items-center gap-2 font-display text-2xl font-medium"
              >
                <AlertTriangle aria-hidden="true" className="size-6 text-amber-600" />{" "}
                {t("Alertes nécessitant une action", "Alerts requiring action")}
              </h2>
              <Button asChild variant="ghost" size="sm">
                <Link to="/espace-administration/etudiants">
                  {t("Voir tout", "View all")}{" "}
                  <ArrowRight className="size-4 ml-1" aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <ul className="mt-4 space-y-3" role="list">
              {alertes.map((alerte, index) => (
                <li
                  key={index}
                  className="border border-border bg-card p-4 rounded-lg flex items-start gap-4"
                >
                  <div
                    className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${
                      alerte.priorite === "haute"
                        ? "bg-destructive/10 text-destructive"
                        : "bg-amber/10 text-amber-700"
                    }`}
                  >
                    <AlertTriangle aria-hidden="true" className="size-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium">{alerte.message}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {t("Priorité :", "Priority:")}{" "}
                      <span className="font-semibold capitalize">{alerte.priorite}</span> ·{" "}
                      {t("Type :", "Type:")}{" "}
                      <span className="font-semibold">{alerte.type.replace("_", " ")}</span>
                    </p>
                  </div>
                  <Button asChild variant="outline" size="sm" className="shrink-0">
                    <Link to="/espace-administration/etudiants">{t("Traiter", "Handle")}</Link>
                  </Button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Quick Actions */}
        <section aria-labelledby="actions-title" className="mt-8">
          <h2 id="actions-title" className="font-display text-2xl font-medium">
            {t("Actions rapides", "Quick actions")}
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" role="list">
            {quickActions.map((action) => (
              <li key={action.label}>
                <Button
                  asChild
                  variant="outline"
                  className={`${cardClass} w-full h-auto p-6 text-left hover:border-brand transition-colors`}
                >
                  <Link to={action.href}>
                    <div className="flex items-start gap-4">
                      <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand-ink">
                        <action.icon aria-hidden="true" className="size-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-medium">{action.label}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{action.description}</p>
                      </div>
                    </div>
                  </Link>
                </Button>
              </li>
            ))}
          </ul>
        </section>

        {/* Recent Activity / Overview */}
        <section aria-labelledby="apercu-title" className="mt-8">
          <h2 id="apercu-title" className="font-display text-2xl font-medium">
            {t("Aperçu des contenus", "Content overview")}
          </h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <Card className={cardClass}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap aria-hidden="true" className="size-5 text-brand-ink" />{" "}
                  {t("Formations", "Programs")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {PROGRAMMES.map((p) => (
                  <div
                    key={p.slug}
                    className="flex items-center justify-between border-b border-border pb-3 last:border-0"
                  >
                    <div>
                      <p className="font-medium">{t(p.name, p.nameEn)}</p>
                      <p className="text-sm text-muted-foreground">
                        {t(`${p.levels.length} niveaux`, `${p.levels.length} levels`)}
                      </p>
                    </div>
                    <Button asChild variant="ghost" size="sm">
                      <Link to="/espace-administration/formations">
                        <Eye className="size-4" aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className={cardClass}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Newspaper aria-hidden="true" className="size-5 text-brand-ink" />{" "}
                  {t("Dernières actualités", "Latest news")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {NEWS.slice(0, 3).map((news) => (
                  <div key={news.slug} className="border-b border-border pb-3 last:border-0">
                    <p className="font-medium line-clamp-1">{t(news.title, news.titleEn)}</p>
                    <p className="text-sm text-muted-foreground">
                      {news.dateLabel} · {news.type}
                    </p>
                  </div>
                ))}
                <Button asChild variant="ghost" size="sm" className="w-full">
                  <Link to="/espace-administration/actualites">
                    {t("Voir toutes les actualités", "View all news")}{" "}
                    <ArrowRight className="size-3 ml-1" aria-hidden="true" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className={cardClass}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users aria-hidden="true" className="size-5 text-brand-ink" />{" "}
                  {t("Derniers étudiants", "Latest students")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  {t(
                    "Liste complète dans la gestion des étudiants",
                    "Full list in student management",
                  )}
                </p>
                <Button asChild variant="ghost" size="sm" className="w-full">
                  <Link to="/espace-administration/etudiants">
                    {t("Gérer les étudiants", "Manage students")}{" "}
                    <ArrowRight className="size-3 ml-1" aria-hidden="true" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </Container>
    </div>
  );
}
