/** DONNÉES D'EXEMPLE — espace étudiant. « Maintenant » est fixé pour que la maquette soit toujours cohérente. */
export const maintenant = { jour: 1, heure: '09:40', libelle: 'mardi 15 décembre 2026' };

export const profil = {
  prenom: 'Aïcha',
  nom: 'Mballa',
  matricule: '24GI0412',
  filiere: 'Génie informatique',
  niveau: 'Niveau 4',
  semestre: 'Semestre 7',
};

export const jours = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
export const datesSemaine = [14, 15, 16, 17, 18, 19]; // décembre 2026

export type Cours = {
  id: string;
  jour: number;
  debut: string;
  fin: string;
  matiere: string;
  type: 'CM' | 'TD' | 'TP' | 'Rattrapage';
  enseignant: string;
  salle: string;
  changement?: { ancienneSalle: string };
  report?: { motif: string; nouvelle: string };
};

export const cours: Cours[] = [
  { id: 'c1', jour: 0, debut: '08:00', fin: '10:00', matiere: 'Génie logiciel', type: 'CM', enseignant: 'Pr Émilienne Nkodo', salle: 'Amphi 2' },
  { id: 'c2', jour: 0, debut: '10:15', fin: '12:15', matiere: 'Bases de données avancées', type: 'TD', enseignant: 'Dr Paul Atangana', salle: 'B03' },
  { id: 'c3', jour: 0, debut: '14:00', fin: '17:00', matiere: 'Réseaux', type: 'TP', enseignant: 'M. Raoul Tchoumi', salle: 'Labo 1' },
  { id: 'c4', jour: 1, debut: '08:00', fin: '10:00', matiere: 'Interaction homme-machine', type: 'CM', enseignant: 'Dr Cynthia Mbarga', salle: 'Amphi 2' },
  { id: 'c5', jour: 1, debut: '10:15', fin: '12:15', matiere: 'Anglais technique', type: 'TD', enseignant: 'Mme Grace Fon', salle: 'A05', changement: { ancienneSalle: 'A12' } },
  { id: 'c6', jour: 1, debut: '14:00', fin: '16:00', matiere: 'Génie logiciel', type: 'TD', enseignant: 'Pr Émilienne Nkodo', salle: 'B03' },
  { id: 'c7', jour: 2, debut: '08:00', fin: '10:00', matiere: 'Systèmes d’exploitation', type: 'CM', enseignant: 'M. Thierry Owona', salle: 'Amphi 1' },
  { id: 'c8', jour: 2, debut: '10:15', fin: '12:15', matiere: 'Bases de données avancées', type: 'CM', enseignant: 'Dr Paul Atangana', salle: 'Amphi 1', report: { motif: 'Enseignant absent', nouvelle: 'jeudi 17 décembre, 14 h, salle B03' } },
  { id: 'c9', jour: 3, debut: '08:00', fin: '10:00', matiere: 'Réseaux', type: 'CM', enseignant: 'M. Raoul Tchoumi', salle: 'Amphi 2' },
  { id: 'c10', jour: 3, debut: '10:15', fin: '12:15', matiere: 'Interaction homme-machine', type: 'TP', enseignant: 'Dr Cynthia Mbarga', salle: 'Labo 2' },
  { id: 'c11', jour: 3, debut: '14:00', fin: '16:00', matiere: 'Bases de données avancées', type: 'Rattrapage', enseignant: 'Dr Paul Atangana', salle: 'B03' },
  { id: 'c12', jour: 4, debut: '08:00', fin: '10:00', matiere: 'Systèmes d’exploitation', type: 'TD', enseignant: 'M. Thierry Owona', salle: 'A05' },
  { id: 'c13', jour: 4, debut: '10:15', fin: '12:15', matiere: 'Génie logiciel', type: 'CM', enseignant: 'Pr Émilienne Nkodo', salle: 'Amphi 2' },
];

export const examens = [
  { date: '2027-01-11', heure: '08:00', matiere: 'Génie logiciel', salle: 'Amphi 2', type: 'Examen' },
  { date: '2027-01-13', heure: '08:00', matiere: 'Bases de données avancées', salle: 'Amphi 1', type: 'Examen' },
  { date: '2027-01-15', heure: '08:00', matiere: 'Interaction homme-machine', salle: 'Amphi 2', type: 'Examen' },
  { date: '2027-01-18', heure: '08:00', matiere: 'Réseaux', salle: 'Amphi 1', type: 'Examen' },
  { date: '2027-01-20', heure: '08:00', matiere: 'Systèmes d’exploitation', salle: 'Amphi 2', type: 'Examen' },
  { date: '2027-01-22', heure: '08:00', matiere: 'Anglais technique', salle: 'A05', type: 'Examen' },
  { date: '2027-01-28', heure: '14:00', matiere: 'Rattrapage — Analyse numérique (semestre 6)', salle: 'B03', type: 'Rattrapage' },
];

export function prochainCours(): Cours | undefined {
  return cours.find((c) => c.jour === maintenant.jour && c.debut > maintenant.heure);
}

export function heureFr(h: string): string {
  const [hh, mm] = h.split(':');
  return mm === '00' ? `${Number(hh)} h` : `${Number(hh)} h ${mm}`;
}

export type LigneNote = {
  matiere: string;
  coef: number;
  cc: number | null;
  examen: number | null;
  statut: 'validee' | 'attente';
};

export const semestres = [
  {
    id: 's7',
    titre: 'Semestre 7 — en cours',
    note: 'Les examens ont lieu en janvier. Seul le contrôle continu (CC) est disponible pour l’instant.',
    lignes: [
      { matiere: 'Génie logiciel', coef: 3, cc: 14.5, examen: null, statut: 'validee' },
      { matiere: 'Bases de données avancées', coef: 3, cc: 12, examen: null, statut: 'validee' },
      { matiere: 'Interaction homme-machine', coef: 2, cc: 16, examen: null, statut: 'attente' },
      { matiere: 'Réseaux', coef: 3, cc: 11, examen: null, statut: 'validee' },
      { matiere: 'Systèmes d’exploitation', coef: 2, cc: 13, examen: null, statut: 'validee' },
      { matiere: 'Anglais technique', coef: 1, cc: null, examen: null, statut: 'attente' },
    ] as LigneNote[],
  },
  {
    id: 's6',
    titre: 'Semestre 6 — 2025-2026',
    note: 'Notes définitives, validées par l’administration.',
    lignes: [
      { matiere: 'Programmation orientée objet', coef: 3, cc: 15, examen: 14, statut: 'validee' },
      { matiere: 'Analyse numérique', coef: 2, cc: 11, examen: 8.5, statut: 'validee' },
      { matiere: 'Modélisation UML', coef: 2, cc: 16, examen: 15, statut: 'validee' },
      { matiere: 'Systèmes d’information', coef: 3, cc: 13, examen: 12.5, statut: 'validee' },
      { matiere: 'Électronique numérique', coef: 2, cc: 10, examen: 9, statut: 'validee' },
    ] as LigneNote[],
  },
];

/** Moyenne d'une matière : 40 % contrôle continu, 60 % examen (exemple). */
export function moyenneMatiere(l: LigneNote): number | null {
  if (l.cc === null || l.examen === null) return null;
  return Math.round((0.4 * l.cc + 0.6 * l.examen) * 100) / 100;
}

export function moyenneSemestre(lignes: LigneNote[]): number | null {
  const ok = lignes.map((l) => ({ m: moyenneMatiere(l), c: l.coef })).filter((x) => x.m !== null) as { m: number; c: number }[];
  if (ok.length !== lignes.length) return null;
  const total = ok.reduce((s, x) => s + x.m * x.c, 0);
  const coefs = ok.reduce((s, x) => s + x.c, 0);
  return Math.round((total / coefs) * 100) / 100;
}

export const fmt = (n: number) => n.toFixed(2).replace('.', ',').replace(/,00$/, '').replace(/(,\d)0$/, '$1');

export type Communique = { id: string; date: string; titre: string; categorie: string; corps: string; lu: boolean };

export const communiques: Communique[] = [
  { id: 'm1', date: '2026-12-14', titre: 'Calendrier des examens du semestre 1', categorie: 'Examens', lu: false,
    corps: 'Les examens ont lieu du 11 au 22 janvier 2027. Le détail par matière, avec les salles, figure dans la rubrique Emploi du temps. Présentez-vous 20 minutes avant le début de chaque épreuve avec votre carte d’étudiant.' },
  { id: 'm2', date: '2026-12-14', titre: 'Changement de salle — Anglais technique, mardi 15 décembre', categorie: 'Salles', lu: false,
    corps: 'Le cours d’anglais technique de mardi 10 h 15 se déroule en salle A05 (et non A12, en travaux).' },
  { id: 'm3', date: '2026-12-13', titre: 'Absence de l’enseignant de Bases de données avancées', categorie: 'Absences', lu: false,
    corps: 'Le cours magistral de mercredi 16 décembre est reporté au jeudi 17 décembre à 14 h, salle B03. Il remplace le rattrapage prévu initialement.' },
  { id: 'm4', date: '2026-12-10', titre: 'Inscription aux rattrapages du semestre 6', categorie: 'Scolarité', lu: true,
    corps: 'Les étudiants concernés s’inscrivent auprès de la scolarité avant le 18 décembre, en déposant une requête « Autre » depuis cet espace.' },
  { id: 'm5', date: '2026-12-08', titre: 'Fermeture de la scolarité du 24 décembre au 3 janvier', categorie: 'Scolarité', lu: true,
    corps: 'La scolarité est fermée pendant cette période. Les requêtes déposées seront traitées à la réouverture.' },
  { id: 'm6', date: '2026-12-02', titre: 'Projets d’IHM : rappel de la date limite', categorie: 'Enseignement', lu: true,
    corps: 'Le rapport et la maquette du projet d’IHM sont à remettre au plus tard le 3 janvier 2027.' },
];

export type Requete = {
  id: string;
  objet: string;
  type: string;
  date: string;
  statut: 'envoyee' | 'en_cours' | 'traitee' | 'rejetee';
  motif?: string;
};

export const requetes: Requete[] = [
  { id: 'r1', objet: 'Contestation de la note de CC — Réseaux', type: 'Contestation de note', date: '2026-12-11', statut: 'en_cours' },
  { id: 'r2', objet: 'Attestation d’inscription 2026-2027', type: 'Attestation', date: '2026-12-09', statut: 'envoyee' },
  { id: 'r3', objet: 'Relevé de notes du semestre 6', type: 'Relevé de notes', date: '2026-11-20', statut: 'traitee' },
  { id: 'r4', objet: 'Changement de groupe de TP', type: 'Autre', date: '2026-11-05', statut: 'rejetee', motif: 'Les groupes de TP sont fixés pour toute l’année. Vous pouvez demander un échange avec un autre étudiant.' },
];

export const typesRequete = ['Attestation', 'Relevé de notes', 'Contestation de note', 'Autre'];

export const ressources = [
  { matiere: 'Génie logiciel', titre: 'Cours et TD de génie logiciel', id: 101 },
  { matiere: 'Bases de données avancées', titre: 'Supports et corrigés de bases de données', id: 102 },
  { matiere: 'Interaction homme-machine', titre: 'Cours d’IHM et sujet du projet', id: 103 },
  { matiere: 'Réseaux', titre: 'Cours et sujets de TP réseaux', id: 104 },
  { matiere: 'Systèmes d’exploitation', titre: 'Cours de systèmes d’exploitation', id: 105 },
  { matiere: 'Anglais technique', titre: 'Documents d’anglais technique', id: 106 },
];

export function dateCourte(iso: string): string {
  return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(iso + 'T00:00:00Z'));
}
export function dateAvecAnnee(iso: string): string {
  return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso + 'T00:00:00Z'));
}
