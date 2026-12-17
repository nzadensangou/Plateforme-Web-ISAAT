/**
 * Connexion fictive des espaces ISSAT : aucun compte réel, aucune vérification serveur.
 * Seuls les comptes de démonstration affichés à l'écran sont acceptés.
 * CECI EST UNE DÉMONSTRATION : aucune sécurité réelle n'est implémentée.
 */

export type DemoRole = "etudiant" | "administration";

export interface DemoAccount {
  identifiant: string;
  motDePasse: string;
  role: DemoRole;
  nom: string;
  prenom: string;
  email: string;
}

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    identifiant: "nadege.mbarga@etu.issat.cm",
    motDePasse: "demo-2026",
    role: "etudiant",
    nom: "Mbarga",
    prenom: "Nadège",
    email: "nadege.mbarga@etu.issat.cm",
  },
  {
    identifiant: "admin@issat.cm",
    motDePasse: "demo-admin",
    role: "administration",
    nom: "Administrateur",
    prenom: "ISSAT",
    email: "admin@issat.cm",
  },
] as const;

export const DEMO_SESSION_KEY = "issat-demo-session";

export type DemoLoginErrors = {
  identifiant?: string;
  motDePasse?: string;
  compte?: string;
};

export function checkDemoLogin(
  identifiant: string,
  motDePasse: string,
): { errors: DemoLoginErrors; account: DemoAccount | undefined } {
  const errors: DemoLoginErrors = {};
  if (identifiant.trim() === "") errors.identifiant = "Saisissez votre identifiant.";
  if (motDePasse === "") errors.motDePasse = "Saisissez votre mot de passe.";
  if (errors.identifiant || errors.motDePasse) return { errors, account: undefined };

  const account = DEMO_ACCOUNTS.find(
    (a) =>
      a.identifiant.toLowerCase() === identifiant.trim().toLowerCase() &&
      a.motDePasse === motDePasse,
  );

  if (!account) {
    errors.compte =
      "Identifiant ou mot de passe incorrect. Cet espace est une démonstration : utilisez l'un des comptes indiqués ci-dessous.";
  }
  return { errors, account };
}

export function getRedirectPath(role: DemoRole): string {
  switch (role) {
    case "etudiant":
      return "/espace-etudiant/tableau-de-bord";
    case "administration":
      return "/espace-administration/tableau-de-bord";
  }
}
