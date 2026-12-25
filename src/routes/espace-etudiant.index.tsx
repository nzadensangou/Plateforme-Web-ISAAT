import { createFileRoute, redirect } from "@tanstack/react-router";

// L'entrée d'un espace mène à son tableau de bord ; la mise en page parente contrôle la connexion.
export const Route = createFileRoute("/espace-etudiant/")({
  beforeLoad: () => {
    throw redirect({ to: "/espace-etudiant/tableau-de-bord" });
  },
});
