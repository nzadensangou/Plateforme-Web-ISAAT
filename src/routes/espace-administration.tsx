import { createFileRoute } from "@tanstack/react-router";
import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  Megaphone,
  Newspaper,
  UserCog,
  Users,
} from "lucide-react";

import { SpaceShell, type SpaceNavItem } from "@/components/espace/SpaceShell";

export const Route = createFileRoute("/espace-administration")({
  head: () => ({ meta: [{ name: "robots", content: "noindex" }] }),
  component: AdminSpace,
});

const NAV: SpaceNavItem[] = [
  {
    to: "/espace-administration/tableau-de-bord",
    label: "Tableau de bord",
    labelEn: "Dashboard",
    icon: LayoutDashboard,
  },
  { to: "/espace-administration/etudiants", label: "Étudiants", labelEn: "Students", icon: Users },
  {
    to: "/espace-administration/enseignants",
    label: "Enseignants",
    labelEn: "Teachers",
    icon: GraduationCap,
  },
  {
    to: "/espace-administration/formations",
    label: "Formations",
    labelEn: "Programs",
    icon: BookOpen,
  },
  {
    to: "/espace-administration/actualites",
    label: "Actualités",
    labelEn: "News",
    icon: Newspaper,
  },
  {
    to: "/espace-administration/annonces",
    label: "Annonces",
    labelEn: "Announcements",
    icon: Megaphone,
  },
  { to: "/espace-administration/comptes", label: "Comptes", labelEn: "Accounts", icon: UserCog },
];

function AdminSpace() {
  return (
    <SpaceShell
      role="administration"
      name="Espace administration"
      nameEn="Administration space"
      nav={NAV}
    />
  );
}
