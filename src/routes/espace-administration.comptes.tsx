import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Users,
  LogOut,
  Plus,
  Eye,
  Edit,
  MoreHorizontal,
  Shield,
  UserCheck,
  UserX,
  Key,
  Mail,
  ChevronDown,
  Filter,
  Lock,
  Unlock,
  Trash2,
  GraduationCap,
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { DEMO_SESSION_KEY } from "@/lib/demo-auth";
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/espace-administration/comptes")({
  head: () => ({
    meta: [
      ...pageMeta(
        "Espace administration : gestion des comptes",
        "ISSAT user account management: students, teachers, administrators.",
      ),
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ComptesPage,
});

const roles = ["Tous", "Étudiant", "Enseignant", "Administrateur"] as const;
const statutsCompte = ["Tous", "Actif", "Inactif", "En attente", "Suspendu"] as const;

interface Compte {
  id: string;
  email: string;
  nom: string;
  prenom: string;
  role: "Étudiant" | "Enseignant" | "Administrateur";
  statut: string;
  derniereConnexion: string;
  compteEtu?: string;
  matieres?: string;
  service?: string;
}

const MOCK_COMPTES: Compte[] = [
  {
    id: "CPT001",
    email: "nadege.mbarga@etu.issat.cm",
    nom: "Mbarga",
    prenom: "Nadège",
    role: "Étudiant",
    statut: "Actif",
    derniereConnexion: "14/12/2026 08:30",
    compteEtu: "20261147",
  },
  {
    id: "CPT002",
    email: "samuel.kouam@etu.issat.cm",
    nom: "Kouam",
    prenom: "Samuel",
    role: "Étudiant",
    statut: "Actif",
    derniereConnexion: "13/12/2026 14:15",
    compteEtu: "20260892",
  },
  {
    id: "CPT003",
    email: "aicha.ndiaye@etu.issat.cm",
    nom: "Ndiaye",
    prenom: "Aïcha",
    role: "Étudiant",
    statut: "Actif",
    derniereConnexion: "14/12/2026 09:45",
    compteEtu: "20261534",
  },
  {
    id: "CPT004",
    email: "brice.fotso@etu.issat.cm",
    nom: "Fotso",
    prenom: "Brice",
    role: "Étudiant",
    statut: "En stage",
    derniereConnexion: "10/12/2026 16:20",
    compteEtu: "20250412",
  },
  {
    id: "CPT005",
    email: "marie.ngono@etu.issat.cm",
    nom: "Ngono",
    prenom: "Marie",
    role: "Étudiant",
    statut: "Actif",
    derniereConnexion: "14/12/2026 10:00",
    compteEtu: "20250789",
  },
  {
    id: "CPT006",
    email: "jean.fotso@issat.cm",
    nom: "Fotso",
    prenom: "Jean",
    role: "Enseignant",
    statut: "Actif",
    derniereConnexion: "13/12/2026 17:00",
    matieres: "Apprentissage automatique, Python",
  },
  {
    id: "CPT007",
    email: "alice.nkomo@issat.cm",
    nom: "Nkomo",
    prenom: "Alice",
    role: "Enseignant",
    statut: "Actif",
    derniereConnexion: "12/12/2026 11:30",
    matieres: "Algèbre, Analyse, Statistique",
  },
  {
    id: "CPT008",
    email: "pierre.mballa@issat.cm",
    nom: "Mballa",
    prenom: "Pierre",
    role: "Enseignant",
    statut: "Actif",
    derniereConnexion: "14/12/2026 08:00",
    matieres: "Sécurité réseaux, Cryptographie",
  },
  {
    id: "CPT009",
    email: "sophie.kouam@issat.cm",
    nom: "Kouam",
    prenom: "Sophie",
    role: "Enseignant",
    statut: "Actif",
    derniereConnexion: "11/12/2026 09:15",
    matieres: "Ingénierie données, Calcul distribué",
  },
  {
    id: "CPT010",
    email: "admin@issat.cm",
    nom: "Administrateur",
    prenom: "ISSAT",
    role: "Administrateur",
    statut: "Actif",
    derniereConnexion: "14/12/2026 07:45",
    service: "Direction des études",
  },
  {
    id: "CPT011",
    email: "scolarite@issat.cm",
    nom: "Service",
    prenom: "Scolarité",
    role: "Administrateur",
    statut: "Actif",
    derniereConnexion: "14/12/2026 08:15",
    service: "Scolarité",
  },
  {
    id: "CPT012",
    email: "compta@issat.cm",
    nom: "Service",
    prenom: "Comptabilité",
    role: "Administrateur",
    statut: "Inactif",
    derniereConnexion: "01/11/2026 12:00",
    service: "Comptabilité",
  },
];

function ComptesPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [search, setSearch] = useState("");
  const [filtreRole, setFiltreRole] = useState("Tous");
  const [filtreStatut, setFiltreStatut] = useState("Tous");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCompte, setEditingCompte] = useState<Compte | null>(null);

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

  const comptesFiltres = MOCK_COMPTES.filter((c) => {
    const matchSearch =
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.nom.toLowerCase().includes(search.toLowerCase()) ||
      c.prenom.toLowerCase().includes(search.toLowerCase());
    const matchRole = filtreRole === "Tous" || c.role === filtreRole;
    const matchStatut = filtreStatut === "Tous" || c.statut === filtreStatut;
    return matchSearch && matchRole && matchStatut;
  });

  const getStatutBadge = (statut: string) => {
    const variants: Record<string, string> = {
      Actif: "bg-green-100 text-green-700",
      Inactif: "bg-gray-100 text-gray-700",
      "En attente": "bg-amber-100 text-amber-700",
      Suspendu: "bg-red-100 text-red-700",
      "En stage": "bg-blue-100 text-blue-700",
    };
    return variants[statut] || "bg-gray-100 text-gray-700";
  };

  const getRoleBadge = (role: string) => {
    const variants: Record<string, string> = {
      Étudiant: "bg-blue-100 text-blue-700",
      Enseignant: "bg-purple-100 text-purple-700",
      Administrateur: "bg-orange-100 text-orange-700",
    };
    return variants[role] || "bg-gray-100 text-gray-700";
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "Étudiant":
        return <GraduationCap className="size-3" aria-hidden="true" />;
      case "Enseignant":
        return <Users className="size-3" aria-hidden="true" />;
      case "Administrateur":
        return <Shield className="size-3" aria-hidden="true" />;
      default:
        return <Users className="size-3" aria-hidden="true" />;
    }
  };

  const handleToggleStatut = (compte: Compte) => {
    const nouveauxStatuts: Record<string, string> = {
      Actif: "Inactif",
      Inactif: "Actif",
      "En attente": "Actif",
      Suspendu: "Actif",
      "En stage": "Actif",
    };
    alert(
      t(
        `Statut de ${compte.prenom} ${compte.nom} changé vers : ${nouveauxStatuts[compte.statut] || "Actif"} (démonstration)`,
        `Status of ${compte.prenom} ${compte.nom} changed to: ${nouveauxStatuts[compte.statut] || "Active"} (demo)`,
      ),
    );
  };

  const handleResetPassword = (compte: Compte) => {
    alert(
      t(
        `Mot de passe réinitialisé pour ${compte.email}. Nouveau mot de passe temporaire envoyé par email (démonstration).`,
        `Password reset for ${compte.email}. Temporary password sent by email (demo).`,
      ),
    );
  };

  const handleEdit = (compte: Compte) => {
    setEditingCompte(compte);
    setIsDialogOpen(true);
  };

  const handleDelete = (compte: Compte) => {
    if (
      confirm(
        t(
          `Supprimer le compte de ${compte.prenom} ${compte.nom} ? (démonstration)`,
          `Delete account of ${compte.prenom} ${compte.nom}? (demo)`,
        ),
      )
    ) {
      alert(t("Compte supprimé (démonstration)", "Account deleted (demo)"));
    }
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
              {t("Administration · Comptes", "Administration · Accounts")}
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
            "Espace administration de démonstration : la gestion des comptes est fictive.",
            "Admin demo space: account management is fictional.",
          )}
        </DemoNotice>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-4xl font-medium tracking-tight">
              {t("Gestion des comptes", "Account management")}
            </h1>
            <p className="mt-2 text-muted-foreground">
              {comptesFiltres.length} {t("compte", "account")}
              {comptesFiltres.length > 1 ? t("s", "s") : ""} {t("sur", "of")} {MOCK_COMPTES.length}
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="brand" size="lg" className="gap-2">
                <Plus className="size-4" aria-hidden="true" /> {t("Nouveau compte", "New account")}
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>
                  {editingCompte
                    ? t("Modifier le compte", "Edit account")
                    : t("Créer un nouveau compte", "Create new account")}
                </DialogTitle>
              </DialogHeader>
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setIsDialogOpen(false);
                  setEditingCompte(null);
                }}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="compte-nom" className="font-medium">
                      {t("Nom", "Last name")}
                    </label>
                    <Input
                      id="compte-nom"
                      placeholder={t("Nom", "Last name")}
                      defaultValue={editingCompte?.nom ?? ""}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="compte-prenom" className="font-medium">
                      {t("Prénom", "First name")}
                    </label>
                    <Input
                      id="compte-prenom"
                      placeholder={t("Prénom", "First name")}
                      defaultValue={editingCompte?.prenom ?? ""}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="compte-email" className="font-medium">
                    {t("Email", "Email")}
                  </label>
                  <Input
                    id="compte-email"
                    type="email"
                    placeholder={t("email@issat.cm", "email@issat.cm")}
                    defaultValue={editingCompte?.email ?? ""}
                    required
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="compte-role" className="font-medium">
                      {t("Rôle", "Role")}
                    </label>
                    <Select
                      defaultValue={editingCompte?.role ?? "Étudiant"}
                      onValueChange={() => {}}
                    >
                      <SelectTrigger id="compte-role">
                        <SelectValue placeholder={t("Rôle", "Role")} />
                      </SelectTrigger>
                      <SelectContent>
                        {["Étudiant", "Enseignant", "Administrateur"].map((r) => (
                          <SelectItem key={r} value={r}>
                            {t(r, r)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="compte-statut" className="font-medium">
                      {t("Statut", "Status")}
                    </label>
                    <Select
                      defaultValue={editingCompte?.statut ?? "Actif"}
                      onValueChange={() => {}}
                    >
                      <SelectTrigger id="compte-statut">
                        <SelectValue placeholder={t("Statut", "Status")} />
                      </SelectTrigger>
                      <SelectContent>
                        {["Actif", "Inactif", "En attente"].map((s) => (
                          <SelectItem key={s} value={s}>
                            {t(s, s)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setIsDialogOpen(false);
                      setEditingCompte(null);
                    }}
                  >
                    {t("Annuler", "Cancel")}
                  </Button>
                  <Button type="submit" variant="brand">
                    {editingCompte ? t("Enregistrer", "Save") : t("Créer", "Create")}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Filtres */}
        <section className="mt-8" aria-labelledby="filtres-title">
          <h2 id="filtres-title" className="sr-only">
            {t("Filtres", "Filters")}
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
                  "Rechercher (nom, prénom, email)...",
                  "Search (last name, first name, email)...",
                )}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
                aria-label={t("Rechercher un compte", "Search account")}
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <Select value={filtreRole} onValueChange={setFiltreRole}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder={t("Rôle", "Role")} />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((r) => (
                    <SelectItem key={r} value={r}>
                      {t(r, r)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={filtreStatut} onValueChange={setFiltreStatut}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder={t("Statut", "Status")} />
                </SelectTrigger>
                <SelectContent>
                  {statutsCompte.map((s) => (
                    <SelectItem key={s} value={s}>
                      {t(s, s)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        {/* Tableau des comptes */}
        <section className="mt-6" aria-labelledby="liste-title">
          <h2 id="liste-title" className="sr-only">
            {t("Liste des comptes", "Account list")}
          </h2>
          <div className="overflow-x-auto border border-border rounded-lg">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50 text-muted-foreground">
                  <th scope="col" className="px-4 py-3 font-medium">
                    {t("Utilisateur", "User")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium hidden md:table-cell">
                    {t("Rôle", "Role")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    {t("Statut", "Status")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium hidden lg:table-cell">
                    {t("Dernière connexion", "Last login")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium hidden md:table-cell">
                    {t("Infos supplémentaires", "Additional info")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium text-right">
                    {t("Actions", "Actions")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {comptesFiltres.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">
                      {t(
                        "Aucun compte ne correspond aux filtres.",
                        "No accounts match the filters.",
                      )}
                    </td>
                  </tr>
                ) : (
                  comptesFiltres.map((compte) => (
                    <tr
                      key={compte.id}
                      className="border-b border-border last:border-b-0 hover:bg-muted/30"
                    >
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-ink">
                            {getRoleIcon(compte.role)}
                          </div>
                          <div>
                            <p className="font-medium">
                              {compte.prenom} {compte.nom}
                            </p>
                            <p className="text-xs text-muted-foreground">{compte.email}</p>
                            <p className="text-xs font-mono text-muted-foreground">{compte.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell">
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${getRoleBadge(compte.role)}`}
                        >
                          {t(compte.role, compte.role)}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${getStatutBadge(compte.statut)}`}
                        >
                          {t(compte.statut, compte.statut)}
                        </span>
                      </td>
                      <td className="px-4 py-4 hidden lg:table-cell text-muted-foreground">
                        {compte.derniereConnexion}
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell text-muted-foreground">
                        {"compteEtu" in compte && compte.compteEtu && (
                          <span>
                            {t("N° étudiant :", "Student ID:")} {compte.compteEtu}
                          </span>
                        )}
                        {"matieres" in compte && compte.matieres && (
                          <span>
                            {t("Matières :", "Subjects:")} {compte.matieres}
                          </span>
                        )}
                        {"service" in compte && compte.service && (
                          <span>
                            {t("Service :", "Department:")} {compte.service}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleToggleStatut(compte)}
                            aria-label={
                              compte.statut === "Actif"
                                ? t(
                                    `Désactiver ${compte.prenom} ${compte.nom}`,
                                    `Deactivate ${compte.prenom} ${compte.nom}`,
                                  )
                                : t(
                                    `Activer ${compte.prenom} ${compte.nom}`,
                                    `Activate ${compte.prenom} ${compte.nom}`,
                                  )
                            }
                          >
                            {compte.statut === "Actif" ? (
                              <UserX className="size-4" />
                            ) : (
                              <UserCheck className="size-4" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleResetPassword(compte)}
                            aria-label={t(
                              `Réinitialiser mot de passe ${compte.prenom} ${compte.nom}`,
                              `Reset password ${compte.prenom} ${compte.nom}`,
                            )}
                          >
                            <Key className="size-4" aria-hidden="true" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEdit(compte)}
                            aria-label={t(
                              `Modifier ${compte.prenom} ${compte.nom}`,
                              `Edit ${compte.prenom} ${compte.nom}`,
                            )}
                          >
                            <Edit className="size-4" aria-hidden="true" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:bg-destructive/10"
                            onClick={() => handleDelete(compte)}
                            aria-label={t(
                              `Supprimer ${compte.prenom} ${compte.nom}`,
                              `Delete ${compte.prenom} ${compte.nom}`,
                            )}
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
              {MOCK_COMPTES.length} {t("comptes au total", "total accounts")}
            </p>
          </div>
        </section>

        {/* Résumé par rôle */}
        <section className="mt-8" aria-labelledby="resume-title">
          <h3 id="resume-title" className="font-display text-xl font-medium">
            {t("Répartition par rôle", "Distribution by role")}
          </h3>
          <dl className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="border border-border bg-card p-4 rounded-lg">
              <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                <GraduationCap aria-hidden="true" className="size-4 text-blue-600" />{" "}
                {t("Étudiants", "Students")}
              </dt>
              <dd className="mt-1 font-display text-3xl font-medium">
                {MOCK_COMPTES.filter((c) => c.role === "Étudiant").length}
              </dd>
              <dd className="mt-1 text-sm text-muted-foreground">
                {MOCK_COMPTES.filter((c) => c.role === "Étudiant" && c.statut === "Actif").length}{" "}
                {t("actifs", "active")}
              </dd>
            </div>
            <div className="border border-border bg-card p-4 rounded-lg">
              <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users aria-hidden="true" className="size-4 text-purple-600" />{" "}
                {t("Enseignants", "Teachers")}
              </dt>
              <dd className="mt-1 font-display text-3xl font-medium">
                {MOCK_COMPTES.filter((c) => c.role === "Enseignant").length}
              </dd>
              <dd className="mt-1 text-sm text-muted-foreground">
                {MOCK_COMPTES.filter((c) => c.role === "Enseignant" && c.statut === "Actif").length}{" "}
                {t("actifs", "active")}
              </dd>
            </div>
            <div className="border border-border bg-card p-4 rounded-lg">
              <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield aria-hidden="true" className="size-4 text-orange-600" />{" "}
                {t("Administrateurs", "Administrators")}
              </dt>
              <dd className="mt-1 font-display text-3xl font-medium">
                {MOCK_COMPTES.filter((c) => c.role === "Administrateur").length}
              </dd>
              <dd className="mt-1 text-sm text-muted-foreground">
                {
                  MOCK_COMPTES.filter((c) => c.role === "Administrateur" && c.statut === "Actif")
                    .length
                }{" "}
                {t("actifs", "active")}
              </dd>
            </div>
          </dl>
        </section>
      </Container>
    </div>
  );
}
