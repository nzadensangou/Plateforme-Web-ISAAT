/**
 * Connexion de démonstration des espaces ISSAT : aucun compte réel, aucune vérification serveur.
 * Seuls les comptes de démonstration affichés à l'écran sont acceptés.
 * CECI EST UNE DÉMONSTRATION : aucune sécurité réelle n'est implémentée.
 */

export type DemoRole = "etudiant" | "enseignant" | "administration";

export interface DemoAccount {
  identifiant: string;
  motDePasse: string;
  role: DemoRole;
  nom: string;
  prenom: string;
  email: string;
}

export type DemoSession = Omit<DemoAccount, "motDePasse">;

// Adresses en « .example » : domaine réservé, aucune boîte réelle.
export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    identifiant: "nadege.mbarga@etu.issat.example",
    motDePasse: "demo-2026",
    role: "etudiant",
    nom: "Mbarga",
    prenom: "Nadège",
    email: "nadege.mbarga@etu.issat.example",
  },
  {
    identifiant: "admin@issat.example",
    motDePasse: "demo-admin",
    role: "administration",
    nom: "Administrateur",
    prenom: "ISSAT",
    email: "admin@issat.example",
  },
];

export const DEMO_SESSION_KEY = "issat-demo-session";

/** Racine de l'espace privé réservé à chaque rôle. */
export const SPACE_PATHS: Record<DemoRole, string> = {
  etudiant: "/espace-etudiant",
  enseignant: "/espace-enseignant",
  administration: "/espace-administration",
};

const ROLES = Object.keys(SPACE_PATHS) as DemoRole[];
const isInside = (pathname: string, root: string) =>
  pathname === root || pathname.startsWith(`${root}/`);

/** Un rôle n'accède qu'à son propre espace ; les pages publiques restent ouvertes à tous. */
export function canAccess(role: DemoRole, pathname: string): boolean {
  const owner = ROLES.find((r) => isInside(pathname, SPACE_PATHS[r]));
  return owner === undefined || owner === role;
}

export function getRedirectPath(role: DemoRole): string {
  return `${SPACE_PATHS[role]}/tableau-de-bord`;
}

/** Après connexion : la page demandée si elle appartient à l'espace du rôle, sinon son tableau de bord. */
export function resolveDestination(role: DemoRole, redirect?: string): string {
  return redirect && redirect.startsWith(`${SPACE_PATHS[role]}/`)
    ? redirect
    : getRedirectPath(role);
}

/** Session de démonstration courante (navigateur uniquement). */
export function readDemoSession(): DemoSession | null {
  try {
    const raw = window.sessionStorage.getItem(DEMO_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DemoSession>;
    return parsed.role && ROLES.includes(parsed.role) ? (parsed as DemoSession) : null;
  } catch {
    return null;
  }
}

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
      "Identifiant ou mot de passe incorrect. Cet espace est une démonstration : utilisez l'un des comptes indiqués sur cette page.";
  }
  return { errors, account };
}
