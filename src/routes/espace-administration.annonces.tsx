import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Megaphone,
  LogOut,
  Plus,
  Eye,
  Edit,
  MoreHorizontal,
  Trash2,
  Send,
  Bell,
  Users,
  GraduationCap,
  Briefcase,
  ChevronDown,
  Filter,
  Clock,
  CheckCircle,
} from "lucide-react";
import { useEffect, useState } from "react";

import { Logo } from "@/components/site/Logo";
import { Container, DemoNotice } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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

export const Route = createFileRoute("/espace-administration/annonces")({
  head: () => ({
    meta: [
      ...pageMeta(
        "Espace administration : gestion des annonces",
        "Sending announcements and notifications to ISSAT students, teachers and staff.",
      ),
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AnnoncesPage,
});

const destinataires = ["Tous", "Étudiants", "Enseignants", "Administration"] as const;
const canaux = ["Tous", "Email", "Notification in-app", "SMS"] as const;

const MOCK_ANNONCES = [
  {
    id: "ANN001",
    titre: "Rentrée 2027 : calendrier et modalités",
    contenu:
      "La rentrée académique 2027 aura lieu le 4 octobre. La semaine d'intégration se tiendra du 4 au 8 octobre. Les emplois du temps seront disponibles sur l'espace étudiant à partir du 25 septembre.",
    destinataire: "Étudiants",
    canal: "Email + Notification",
    statut: "Envoyé",
    dateEnvoi: "25/09/2027 09:00",
    lu: 756,
    total: 847,
  },
  {
    id: "ANN002",
    titre: "Réunion pédagogique - préparation rentrée",
    contenu:
      "Tous les enseignants sont convoqués pour la réunion de rentrée le 29 septembre à 10h en amphithéâtre Turing. Ordre du jour : nouveaux programmes, répartition des cours, projets transversaux.",
    destinataire: "Enseignants",
    canal: "Email",
    statut: "Envoyé",
    dateEnvoi: "20/09/2027 14:30",
    lu: 38,
    total: 42,
  },
  {
    id: "ANN003",
    titre: "Maintenance serveur - indisponibilité espace étudiant",
    contenu:
      "Une maintenance programmée aura lieu le samedi 15 octobre de 22h à 6h. L'espace étudiant et l'espace administration seront inaccessibles pendant cette période.",
    destinataire: "Tous",
    canal: "Email + Notification + SMS",
    statut: "Programmé",
    dateEnvoi: "14/10/2027 22:00",
    lu: 0,
    total: 889,
  },
  {
    id: "ANN004",
    titre: "Forum des entreprises 2027 - appel à participation",
    contenu:
      "Le forum des entreprises aura lieu le 11 mars 2027. Les entreprises intéressées pour présenter leurs offres de stage/emploi peuvent s'inscrire via le formulaire en ligne avant le 15 février.",
    destinataire: "Étudiants",
    canal: "Notification",
    statut: "Brouillon",
    dateEnvoi: "—",
    lu: 0,
    total: 0,
  },
] as const;

function AnnoncesPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [search, setSearch] = useState("");
  const [filtreDestinataire, setFiltreDestinataire] = useState("Tous");
  const [filtreCanal, setFiltreCanal] = useState("Tous");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [nouvelleAnnonce, setNouvelleAnnonce] = useState({
    titre: "",
    contenu: "",
    destinataire: "Étudiants",
    canal: "Email + Notification",
  });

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

  const handleSubmitAnnonce = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulation d'envoi
    alert(
      t("Annonce créée (démonstration) : ", "Announcement created (demo): ") +
        nouvelleAnnonce.titre,
    );
    setIsDialogOpen(false);
    setNouvelleAnnonce({
      titre: "",
      contenu: "",
      destinataire: "Étudiants",
      canal: "Email + Notification",
    });
  };

  const annoncesFiltrees = MOCK_ANNONCES.filter((a) => {
    const matchSearch =
      a.titre.toLowerCase().includes(search.toLowerCase()) ||
      a.contenu.toLowerCase().includes(search.toLowerCase());
    const matchDestinataire =
      filtreDestinataire === "Tous" || a.destinataire === filtreDestinataire;
    const matchCanal = filtreCanal === "Tous" || a.canal === filtreCanal;
    return matchSearch && matchDestinataire && matchCanal;
  });

  const getStatutBadge = (statut: string) => {
    const variants: Record<string, string> = {
      Envoyé: "bg-green-100 text-green-700",
      Programmé: "bg-blue-100 text-blue-700",
      Brouillon: "bg-amber-100 text-amber-700",
    };
    return variants[statut] || "bg-gray-100 text-gray-700";
  };

  const getDestinataireIcon = (dest: string) => {
    switch (dest) {
      case "Étudiants":
        return <GraduationCap className="size-3" aria-hidden="true" />;
      case "Enseignants":
        return <Users className="size-3" aria-hidden="true" />;
      case "Administration":
        return <Briefcase className="size-3" aria-hidden="true" />;
      default:
        return <Users className="size-3" aria-hidden="true" />;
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
              {t("Administration · Annonces", "Administration · Announcements")}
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
            "Espace administration de démonstration : les annonces sont fictives, aucun envoi réel n'est effectué.",
            "Admin demo space: announcements are fictional, no real sending is performed.",
          )}
        </DemoNotice>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-4xl font-medium tracking-tight">
              {t("Gestion des annonces", "Announcement management")}
            </h1>
            <p className="mt-2 text-muted-foreground">
              {annoncesFiltrees.length} {t("annonce", "announcement")}
              {annoncesFiltrees.length > 1 ? t("s", "s") : ""} {t("sur", "of")}{" "}
              {MOCK_ANNONCES.length}
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="brand" size="lg" className="gap-2">
                <Plus className="size-4" aria-hidden="true" />{" "}
                {t("Nouvelle annonce", "New announcement")}
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>
                  {t("Créer une nouvelle annonce", "Create a new announcement")}
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmitAnnonce} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="annonce-titre" className="font-medium">
                    {t("Titre", "Title")}
                  </label>
                  <Input
                    id="annonce-titre"
                    placeholder={t("Titre de l'annonce", "Announcement title")}
                    value={nouvelleAnnonce.titre}
                    onChange={(e) =>
                      setNouvelleAnnonce({ ...nouvelleAnnonce, titre: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="annonce-contenu" className="font-medium">
                    {t("Contenu", "Content")}
                  </label>
                  <Textarea
                    id="annonce-contenu"
                    placeholder={t("Contenu de l'annonce...", "Announcement content...")}
                    value={nouvelleAnnonce.contenu}
                    onChange={(e) =>
                      setNouvelleAnnonce({ ...nouvelleAnnonce, contenu: e.target.value })
                    }
                    rows={6}
                    required
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="annonce-destinataire" className="font-medium">
                      {t("Destinataires", "Recipients")}
                    </label>
                    <Select
                      value={nouvelleAnnonce.destinataire}
                      onValueChange={(v) =>
                        setNouvelleAnnonce({ ...nouvelleAnnonce, destinataire: v })
                      }
                    >
                      <SelectTrigger id="annonce-destinataire">
                        <SelectValue placeholder={t("Destinataires", "Recipients")} />
                      </SelectTrigger>
                      <SelectContent>
                        {destinataires.map((d) => (
                          <SelectItem key={d} value={d}>
                            {t(d, d)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="annonce-canal" className="font-medium">
                      {t("Canaux", "Channels")}
                    </label>
                    <Select
                      value={nouvelleAnnonce.canal}
                      onValueChange={(v) => setNouvelleAnnonce({ ...nouvelleAnnonce, canal: v })}
                    >
                      <SelectTrigger id="annonce-canal">
                        <SelectValue placeholder={t("Canaux", "Channels")} />
                      </SelectTrigger>
                      <SelectContent>
                        {canaux.map((c) => (
                          <SelectItem key={c} value={c}>
                            {t(c, c)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    {t("Annuler", "Cancel")}
                  </Button>
                  <Button type="submit" variant="brand">
                    <Send className="size-4 mr-2" aria-hidden="true" /> {t("Envoyer", "Send")}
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
                placeholder={t("Rechercher (titre, contenu)...", "Search (title, content)...")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
                aria-label={t("Rechercher une annonce", "Search announcement")}
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <Select value={filtreDestinataire} onValueChange={setFiltreDestinataire}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder={t("Destinataires", "Recipients")} />
                </SelectTrigger>
                <SelectContent>
                  {destinataires.map((d) => (
                    <SelectItem key={d} value={d}>
                      {t(d, d)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={filtreCanal} onValueChange={setFiltreCanal}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder={t("Canaux", "Channels")} />
                </SelectTrigger>
                <SelectContent>
                  {canaux.map((c) => (
                    <SelectItem key={c} value={c}>
                      {t(c, c)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        {/* Liste des annonces */}
        <section className="mt-6" aria-labelledby="liste-title">
          <h2 id="liste-title" className="sr-only">
            {t("Liste des annonces", "Announcement list")}
          </h2>
          <div className="overflow-x-auto border border-border rounded-lg">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50 text-muted-foreground">
                  <th scope="col" className="px-4 py-3 font-medium">
                    {t("Annonce", "Announcement")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium hidden md:table-cell">
                    {t("Destinataires", "Recipients")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium hidden lg:table-cell">
                    {t("Canal", "Channel")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    {t("Statut", "Status")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium hidden lg:table-cell">
                    {t("Date / Heure", "Date / Time")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium hidden md:table-cell">
                    {t("Lecture", "Read")}
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium text-right">
                    {t("Actions", "Actions")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {annoncesFiltrees.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">
                      {t(
                        "Aucune annonce ne correspond aux filtres.",
                        "No announcements match the filters.",
                      )}
                    </td>
                  </tr>
                ) : (
                  annoncesFiltrees.map((annonce) => (
                    <tr
                      key={annonce.id}
                      className="border-b border-border last:border-b-0 hover:bg-muted/30"
                    >
                      <td className="px-4 py-4 max-w-xs">
                        <div>
                          <p className="font-medium line-clamp-1">{annonce.titre}</p>
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {annonce.contenu}
                          </p>
                        </div>
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell">
                        <div className="flex items-center gap-1">
                          {getDestinataireIcon(annonce.destinataire)}
                          <span>{t(annonce.destinataire, annonce.destinataire)}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 hidden lg:table-cell text-muted-foreground">
                        {annonce.canal}
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${getStatutBadge(annonce.statut)}`}
                        >
                          {t(annonce.statut, annonce.statut)}
                        </span>
                      </td>
                      <td className="px-4 py-4 hidden lg:table-cell text-muted-foreground">
                        {annonce.dateEnvoi}
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell">
                        {annonce.total > 0 ? (
                          <div className="flex items-center gap-2">
                            <span className="font-medium">
                              {annonce.lu}/{annonce.total}
                            </span>
                            <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                              <div
                                className="h-full bg-brand"
                                style={{
                                  width: `${Math.round((annonce.lu / annonce.total) * 100)}%`,
                                }}
                              />
                            </div>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={t(`Voir ${annonce.titre}`, `View ${annonce.titre}`)}
                          >
                            <Eye className="size-4" aria-hidden="true" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={t(`Modifier ${annonce.titre}`, `Edit ${annonce.titre}`)}
                          >
                            <Edit className="size-4" aria-hidden="true" />
                          </Button>
                          {annonce.statut !== "Envoyé" && (
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label={t(`Envoyer ${annonce.titre}`, `Send ${annonce.titre}`)}
                            >
                              <Send className="size-4" aria-hidden="true" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:bg-destructive/10"
                            aria-label={t(`Supprimer ${annonce.titre}`, `Delete ${annonce.titre}`)}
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
        </section>

        {/* Statistiques globales */}
        <section className="mt-8" aria-labelledby="stats-title">
          <h3 id="stats-title" className="font-display text-xl font-medium">
            {t("Statistiques d'envoi", "Sending statistics")}
          </h3>
          <dl className="mt-4 grid gap-4 sm:grid-cols-4">
            <div className="border border-border bg-card p-4 rounded-lg">
              <dt className="text-sm text-muted-foreground">
                {t("Total annonces envoyées", "Total announcements sent")}
              </dt>
              <dd className="mt-1 font-display text-3xl font-medium">
                {MOCK_ANNONCES.filter((a) => a.statut === "Envoyé").length}
              </dd>
            </div>
            <div className="border border-border bg-card p-4 rounded-lg">
              <dt className="text-sm text-muted-foreground">
                {t("Taux de lecture moyen", "Average read rate")}
              </dt>
              <dd className="mt-1 font-display text-3xl font-medium">82%</dd>
            </div>
            <div className="border border-border bg-card p-4 rounded-lg">
              <dt className="text-sm text-muted-foreground">
                {t("Annonces programmées", "Scheduled announcements")}
              </dt>
              <dd className="mt-1 font-display text-3xl font-medium">
                {MOCK_ANNONCES.filter((a) => a.statut === "Programmé").length}
              </dd>
            </div>
            <div className="border border-border bg-card p-4 rounded-lg">
              <dt className="text-sm text-muted-foreground">
                {t("Brouillons en attente", "Pending drafts")}
              </dt>
              <dd className="mt-1 font-display text-3xl font-medium">
                {MOCK_ANNONCES.filter((a) => a.statut === "Brouillon").length}
              </dd>
            </div>
          </dl>
        </section>
      </Container>
    </div>
  );
}
