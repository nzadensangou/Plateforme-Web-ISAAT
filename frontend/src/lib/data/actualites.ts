import type { L } from '../localized';

export type Actualite = {
  slug: string;
  date: string;
  categorie: L;
  titre: L;
  resume: L;
  corps: L[];
};

/** DONNÉES D'EXEMPLE */
export const actualites: Actualite[] = [
  {
    slug: 'calendrier-concours-2027',
    date: '2026-12-10',
    categorie: { fr: 'Concours', en: 'Entrance exam' },
    titre: { fr: 'Le calendrier du concours 2027 est publié', en: 'The 2027 entrance exam calendar is published' },
    resume: {
      fr: 'Dépôt des dossiers du 15 mars au 30 juin 2027, épreuves écrites les 20 et 21 juillet.',
      en: 'Applications from 15 March to 30 June 2027, written exams on 20 and 21 July.',
    },
    corps: [
      {
        fr: 'La scolarité a arrêté les dates du concours d’entrée 2027. Le dépôt des dossiers ouvre le 15 mars et ferme le 30 juin 2027.',
        en: 'The registrar’s office has set the dates of the 2027 entrance exam. Applications open on 15 March and close on 30 June 2027.',
      },
      {
        fr: 'Les épreuves écrites auront lieu les 20 et 21 juillet 2027, à Yaoundé, Douala, Bafoussam et Bamenda. Les résultats seront publiés le 5 août.',
        en: 'The written exams will be held on 20 and 21 July 2027 in Yaoundé, Douala, Bafoussam and Bamenda. Results will be published on 5 August.',
      },
    ],
  },
  {
    slug: 'portes-ouvertes',
    date: '2026-12-05',
    categorie: { fr: 'Vie de l’école', en: 'School life' },
    titre: { fr: 'Journée portes ouvertes le samedi 23 janvier 2027', en: 'Open day on Saturday 23 January 2027' },
    resume: {
      fr: 'Visitez les laboratoires, rencontrez des enseignants et posez vos questions.',
      en: 'Visit the labs, meet teachers and ask your questions.',
    },
    corps: [
      {
        fr: 'L’école ouvre ses portes aux futurs bacheliers et à leurs parents. Au programme : visite des laboratoires, présentation des filières et rencontre avec les enseignants.',
        en: 'The school opens its doors to prospective students and their parents. On the programme: lab tours, presentations of the programmes and meetings with teachers.',
      },
      {
        fr: 'L’entrée est libre, sans inscription préalable.',
        en: 'Entry is free, no registration needed.',
      },
    ],
  },
  {
    slug: 'examens-semestre-1',
    date: '2026-12-03',
    categorie: { fr: 'Étudiants', en: 'Students' },
    titre: { fr: 'Examens du premier semestre : le calendrier est disponible', en: 'First-semester exams: the calendar is available' },
    resume: {
      fr: 'Les étudiants le trouvent dans leur espace, rubrique Emploi du temps.',
      en: 'Students can find it in their area, under Timetable.',
    },
    corps: [
      {
        fr: 'Le calendrier des examens du premier semestre est publié dans l’espace étudiant. En cas de changement de salle, une alerte apparaît sur le tableau de bord.',
        en: 'The first-semester exam calendar is published in the student area. If a room changes, an alert appears on the dashboard.',
      },
    ],
  },
  {
    slug: 'fermeture-fin-annee',
    date: '2026-12-01',
    categorie: { fr: 'Avis', en: 'Notice' },
    titre: { fr: 'Fermeture de la scolarité en fin d’année', en: 'Registrar’s office closed over the holidays' },
    resume: {
      fr: 'La scolarité est fermée du 24 décembre 2026 au 3 janvier 2027.',
      en: 'The registrar’s office is closed from 24 December 2026 to 3 January 2027.',
    },
    corps: [
      {
        fr: 'La scolarité est fermée du 24 décembre 2026 au 3 janvier 2027. Vous pouvez continuer à nous écrire par le formulaire de contact : nous répondrons dès la réouverture.',
        en: 'The registrar’s office is closed from 24 December 2026 to 3 January 2027. You can still write to us through the contact form: we will reply when we reopen.',
      },
    ],
  },
];
