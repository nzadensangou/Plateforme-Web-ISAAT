/** Configuration des quatre espaces connectés (français uniquement en V1). */
export type Role = 'etudiant' | 'enseignant' | 'administration' | 'reseau';

export type IconeNom =
  | 'tableau' | 'planning' | 'notes' | 'communiques' | 'requetes' | 'ressources' | 'recherche'
  | 'offres' | 'saisie' | 'validation' | 'actualites' | 'concours' | 'messages' | 'utilisateurs'
  | 'annuaire' | 'evenements' | 'partenariats' | 'plus';

export type EntreeNav = { href: string; label: string; icone: IconeNom; mobile?: boolean };

export type ConfigEspace = {
  base: string;
  titre: string;
  utilisateur: { nom: string; detail: string };
  items: EntreeNav[];
};

export const espaces: Record<Role, ConfigEspace> = {
  etudiant: {
    base: '/etudiant',
    titre: 'Espace étudiant',
    utilisateur: { nom: 'Aïcha Mballa', detail: 'Génie informatique · Niveau 4' },
    items: [
      { href: '/etudiant/tableau-de-bord', label: 'Tableau de bord', icone: 'tableau', mobile: true },
      { href: '/etudiant/emploi-du-temps', label: 'Emploi du temps', icone: 'planning', mobile: true },
      { href: '/etudiant/notes', label: 'Mes notes', icone: 'notes', mobile: true },
      { href: '/etudiant/communiques', label: 'Communiqués', icone: 'communiques', mobile: true },
      { href: '/etudiant/requetes', label: 'Mes requêtes', icone: 'requetes' },
      { href: '/etudiant/offres', label: 'Stages et emplois', icone: 'offres' },
      { href: '/etudiant/ressources', label: 'Ressources de cours', icone: 'ressources' },
      { href: '/etudiant/recherche', label: 'Rechercher', icone: 'recherche' },
    ],
  },
  enseignant: {
    base: '/enseignant',
    titre: 'Espace enseignant',
    utilisateur: { nom: 'Dr Paul Atangana', detail: 'Département de génie informatique' },
    items: [
      { href: '/enseignant/tableau-de-bord', label: 'Tableau de bord', icone: 'tableau', mobile: true },
      { href: '/enseignant/saisie-notes', label: 'Saisie des notes', icone: 'saisie', mobile: true },
    ],
  },
  administration: {
    base: '/administration',
    titre: 'Administration',
    utilisateur: { nom: 'Mme Solange Eyenga', detail: 'Scolarité' },
    items: [
      { href: '/administration/tableau-de-bord', label: 'Tableau de bord', icone: 'tableau', mobile: true },
      { href: '/administration/validation-notes', label: 'Validation des notes', icone: 'validation', mobile: true },
      { href: '/administration/messages', label: 'Messages reçus', icone: 'messages', mobile: true },
      { href: '/administration/requetes', label: 'Requêtes étudiantes', icone: 'requetes', mobile: true },
      { href: '/administration/actualites', label: 'Actualités et avis', icone: 'actualites' },
      { href: '/administration/concours', label: 'Informations du concours', icone: 'concours' },
      { href: '/administration/emplois-du-temps', label: 'Emplois du temps', icone: 'planning' },
      { href: '/administration/utilisateurs', label: 'Utilisateurs et rôles', icone: 'utilisateurs' },
    ],
  },
  reseau: {
    base: '/reseau',
    titre: 'Réseau de l’école',
    utilisateur: { nom: 'Compte de démonstration', detail: 'Ancien diplômé ou entreprise' },
    items: [
      { href: '/reseau/offres', label: 'Stages et emplois', icone: 'offres', mobile: true },
      { href: '/reseau/annuaire', label: 'Annuaire des anciens', icone: 'annuaire', mobile: true },
      { href: '/reseau/evenements', label: 'Événements', icone: 'evenements', mobile: true },
      { href: '/reseau/partenariats', label: 'Partenariats', icone: 'partenariats', mobile: true },
    ],
  },
};
