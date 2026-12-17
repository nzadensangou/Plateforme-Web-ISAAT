import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Users,
  LogOut,
  Search,
  Plus,
  Eye,
  Edit,
  MoreHorizontal,
  Download,
  Filter,
  ChevronDown,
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
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/espace-administration/etudiants")({
  head: () => ({
    meta: [
      ...pageMeta(
        "Espace administration : gestion des étudiants",
        "ISSAT student list and management: registration, grades, documents.",
      ),
      { name: "robots", content: "noindex" },
    ],
  }),
  component: EtudiantsPage,
});

// Données fictives d'étudiants
const MOCK_ETUDIANTS = [
  {
    id: "20261147",
    nom: "Mbarga",
    prenom: "Nadège",
    email: "nadege.mbarga@etu.issat.cm",
    filiere: "Data Science",
    niveau: "Master 1",
    groupe: "B",
    statut: "Actif",
    inscription: "04/10/2026",
  },
  {
    id: "20260892",
    nom: "Kouam",
    prenom: "Samuel",
    email: "samuel.kouam@etu.issat.cm",
    filiere: "Sécurité informatique",
    niveau: "Licence 3",
    groupe: "A",
    statut: "Actif",
    inscription: "03/10/2026",
  },
  {
    id: "20261534",
    nom: "Ndiaye",
    prenom: "Aïcha",
    email: "aicha.ndiaye@etu.issat.cm",
    filiere: "Data Science",
    niveau: "Master 2",
    groupe: "A",
    statut: "Actif",
    inscription: "02/10/2026",
  },
  {
    id: "20250412",
    nom: "Fotso",
    prenom: "Brice",
    email: "brice.fotso@etu.issat.cm",
    filiere: "Sécurité informatique",
    niveau: "Master 2",
    groupe: "B",
    statut: "Actif",
    inscription: "05/10/2025",
  },
  {
    id: "20250789",
    nom: "Ngono",
    prenom: "Marie",
    email: "marie.ngono@etu.issat.cm",
    filiere: "Data Science",
    niveau: "Licence 2",
    groupe: "A",
    statut: "Actif",
    inscription: "04/10/2025",
  },
  {
    id: "20241156",
    nom: "Essomba",
    prenom: "Paul",
    email: "paul.essomba@etu.issat.cm",
    filiere: "Sécurité informatique",
    niveau: "Licence 3",
    groupe: "B",
    statut: "En stage",
    inscription: "03/10/2024",
  },
  {
    id: "20240234",
    nom: "Atangana",
    prenom: "Grace",
    email: "grace.atangana@etu.issat.cm",
    filiere: "Data Science",
    niveau: "Master 1",
    groupe: "A",
    statut: "Actif",
    inscription: "02/10/2024",
  },
  {
    id: "20230567",
    nom: "Mballa",
    prenom: "Jean",
    email: "jean.mballa@etu.issat.cm",
    filiere: "Sécurité informatique",
    niveau: "Master 2",
    groupe: "A",
    statut: "Diplômé",
    inscription: "04/10/2023",
  },
] as const;

const filieres = ["Toutes", "Data Science", "Sécurité informatique"] as const;
const niveaux = ["Tous", "Licence 2", "Licence 3", "Master 1", "Master 2"] as const;
const statuts = ["Tous", "Actif", "En stage", "Diplômé", "En attente"] as const;

function EtudiantsPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [search, setSearch] = useState("");
  const [filtreFiliere, setFiltreFiliere] = useState("Toutes");
  const [filtreNiveau, setFiltreNiveau] = useState("Tous");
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

  const etudiantsFiltres = MOCK_ETUDIANTS.filter((e) => {
    const matchSearch =
      e.nom.toLowerCase().includes(search.toLowerCase()) ||
      e.prenom.toLowerCase().includes(search.toLowerCase()) ||
      e.email.toLowerCase().includes(search.toLowerCase()) ||
      e.id.includes(search);
    const matchFiliere = filtreFiliere === "Toutes" || e.filiere === filtreFiliere;
    const matchNiveau = filtreNiveau === "Tous" || e.niveau === filtreNiveau;
    const matchStatut = filtreStatut === "Tous" || e.statut === filtreStatut;
    return matchSearch && matchFiliere && matchNiveau && matchStatut;
  });

  const getStatutBadge = (statut: string) => {
    const variants: Record<string, string> = {
      Actif: "bg-green-100 text-green-700",
      "En stage": "bg-blue-100 text-blue-700",
      Diplômé: "bg-purple-100 text-purple-700",
      "En attente": "bg-amber-100 text-amber-700",
    };
    return variants[statut] || "bg-gray-100 text-gray-700";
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
              {t("Administration · Étudiants", "Administration · Students")}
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
            "Espace administration de démonstration : la liste des étudiants est fictive.",
            "Admin demo space: the student list is fictional.",
          )}
        </DemoNotice>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-4xl font-medium tracking-tight">
              {t("Gestion des étudiants", "Student management")}
            </h1>
            <p className="mt-2 text-muted-foreground">
              {etudiantsFiltres.length} {t("étudiant", "student")}
              {etudiantsFiltres.length > 1 ? t("s", "s") : ""} {t("sur", "of")}{" "}
              {MOCK_ETUDIANTS.length}
            </p>
          </div>
          <Button variant="brand" size="lg" className="gap-2" aria-disabled="true">
            <Plus className="size-4" aria-hidden="true" />{" "}
            {t("Nouvel étudiant (démo)", "New student (demo)")}
          </Button>
        </div>

        {/* Filtres et recherche */}
        <section className="mt-8" aria-labelledby="filtres-title">
          <h2 id="filtres-title" className="sr-only">
            {t("Filtres et recherche", "Filters and search")}
          </h2>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1 max-w-md">
              <Search
                aria-hidden="true"
                className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                type="search"
                placeholder={t(
                  "Rechercher (nom, prénom, email, n° étudiant)...",
                  "Search (name, first name, email, student ID)...",
                )}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
                aria-label={t("Rechercher un étudiant", "Search student")}
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <Select value={filtreFiliere} onValueChange={setFiltreFiliere}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder={t("Filière", "Program")} />
                </SelectTrigger>
                <SelectContent>
                  {filieres.map((f) => (
                    <SelectItem key={f} value={f}>
                      {t(f, f)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={filtreNiveau} onValueChange={setFiltreNiveau}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder={t("Niveau", "Level")} />
                </SelectTrigger>
                <SelectContent>
                  {niveaux.map((n) => (
                    <SelectItem key={n} value={n}>
                      {t(n, n)}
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
              <Button variant="outline" className="gap-2">
                <Download className="size-4" aria-hidden="true" /> {t("Exporter", "Export")}
              </Button>
            </div>
          </div>
        </section>

        {/* Tableau des étudiants */}
        <section className="mt-6" aria-labelledby="liste-title">
          <h2 id="liste-title" className="sr-only">
            {t("Liste des étudiants", "Student list")}
          </h2>
          <div className="overflow-x-auto border border-border rounded-lg">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50 text-muted-foreground">
                  <th scope="col" className="px-4 py-3 font-medium">
                    {t("Étudiant", "Student")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium hidden md:table-cell">
                    {t("Filière", "Program")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium hidden lg:table-cell">
                    {t("Niveau", "Level")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium hidden lg:table-cell">
                    {t("Groupe", "Group")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    {t("Statut", "Status")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium hidden md:table-cell">
                    {t("Inscription", "Registration")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium text-right">
                    {t("Actions", "Actions")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {etudiantsFiltres.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">
                      {t(
                        "Aucun étudiant ne correspond aux filtres.",
                        "No students match the filters.",
                      )}
                    </td>
                  </tr>
                ) : (
                  etudiantsFiltres.map((etudiant) => (
                    <tr
                      key={etudiant.id}
                      className="border-b border-border last:border-b-0 hover:bg-muted/30"
                    >
                      <td className="px-4 py-4">
                        <div>
                          <p className="font-medium">
                            {etudiant.prenom} {etudiant.nom}
                          </p>
                          <p className="text-xs text-muted-foreground">{etudiant.email}</p>
                          <p className="text-xs font-mono text-muted-foreground">
                            N° {etudiant.id}
                          </p>
                        </div>
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell">{etudiant.filiere}</td>
                      <td className="px-4 py-4 hidden lg:table-cell">{etudiant.niveau}</td>
                      <td className="px-4 py-4 hidden lg:table-cell">
                        <span className="inline-flex items-center rounded-full bg-brand/10 px-2 py-0.5 text-xs font-semibold text-brand-ink">
                          {etudiant.groupe}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${getStatutBadge(etudiant.statut)}`}
                        >
                          {t(etudiant.statut, etudiant.statut)}
                        </span>
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell text-muted-foreground">
                        {etudiant.inscription}
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={t(
                              `Voir ${etudiant.prenom} ${etudiant.nom}`,
                              `View ${etudiant.prenom} ${etudiant.nom}`,
                            )}
                          >
                            <Eye className="size-4" aria-hidden="true" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={t(
                              `Modifier ${etudiant.prenom} ${etudiant.nom}`,
                              `Edit ${etudiant.prenom} ${etudiant.nom}`,
                            )}
                          >
                            <Edit className="size-4" aria-hidden="true" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={t(
                              `Plus d'actions pour ${etudiant.prenom} ${etudiant.nom}`,
                              `More actions for ${etudiant.prenom} ${etudiant.nom}`,
                            )}
                          >
                            <MoreHorizontal className="size-4" aria-hidden="true" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {t("Page 1 sur 1", "Page 1 of 1")} · {MOCK_ETUDIANTS.length}{" "}
              {t("étudiants au total", "total students")}
            </p>
            <nav className="flex items-center gap-2" aria-label={t("Pagination", "Pagination")}>
              <Button variant="outline" size="sm" disabled>
                <ChevronDown className="size-4 rotate-180" aria-hidden="true" />
              </Button>
              <Button variant="outline" size="sm" disabled>
                <ChevronDown className="size-4" aria-hidden="true" />
              </Button>
            </nav>
          </div>
        </section>
      </Container>
    </div>
  );
}
