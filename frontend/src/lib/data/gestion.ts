/** DONNÉES D'EXEMPLE — enseignant et administration. */
export const classe4GI = [
  { matricule: '24GI0412', nom: 'Aïcha Mballa' },
  { matricule: '24GI0398', nom: 'Brice Nkoulou' },
  { matricule: '24GI0405', nom: 'Carine Fotso' },
  { matricule: '24GI0421', nom: 'Daniel Essomba' },
  { matricule: '24GI0433', nom: 'Estelle Tchamba' },
  { matricule: '24GI0409', nom: 'Fabrice Ndongo' },
  { matricule: '24GI0417', nom: 'Gisèle Kamga' },
  { matricule: '24GI0426', nom: 'Hervé Onana' },
  { matricule: '24GI0414', nom: 'Inès Manga' },
  { matricule: '24GI0430', nom: 'Joël Biyiti' },
];

export type StatutEval = 'a_saisir' | 'brouillon' | 'soumise' | 'validee';

export const evaluations = [
  { id: 'e1', matiere: 'Bases de données avancées', classe: 'Génie informatique, niveau 4', type: 'Contrôle continu', statut: 'a_saisir' as StatutEval, echeance: '2026-12-18' },
  { id: 'e2', matiere: 'Introduction aux bases de données', classe: 'Génie informatique, niveau 3', type: 'Contrôle continu', statut: 'soumise' as StatutEval, echeance: '2026-12-10' },
  { id: 'e3', matiere: 'Introduction aux bases de données', classe: 'Génie informatique, niveau 3', type: 'Examen du semestre 5', statut: 'validee' as StatutEval, echeance: '2026-07-09' },
];

export type Soumission = {
  id: string;
  matiere: string;
  classe: string;
  type: string;
  enseignant: string;
  soumisLe: string;
  statut: 'attente' | 'validee';
  notes: (number | null)[]; // null = absent
};

export const soumissions: Soumission[] = [
  { id: 'v1', matiere: 'Introduction aux bases de données', classe: 'Niveau 3', type: 'Contrôle continu', enseignant: 'Dr Paul Atangana', soumisLe: '2026-12-10', statut: 'attente',
    notes: [12, 14.5, 9, 13, 2, 11, null, 15, 10.5, 12.5] },
  { id: 'v2', matiere: 'Réseaux', classe: 'Niveau 4', type: 'Contrôle continu', enseignant: 'M. Raoul Tchoumi', soumisLe: '2026-12-12', statut: 'attente',
    notes: [11, 13, 12, 9.5, 14, 10, 12, 13.5, 8, 11.5] },
  { id: 'v3', matiere: 'Systèmes d’exploitation', classe: 'Niveau 4', type: 'Contrôle continu', enseignant: 'M. Thierry Owona', soumisLe: '2026-11-26', statut: 'validee',
    notes: [13, 12, 15, 11, 10, 14, 9, 12.5, 13, 11] },
];

export function statistiques(notes: (number | null)[]) {
  const vraies = notes.filter((n): n is number => n !== null);
  const moy = vraies.reduce((s, n) => s + n, 0) / vraies.length;
  return {
    moyenne: Math.round(moy * 100) / 100,
    min: Math.min(...vraies),
    max: Math.max(...vraies),
    absents: notes.length - vraies.length,
    effectif: notes.length,
  };
}

/** Une note très éloignée de la moyenne de la classe est signalée à l'administration. */
export function estAnomalie(note: number | null, moyenne: number): boolean {
  return note !== null && Math.abs(note - moyenne) >= 7;
}

export const historiqueNote = [
  { quand: '24 nov. 2026 · 10 h 12', qui: 'M. Raoul Tchoumi (enseignant)', action: 'Saisie de la note', avant: '—', apres: '11' },
  { quand: '24 nov. 2026 · 10 h 40', qui: 'M. Raoul Tchoumi (enseignant)', action: 'Soumission des notes à l’administration', avant: 'Brouillon', apres: 'En attente de validation' },
  { quand: '26 nov. 2026 · 15 h 03', qui: 'Mme Solange Eyenga (administration)', action: 'Validation et verrouillage', avant: 'En attente de validation', apres: 'Validée — verrouillée' },
];

export type Message = { id: string; de: string; email: string; sujet: string; date: string; statut: 'nouveau' | 'en_cours' | 'traite'; corps: string };
export const messages: Message[] = [
  { id: 'ms1', de: 'Rodrigue Tchinda', email: 'rodrigue.t@exemple.com', sujet: 'Le concours', date: '2026-12-14', statut: 'nouveau', corps: 'Bonjour, je passe un GCE Advanced Level en juin. Puis-je me présenter au concours de juillet si je n’ai pas encore mes résultats ?' },
  { id: 'ms2', de: 'Mme Nadège Kouam', email: 'nadege.k@exemple.com', sujet: 'Les frais', date: '2026-12-14', statut: 'nouveau', corps: 'Ma fille est admise en génie civil. Peut-on payer la scolarité en quatre tranches ?' },
  { id: 'ms3', de: 'Samuel Ateba', email: 'samuel.a@exemple.com', sujet: 'Mon dossier de candidature', date: '2026-12-12', statut: 'en_cours', corps: 'Je n’ai pas reçu de confirmation de dépôt de mon dossier envoyé la semaine dernière.' },
  { id: 'ms4', de: 'Ghislain Mekongo', email: 'ghislain.m@exemple.com', sujet: 'Les filières', date: '2026-12-09', statut: 'nouveau', corps: 'Quelles sont les différences entre génie informatique et réseaux et télécommunications ?' },
  { id: 'ms5', de: 'Aurélie Nana', email: 'aurelie.n@exemple.com', sujet: 'Autre question', date: '2026-12-05', statut: 'traite', corps: 'Y a-t-il une journée portes ouvertes cette année ?' },
];

export type RequeteAdmin = { id: string; etudiant: string; matricule: string; objet: string; type: string; date: string; statut: 'envoyee' | 'en_cours' | 'traitee' | 'rejetee'; corps: string };
export const requetesAdmin: RequeteAdmin[] = [
  { id: 'q1', etudiant: 'Aïcha Mballa', matricule: '24GI0412', objet: 'Contestation de la note de CC — Réseaux', type: 'Contestation de note', date: '2026-12-11', statut: 'en_cours', corps: 'Je pense qu’une question du CC n’a pas été prise en compte dans ma note.' },
  { id: 'q2', etudiant: 'Aïcha Mballa', matricule: '24GI0412', objet: 'Attestation d’inscription 2026-2027', type: 'Attestation', date: '2026-12-09', statut: 'envoyee', corps: 'J’ai besoin d’une attestation pour un dossier de bourse.' },
  { id: 'q3', etudiant: 'Brice Nkoulou', matricule: '24GI0398', objet: 'Relevé de notes du semestre 6', type: 'Relevé de notes', date: '2026-12-08', statut: 'envoyee', corps: 'Relevé officiel pour un stage à l’étranger.' },
  { id: 'q4', etudiant: 'Carine Fotso', matricule: '24GI0405', objet: 'Inscription au rattrapage — Analyse numérique', type: 'Autre', date: '2026-12-07', statut: 'envoyee', corps: 'Je souhaite m’inscrire au rattrapage du 28 janvier.' },
  { id: 'q5', etudiant: 'Daniel Essomba', matricule: '24GI0421', objet: 'Attestation de réussite S5', type: 'Attestation', date: '2026-11-30', statut: 'traitee', corps: 'Attestation de réussite du semestre 5.' },
];

export type ActuAdmin = { id: string; titre: string; categorie: string; urgent: boolean; statut: 'publie' | 'brouillon' | 'archive'; date: string; texte: string };
export const actusAdmin: ActuAdmin[] = [
  { id: 'n1', titre: 'Le calendrier du concours 2027 est publié', categorie: 'Concours', urgent: false, statut: 'publie', date: '2026-12-10', texte: 'Dépôt des dossiers du 15 mars au 30 juin 2027, épreuves écrites les 20 et 21 juillet.' },
  { id: 'n2', titre: 'Journée portes ouvertes le samedi 23 janvier 2027', categorie: 'Vie de l’école', urgent: false, statut: 'publie', date: '2026-12-05', texte: 'Visitez les laboratoires, rencontrez des enseignants et posez vos questions.' },
  { id: 'n3', titre: 'Changement de salle — Anglais technique, mardi 15 décembre', categorie: 'Avis', urgent: true, statut: 'publie', date: '2026-12-14', texte: 'Le cours se déroule en salle A05 et non A12.' },
  { id: 'n4', titre: 'Résultats des rattrapages du semestre 6', categorie: 'Étudiants', urgent: false, statut: 'brouillon', date: '2026-12-13', texte: 'Les résultats seront affichés le…' },
  { id: 'n5', titre: 'Fermeture de la scolarité en fin d’année', categorie: 'Avis', urgent: false, statut: 'archive', date: '2025-12-01', texte: 'La scolarité est fermée du 24 décembre 2025 au 4 janvier 2026.' },
];

export type Creneau = { id: string; groupe: string; jour: string; debut: string; fin: string; matiere: string; enseignant: string; salle: string };
export const creneaux: Creneau[] = [
  { id: 'k1', groupe: '4GI', jour: 'Mardi', debut: '14:00', fin: '16:00', matiere: 'Génie logiciel (TD)', enseignant: 'Pr Émilienne Nkodo', salle: 'B03' },
  { id: 'k2', groupe: '3GI', jour: 'Mardi', debut: '14:00', fin: '16:00', matiere: 'Algorithmique (TD)', enseignant: 'M. Jean Fouda', salle: 'B03' },
  { id: 'k3', groupe: '4GI', jour: 'Mardi', debut: '10:15', fin: '12:15', matiere: 'Anglais technique (TD)', enseignant: 'Mme Grace Fon', salle: 'A05' },
  { id: 'k4', groupe: '3GI', jour: 'Mercredi', debut: '08:00', fin: '10:00', matiere: 'Systèmes d’exploitation (CM)', enseignant: 'M. Thierry Owona', salle: 'Amphi 1' },
  { id: 'k5', groupe: '4GI', jour: 'Mercredi', debut: '08:00', fin: '10:00', matiere: 'Systèmes d’exploitation (CM)', enseignant: 'M. Thierry Owona', salle: 'Amphi 1' },
  { id: 'k6', groupe: '4GI', jour: 'Jeudi', debut: '08:00', fin: '10:00', matiere: 'Réseaux (CM)', enseignant: 'M. Raoul Tchoumi', salle: 'Amphi 2' },
];
export const salles = ['Amphi 1', 'Amphi 2', 'A05', 'A12', 'B03', 'Labo 1', 'Labo 2'];

export type Utilisateur = { id: string; nom: string; email: string; role: string; self?: boolean };
export const roles = ['Étudiant', 'Enseignant', 'Administration', 'Ancien diplômé', 'Entreprise'];
export const utilisateurs: Utilisateur[] = [
  { id: 'u1', nom: 'Solange Eyenga', email: 's.eyenga@isaat.example', role: 'Administration', self: true },
  { id: 'u2', nom: 'Paul Atangana', email: 'p.atangana@isaat.example', role: 'Enseignant' },
  { id: 'u3', nom: 'Raoul Tchoumi', email: 'r.tchoumi@isaat.example', role: 'Enseignant' },
  { id: 'u4', nom: 'Aïcha Mballa', email: 'a.mballa@isaat.example', role: 'Étudiant' },
  { id: 'u5', nom: 'Brice Nkoulou', email: 'b.nkoulou@isaat.example', role: 'Étudiant' },
  { id: 'u6', nom: 'Marie-Claire Ebogo', email: 'mc.ebogo@exemple.com', role: 'Ancien diplômé' },
  { id: 'u7', nom: 'Atelier Numérique du Centre', email: 'stages@atelier-numerique.example', role: 'Entreprise' },
];
