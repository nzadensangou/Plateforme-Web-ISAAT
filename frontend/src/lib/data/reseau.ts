/** DONNÉES D'EXEMPLE — réseau (anciens diplômés et entreprises). Les entreprises et personnes sont fictives. */
export type Offre = {
  id: string;
  titre: string;
  entreprise: string;
  type: 'Stage' | 'Emploi' | 'Projet de fin d’études';
  ville: string;
  filiere: string;
  publiee: string;
  limite: string;
  description: string;
  contact: string;
};

export const offres: Offre[] = [
  { id: 'o1', titre: 'Stage de 3 mois — développement web', entreprise: 'Atelier Numérique du Centre', type: 'Stage', ville: 'Yaoundé', filiere: 'Génie informatique', publiee: '2026-12-09', limite: '2027-01-31',
    description: 'Vous participez au développement d’un site de gestion de rendez-vous pour des cliniques. Technologies : TypeScript, PostgreSQL. Encadrement par un ingénieur senior. Indemnité de stage.', contact: 'stages@atelier-numerique.example' },
  { id: 'o2', titre: 'Ingénieur réseaux junior', entreprise: 'Réseaux Télécom Littoral', type: 'Emploi', ville: 'Douala', filiere: 'Réseaux et télécommunications', publiee: '2026-12-04', limite: '2027-01-15',
    description: 'Déploiement et supervision de liaisons pour des clients professionnels. Déplacements ponctuels en région. CDI après période d’essai.', contact: 'recrutement@reseaux-littoral.example' },
  { id: 'o3', titre: 'PFE — système photovoltaïque pour une école rurale', entreprise: 'Énergie Solaire du Mbam', type: 'Projet de fin d’études', ville: 'Yaoundé', filiere: 'Génie électrique', publiee: '2026-11-28', limite: '2027-02-15',
    description: 'Dimensionner et chiffrer une installation solaire pour une école de village. Visite de site comprise. Rapport remis à l’entreprise et à l’école.', contact: 'projets@solaire-mbam.example' },
  { id: 'o4', titre: 'Stage — assistant conducteur de travaux', entreprise: 'Bâtiments Équatoriaux', type: 'Stage', ville: 'Douala', filiere: 'Génie civil', publiee: '2026-11-25', limite: '2027-01-20',
    description: 'Suivi de chantier d’un immeuble de quatre étages : relevés, contrôle des livraisons, comptes rendus hebdomadaires.', contact: 'chantiers@batiments-equatoriaux.example' },
  { id: 'o5', titre: 'Administrateur de bases de données', entreprise: 'Coopérative financière du Nord', type: 'Emploi', ville: 'Garoua', filiere: 'Génie informatique', publiee: '2026-11-20', limite: '2027-02-28',
    description: 'Exploitation et sauvegarde des bases clients, optimisation des requêtes, astreintes occasionnelles. Expérience de 2 ans appréciée.', contact: 'rh@cooperative-nord.example' },
  { id: 'o6', titre: 'PFE — application mobile de suivi des cultures', entreprise: 'AgriLien', type: 'Projet de fin d’études', ville: 'Bafoussam', filiere: 'Génie informatique', publiee: '2026-11-15', limite: '2027-02-10',
    description: 'Concevoir une application légère, utilisable avec une connexion intermittente, pour des groupes de producteurs.', contact: 'projets@agrilien.example' },
];

export type Ancien = { id: string; nom: string; promotion: number; filiere: string; ville: string; poste?: string; employeur?: string };

export const anciens: Ancien[] = [
  { id: 'a1', nom: 'Marie-Claire Ebogo', promotion: 2018, filiere: 'Génie informatique', ville: 'Yaoundé', poste: 'Cheffe de projet numérique', employeur: 'Atelier Numérique du Centre' },
  { id: 'a2', nom: 'Idriss Nganou', promotion: 2019, filiere: 'Réseaux et télécommunications', ville: 'Douala', poste: 'Ingénieur réseaux' },
  { id: 'a3', nom: 'Sandrine Tamo', promotion: 2016, filiere: 'Génie civil', ville: 'Bafoussam', poste: 'Ingénieure travaux', employeur: 'Bâtiments Équatoriaux' },
  { id: 'a4', nom: 'Yannick Mbarga', promotion: 2020, filiere: 'Génie électrique', ville: 'Yaoundé' },
  { id: 'a5', nom: 'Laure Kenfack', promotion: 2018, filiere: 'Génie informatique', ville: 'Douala', poste: 'Développeuse', employeur: 'Studio Équateur' },
  { id: 'a6', nom: 'Gaston Abena', promotion: 2017, filiere: 'Génie électrique', ville: 'Garoua', poste: 'Responsable de maintenance' },
  { id: 'a7', nom: 'Prisca Noumbissi', promotion: 2021, filiere: 'Réseaux et télécommunications', ville: 'Yaoundé', employeur: 'Réseaux Télécom Littoral' },
  { id: 'a8', nom: 'Clovis Fotsing', promotion: 2016, filiere: 'Génie civil', ville: 'Yaoundé', poste: 'Ingénieur bureau d’études' },
];

export const evenements = [
  { id: 'e1', date: '2027-01-16', titre: 'Atelier CV et entretien d’embauche', lieu: 'Campus, salle B03', type: 'Atelier', texte: 'Des anciens relisent vos CV et vous font passer un entretien d’essai.' },
  { id: 'e2', date: '2027-01-30', titre: 'Conférence : l’énergie solaire au Cameroun', lieu: 'Campus, Amphi 1', type: 'Conférence', texte: 'Retours d’expérience d’anciens du département de génie électrique.' },
  { id: 'e3', date: '2027-02-13', titre: 'Retrouvailles — promotions 2016 à 2021', lieu: 'Yaoundé', type: 'Rencontre', texte: 'Une journée pour se retrouver et présenter son parcours aux étudiants.' },
  { id: 'e4', date: '2027-03-06', titre: 'Forum stages et emplois', lieu: 'Campus', type: 'Forum', texte: 'Les entreprises partenaires présentent leurs offres et reçoivent les candidatures.' },
];

export const partenariats = [
  { id: 'p1', organisation: 'Réseaux Télécom Littoral', objet: 'Convention de stage pour la filière Réseaux', date: '2026-11-18', statut: 'en_cours' },
  { id: 'p2', organisation: 'Atelier Numérique du Centre', objet: 'Projets tutorés pour des étudiants de 4e année', date: '2026-10-02', statut: 'traitee' },
];

export const villes = [...new Set(offres.map((o) => o.ville))].sort();
export const filieres = ['Génie informatique', 'Réseaux et télécommunications', 'Génie civil', 'Génie électrique'];
