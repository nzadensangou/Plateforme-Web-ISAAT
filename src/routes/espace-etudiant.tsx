import { createFileRoute } from "@tanstack/react-router";
import { LayoutDashboard } from "lucide-react";

import { SpaceShell, type SpaceNavItem } from "@/components/espace/SpaceShell";

export const Route = createFileRoute("/espace-etudiant")({
  head: () => ({ meta: [{ name: "robots", content: "noindex" }] }),
  component: StudentSpace,
});

const NAV: SpaceNavItem[] = [
  {
    to: "/espace-etudiant/tableau-de-bord",
    label: "Tableau de bord",
    labelEn: "Dashboard",
    icon: LayoutDashboard,
  },
];

function StudentSpace() {
  return <SpaceShell role="etudiant" name="Espace étudiant" nameEn="Student space" nav={NAV} />;
}
