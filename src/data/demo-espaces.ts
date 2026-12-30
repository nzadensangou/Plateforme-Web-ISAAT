/**
 * Données de démonstration des espaces privés ISSAT.
 * Personnes, cours, notes et candidatures sont fictifs.
 */

export const DEMO_STUDENT_PROFILE = {
  prenom: "Nadège",
  nom: "Mbarga",
  numero: "20261147",
  email: "nadege.mbarga@etu.issat.example",
  filiere: "Data Science",
  niveau: "Master 1",
  groupe: "Groupe B",
  annee: "2026-2027",
} as const;

export const DEMO_COURSES = [
  {
    code: "DS401",
    name: "Apprentissage automatique",
    teacher: "P. Essomba",
    credits: 6,
    hours: 45,
  },
  { code: "DS402", name: "Calcul distribué", teacher: "A. Ngono", credits: 5, hours: 36 },
  { code: "DS403", name: "Séries temporelles", teacher: "P. Essomba", credits: 5, hours: 36 },
  {
    code: "DS404",
    name: "Éthique et gouvernance des données",
    teacher: "C. Fotso",
    credits: 3,
    hours: 24,
  },
  { code: "LG401", name: "Anglais scientifique", teacher: "M. Tabi", credits: 3, hours: 24 },
] as const;

export const DEMO_TEACHER = {
  prenom: "Paul",
  nom: "Essomba",
  departement: "Data Science",
} as const;

export const TEACHER_STUDENTS: Record<string, { id: string; name: string }[]> = {
  DS401: [
    { id: "20261147", name: "Nadège Mbarga" },
    { id: "20261102", name: "Brice Tchoumi" },
    { id: "20261215", name: "Aïcha Oumarou" },
    { id: "20261088", name: "Junior Ekani" },
    { id: "20261301", name: "Grace Ndip" },
  ],
  DS403: [
    { id: "20261147", name: "Nadège Mbarga" },
    { id: "20261215", name: "Aïcha Oumarou" },
    { id: "20261176", name: "Stéphane Biya Nkolo" },
    { id: "20261301", name: "Grace Ndip" },
  ],
  DS301: [
    { id: "20270045", name: "Linda Abena" },
    { id: "20270112", name: "Rodrigue Kamga" },
    { id: "20270087", name: "Fadimatou Hamadou" },
    { id: "20270133", name: "Emmanuel Tanyi" },
    { id: "20270156", name: "Carine Manga" },
    { id: "20270021", name: "Yannick Owona" },
  ],
};

export const TEACHER_COURSES = [
  { code: "DS401", name: "Apprentissage automatique", level: "Master 1 Data Science", hours: 45 },
  { code: "DS403", name: "Séries temporelles", level: "Master 1 Data Science", hours: 36 },
  { code: "DS301", name: "Statistique inférentielle", level: "Licence 3 Data Science", hours: 40 },
] as const;

export const TEACHER_SCHEDULE = [
  {
    day: "Lundi 14 déc.",
    time: "9 h 00 – 12 h 00",
    course: "Apprentissage automatique",
    kind: "Cours",
    room: "Amphi Turing",
  },
  {
    day: "Mardi 15 déc.",
    time: "10 h 00 – 12 h 00",
    course: "Séries temporelles",
    kind: "TD",
    room: "Salle A112",
  },
  {
    day: "Mercredi 16 déc.",
    time: "14 h 00 – 17 h 00",
    course: "Statistique inférentielle",
    kind: "Cours",
    room: "Salle B101",
  },
  {
    day: "Vendredi 18 déc.",
    time: "8 h 00 – 10 h 00",
    course: "Apprentissage automatique",
    kind: "TP",
    room: "Salle B204",
  },
] as const;

export const TEACHER_RESOURCES = [
  {
    title: "Support de cours – chapitres 1 à 4",
    course: "Apprentissage automatique",
    kind: "PDF",
    date: "12 oct. 2026",
  },
  {
    title: "TP 3 – Arbres de décision",
    course: "Apprentissage automatique",
    kind: "Carnet de TP",
    date: "9 nov. 2026",
  },
  {
    title: "Fiche d'exercices – modèles ARIMA",
    course: "Séries temporelles",
    kind: "PDF",
    date: "23 nov. 2026",
  },
  {
    title: "Annales corrigées 2025",
    course: "Statistique inférentielle",
    kind: "PDF",
    date: "2 déc. 2026",
  },
] as const;

export type ApplicationStatus = "En attente" | "Acceptée" | "Refusée";

export const DEMO_APPLICATIONS: {
  id: string;
  name: string;
  programme: string;
  route: string;
  date: string;
  status: ApplicationStatus;
}[] = [
  {
    id: "C-2027-014",
    name: "Sandrine Atangana",
    programme: "Licence 1 Data Science",
    route: "Concours",
    date: "04/12/2026",
    status: "En attente",
  },
  {
    id: "C-2027-021",
    name: "Hervé Njoya",
    programme: "Licence 1 Sécurité informatique",
    route: "Concours",
    date: "06/12/2026",
    status: "En attente",
  },
  {
    id: "C-2027-009",
    name: "Blessing Achu",
    programme: "Master 1 Sécurité informatique",
    route: "Dossier et entretien",
    date: "28/11/2026",
    status: "Acceptée",
  },
  {
    id: "C-2027-017",
    name: "Ibrahim Moussa",
    programme: "Master 1 Data Science",
    route: "Dossier et entretien",
    date: "05/12/2026",
    status: "En attente",
  },
  {
    id: "C-2027-003",
    name: "Clarisse Mvondo",
    programme: "Master 2 Data Science",
    route: "Dossier et entretien",
    date: "20/11/2026",
    status: "Refusée",
  },
];
