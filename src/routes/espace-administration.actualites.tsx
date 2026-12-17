import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Newspaper,
  LogOut,
  Plus,
  Eye,
  Edit,
  MoreHorizontal,
  Trash2,
  CalendarDays,
  MapPin,
  Clock,
  ChevronDown,
  Filter,
} from "lucide-react";
import { useEffect, useState } from "react";

import { Logo } from "@/components/site/Logo";
import { Container, DemoNotice } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DEMO_SESSION_KEY } from "@/lib/demo-auth";
import { NEWS } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/espace-administration/actualites")({
  head: () => ({
    meta: [
      ...pageMeta(
        "Espace administration : gestion des actualités",
        "ISSAT news and events management: creation, editing, publishing.",
      ),
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ActualitesPage,
});

const types = ["Tous", "actualite", "evenement"] as const;
const statuts = ["Tous", "Publié", "Brouillon", "Archivé"] as const;

// Données fictives étendues pour l'admin
const MOCK_ACTUALITES = [
  ...NEWS.map((n) => ({
    ...n,
    statut: "Publié" as const,
    auteur: "Service communication",
    dateCreation: n.date,
  })),
  {
    slug: "nouveau-master-ia",
    type: "actualite" as const,
    title: "Lancement du Master Intelligence Artificielle",
    titleEn: "Launch of AI Master's Program",
    excerptEn: "New specialized master in artificial intelligence starting 2027.",
    date: "2027-01-15",
    dateLabel: "15 janvier 2027",
    excerpt:
      "Une nouvelle filière spécialisée en intelligence artificielle ouvrira à la rentrée 2027.",
    image: "/assets/hero.jpg",
    imageAlt: "Étudiants travaillant sur des modèles d'IA.",
    place: "Campus ISSAT",
    time: "10 h – 12 h",
    body: [
      "Le conseil d'administration a validé l'ouverture du Master Intelligence Artificielle.",
      "Les inscriptions ouvriront en mars 2027.",
    ],
    statut: "Brouillon" as const,
    auteur: "Direction des études",
    dateCreation: "2027-01-10",
  },
  {
    slug: "seminaire-recherche",
    type: "evenement" as const,
    title: "Séminaire de recherche : IA explicable",
    titleEn: "Research Seminar: Explainable AI",
    excerptEn: "Monthly seminar on explainable machine learning models.",
    date: "2027-02-20",
    dateLabel: "20 février 2027",
    time: "14 h – 16 h",
    place: "Amphithéâtre Turing",
    excerpt: "Présentation des travaux récents sur l'explicabilité des modèles.",
    image: "/assets/recherche.jpg",
    imageAlt: "Chercheur présentant des résultats.",
    body: ["Ouvert aux étudiants de master et aux enseignants.", "Inscription recommandée."],
    statut: "Publié" as const,
    auteur: "Laboratoire L2D",
    dateCreation: "2027-01-25",
  },
] as const;

function ActualitesPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [search, setSearch] = useState("");
  const [filtreType, setFiltreType] = useState("Tous");
  const [filtreStatut, setFiltreStatut] = useState("Tous");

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

  const actualitesFiltrees = MOCK_ACTUALITES.filter((a) => {
    const matchSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(search.toLowerCase()) ||
      a.slug.includes(search);
    const matchType = filtreType === "Tous" || a.type === filtreType;
    const matchStatut = filtreStatut === "Tous" || a.statut === filtreStatut;
    return matchSearch && matchType && matchStatut;
  });

  const getTypeBadge = (type: string) => {
    return type === "actualite" ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-700";
  };

  const getStatutBadge = (statut: string) => {
    const variants: Record<string, string> = {
      Publié: "bg-green-100 text-green-700",
      Brouillon: "bg-amber-100 text-amber-700",
      Archivé: "bg-gray-100 text-gray-700",
    };
    return variants[statut] || "bg-gray-100 text-gray-700";
  };

  const getStatutActions = (statut: string) => {
    if (statut === "Brouillon") return ["Publier", "Archiver"];
    if (statut === "Publié") return ["Dépublier", "Archiver"];
    return ["Restaurer", "Supprimer"];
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
              {t("Administration · Actualités", "Administration · News")}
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
            "Espace administration de démonstration : les actualités sont fictives.",
            "Admin demo space: news items are fictional.",
          )}
        </DemoNotice>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-4xl font-medium tracking-tight">
              {t("Gestion des actualités", "News management")}
            </h1>
            <p className="mt-2 text-muted-foreground">
              {actualitesFiltrees.length} {t("actualité", "news")}
              {actualitesFiltrees.length > 1 ? t("s", "s") : ""} {t("sur", "of")}{" "}
              {MOCK_ACTUALITES.length}
            </p>
          </div>
          <Button variant="brand" size="lg" className="gap-2" aria-disabled="true">
            <Plus className="size-4" aria-hidden="true" />{" "}
            {t("Nouvelle actualité (démo)", "New news (demo)")}
          </Button>
        </div>

        {/* Filtres et recherche */}
        <section className="mt-8" aria-labelledby="filtres-title">
          <h2 id="filtres-title" className="sr-only">
            {t("Filtres et recherche", "Filters and search")}
          </h2>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1 max-w-md">
              <Filter
                aria-hidden="true"
                className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                type="search"
                placeholder={t(
                  "Rechercher (titre, extrait, slug)...",
                  "Search (title, excerpt, slug)...",
                )}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
                aria-label={t("Rechercher une actualité", "Search news")}
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <Select value={filtreType} onValueChange={setFiltreType}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder={t("Type", "Type")} />
                </SelectTrigger>
                <SelectContent>
                  {types.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type === "actualite"
                        ? t("Actualité", "News")
                        : type === "evenement"
                          ? t("Événement", "Event")
                          : type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={filtreStatut} onValueChange={setFiltreStatut}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder={t("Statut", "Status")} />
                </SelectTrigger>
                <SelectContent>
                  {statuts.map((s) => (
                    <SelectItem key={s} value={s}>
                      {t(s, s)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        {/* Tableau des actualités */}
        <section className="mt-6" aria-labelledby="liste-title">
          <h2 id="liste-title" className="sr-only">
            {t("Liste des actualités", "News list")}
          </h2>
          <div className="overflow-x-auto border border-border rounded-lg">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50 text-muted-foreground">
                  <th scope="col" className="px-4 py-3 font-medium">
                    {t("Contenu", "Content")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium hidden md:table-cell">
                    {t("Type", "Type")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium hidden lg:table-cell">
                    {t("Date", "Date")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium hidden lg:table-cell">
                    {t("Lieu / Horaire", "Venue / Time")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    {t("Statut", "Status")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium hidden md:table-cell">
                    {t("Auteur", "Author")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium text-right">
                    {t("Actions", "Actions")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {actualitesFiltrees.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">
                      {t(
                        "Aucune actualité ne correspond aux filtres.",
                        "No news matches the filters.",
                      )}
                    </td>
                  </tr>
                ) : (
                  actualitesFiltrees.map((actu) => (
                    <tr
                      key={actu.slug}
                      className="border-b border-border last:border-b-0 hover:bg-muted/30"
                    >
                      <td className="px-4 py-4 max-w-xs">
                        <div>
                          <p className="font-medium line-clamp-1">{actu.title}</p>
                          <p className="text-xs text-muted-foreground line-clamp-1">
                            {actu.excerpt}
                          </p>
                          <p className="text-xs font-mono text-muted-foreground">{actu.slug}</p>
                        </div>
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell">
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${getTypeBadge(actu.type)}`}
                        >
                          {actu.type === "actualite"
                            ? t("Actualité", "News")
                            : t("Événement", "Event")}
                        </span>
                      </td>
                      <td className="px-4 py-4 hidden lg:table-cell">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <CalendarDays className="size-3" aria-hidden="true" />
                          {actu.dateLabel}
                        </div>
                      </td>
                      <td className="px-4 py-4 hidden lg:table-cell text-muted-foreground">
                        {actu.place && (
                          <div className="flex items-center gap-1">
                            <MapPin className="size-3" aria-hidden="true" />
                            {actu.place}
                          </div>
                        )}
                        {actu.time && (
                          <div className="flex items-center gap-1">
                            <Clock className="size-3" aria-hidden="true" />
                            {actu.time}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${getStatutBadge(actu.statut)}`}
                        >
                          {t(actu.statut, actu.statut)}
                        </span>
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell text-muted-foreground">
                        {actu.auteur}
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={t(`Voir ${actu.title}`, `View ${actu.title}`)}
                          >
                            <Eye className="size-4" aria-hidden="true" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={t(`Modifier ${actu.title}`, `Edit ${actu.title}`)}
                          >
                            <Edit className="size-4" aria-hidden="true" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={t(
                              `Plus d'actions pour ${actu.title}`,
                              `More actions for ${actu.title}`,
                            )}
                          >
                            <MoreHorizontal className="size-4" aria-hidden="true" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:bg-destructive/10"
                            aria-label={t(`Supprimer ${actu.title}`, `Delete ${actu.title}`)}
                          >
                            <Trash2 className="size-4" aria-hidden="true" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {MOCK_ACTUALITES.length} {t("actualités au total", "total news")}
            </p>
          </div>
        </section>
      </Container>
    </div>
  );
}
