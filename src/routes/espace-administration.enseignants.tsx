import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  GraduationCap,
  LogOut,
  Search,
  Plus,
  Eye,
  Edit,
  MoreHorizontal,
  Mail,
  Phone,
  Briefcase,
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

export const Route = createFileRoute("/espace-administration/enseignants")({
  head: () => ({
    meta: [
      ...pageMeta(
        "Espace administration : gestion des enseignants",
        "ISSAT teaching staff list and management: assignments, subjects, contact details.",
      ),
      { name: "robots", content: "noindex" },
    ],
  }),
  component: EnseignantsPage,
});

const MOCK_ENSEIGNANTS = [
  {
    id: "ENS001",
    nom: "Fotso",
    prenom: "Jean",
    email: "jean.fotso@issat.cm",
    telephone: "+237 6XX XX XX XX",
    departement: "Informatique",
    grade: "Maître de conférences",
    statut: "Permanent",
    matieres: ["Apprentissage automatique", "Programmation Python", "Visualisation des données"],
    charge: 192,
  },
  {
    id: "ENS002",
    nom: "Nkomo",
    prenom: "Alice",
    email: "alice.nkomo@issat.cm",
    telephone: "+237 6XX XX XX XX",
    departement: "Mathématiques",
    grade: "Professeur",
    statut: "Permanent",
    matieres: ["Algèbre", "Analyse", "Probabilités", "Statistique"],
    charge: 180,
  },
  {
    id: "ENS003",
    nom: "Mballa",
    prenom: "Pierre",
    email: "pierre.mballa@issat.cm",
    telephone: "+237 6XX XX XX XX",
    departement: "Informatique",
    grade: "Maître assistant",
    statut: "Permanent",
    matieres: ["Sécurité des réseaux", "Cryptographie", "Tests d'intrusion"],
    charge: 204,
  },
  {
    id: "ENS004",
    nom: "Kouam",
    prenom: "Sophie",
    email: "sophie.kouam@issat.cm",
    telephone: "+237 6XX XX XX XX",
    departement: "Informatique",
    grade: "Vacataire",
    statut: "Vacataire",
    matieres: ["Ingénierie des données", "Calcul distribué"],
    charge: 96,
  },
  {
    id: "ENS005",
    nom: "Ngono",
    prenom: "Marc",
    email: "marc.ngono@issat.cm",
    telephone: "+237 6XX XX XX XX",
    departement: "Mathématiques",
    grade: "Vacataire",
    statut: "Vacataire",
    matieres: ["Séries temporelles", "Modèles bayésiens"],
    charge: 84,
  },
  {
    id: "ENS006",
    nom: "Essomba",
    prenom: "Fatou",
    email: "fatou.essomba@issat.cm",
    telephone: "+237 6XX XX XX XX",
    departement: "Informatique",
    grade: "Maître de conférences",
    statut: "Permanent",
    matieres: ["Éthique et gouvernance", "Droit du numérique"],
    charge: 72,
  },
] as const;

const departements = ["Tous", "Informatique", "Mathématiques"] as const;
const grades = [
  "Tous",
  "Professeur",
  "Maître de conférences",
  "Maître assistant",
  "Vacataire",
] as const;
const statuts = ["Tous", "Permanent", "Vacataire"] as const;

function EnseignantsPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [search, setSearch] = useState("");
  const [filtreDepartement, setFiltreDepartement] = useState("Tous");
  const [filtreGrade, setFiltreGrade] = useState("Tous");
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

  const enseignantsFiltres = MOCK_ENSEIGNANTS.filter((e) => {
    const matchSearch =
      e.nom.toLowerCase().includes(search.toLowerCase()) ||
      e.prenom.toLowerCase().includes(search.toLowerCase()) ||
      e.email.toLowerCase().includes(search.toLowerCase()) ||
      e.matieres.some((m) => m.toLowerCase().includes(search.toLowerCase()));
    const matchDepartement = filtreDepartement === "Tous" || e.departement === filtreDepartement;
    const matchGrade = filtreGrade === "Tous" || e.grade === filtreGrade;
    const matchStatut = filtreStatut === "Tous" || e.statut === filtreStatut;
    return matchSearch && matchDepartement && matchGrade && matchStatut;
  });

  const getStatutBadge = (statut: string) => {
    const variants: Record<string, string> = {
      Permanent: "bg-green-100 text-green-700",
      Vacataire: "bg-blue-100 text-blue-700",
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
              {t("Administration · Enseignants", "Administration · Teachers")}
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
            "Espace administration de démonstration : la liste des enseignants est fictive.",
            "Admin demo space: the teacher list is fictional.",
          )}
        </DemoNotice>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-4xl font-medium tracking-tight">
              {t("Gestion des enseignants", "Teacher management")}
            </h1>
            <p className="mt-2 text-muted-foreground">
              {enseignantsFiltres.length} {t("enseignant", "teacher")}
              {enseignantsFiltres.length > 1 ? t("s", "s") : ""} {t("sur", "of")}{" "}
              {MOCK_ENSEIGNANTS.length}
            </p>
          </div>
          <Button variant="brand" size="lg" className="gap-2" aria-disabled="true">
            <Plus className="size-4" aria-hidden="true" />{" "}
            {t("Nouvel enseignant (démo)", "New teacher (demo)")}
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
                  "Rechercher (nom, prénom, email, matière)...",
                  "Search (last name, first name, email, subject)...",
                )}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
                aria-label={t("Rechercher un enseignant", "Search teacher")}
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <Select value={filtreDepartement} onValueChange={setFiltreDepartement}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder={t("Département", "Department")} />
                </SelectTrigger>
                <SelectContent>
                  {departements.map((d) => (
                    <SelectItem key={d} value={d}>
                      {t(d, d)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={filtreGrade} onValueChange={setFiltreGrade}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder={t("Grade", "Grade")} />
                </SelectTrigger>
                <SelectContent>
                  {grades.map((g) => (
                    <SelectItem key={g} value={g}>
                      {t(g, g)}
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

        {/* Tableau des enseignants */}
        <section className="mt-6" aria-labelledby="liste-title">
          <h2 id="liste-title" className="sr-only">
            {t("Liste des enseignants", "Teacher list")}
          </h2>
          <div className="overflow-x-auto border border-border rounded-lg">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50 text-muted-foreground">
                  <th scope="col" className="px-4 py-3 font-medium">
                    {t("Enseignant", "Teacher")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium hidden md:table-cell">
                    {t("Département", "Department")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium hidden lg:table-cell">
                    {t("Grade", "Grade")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    {t("Statut", "Status")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium hidden lg:table-cell">
                    {t("Charge (h/an)", "Load (h/yr)")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium hidden md:table-cell">
                    {t("Matières", "Subjects")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium text-right">
                    {t("Actions", "Actions")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {enseignantsFiltres.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">
                      {t(
                        "Aucun enseignant ne correspond aux filtres.",
                        "No teachers match the filters.",
                      )}
                    </td>
                  </tr>
                ) : (
                  enseignantsFiltres.map((ens) => (
                    <tr
                      key={ens.id}
                      className="border-b border-border last:border-b-0 hover:bg-muted/30"
                    >
                      <td className="px-4 py-4">
                        <div>
                          <p className="font-medium">
                            {ens.prenom} {ens.nom}
                          </p>
                          <p className="text-xs text-muted-foreground">{ens.email}</p>
                          <p className="text-xs font-mono text-muted-foreground">{ens.id}</p>
                        </div>
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell">
                        {t(ens.departement, ens.departement)}
                      </td>
                      <td className="px-4 py-4 hidden lg:table-cell">{t(ens.grade, ens.grade)}</td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${getStatutBadge(ens.statut)}`}
                        >
                          {t(ens.statut, ens.statut)}
                        </span>
                      </td>
                      <td className="px-4 py-4 hidden lg:table-cell text-muted-foreground">
                        {ens.charge} h
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell">
                        <div className="flex flex-wrap gap-1">
                          {ens.matieres.slice(0, 3).map((m) => (
                            <span
                              key={m}
                              className="inline-flex items-center rounded-full bg-brand/10 px-2 py-0.5 text-xs text-brand-ink"
                            >
                              {m}
                            </span>
                          ))}
                          {ens.matieres.length > 3 && (
                            <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                              +{ens.matieres.length - 3}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={t(
                              `Voir ${ens.prenom} ${ens.nom}`,
                              `View ${ens.prenom} ${ens.nom}`,
                            )}
                          >
                            <Eye className="size-4" aria-hidden="true" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={t(
                              `Modifier ${ens.prenom} ${ens.nom}`,
                              `Edit ${ens.prenom} ${ens.nom}`,
                            )}
                          >
                            <Edit className="size-4" aria-hidden="true" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={t(
                              `Plus d'actions pour ${ens.prenom} ${ens.nom}`,
                              `More actions for ${ens.prenom} ${ens.nom}`,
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

          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {MOCK_ENSEIGNANTS.length} {t("enseignants au total", "total teachers")}
            </p>
          </div>
        </section>
      </Container>
    </div>
  );
}
