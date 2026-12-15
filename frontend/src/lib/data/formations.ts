import type { L } from '../localized';

export type Formation = {
  slug: string;
  nom: L;
  resume: L;
  objectifs: L[];
  matieres: L[];
  debouches: L[];
  fraisScolarite: number; // FCFA par an — exemple
};

/** DONNÉES D'EXEMPLE : à remplacer par le programme officiel de l'école. */
export const formations: Formation[] = [
  {
    slug: 'genie-informatique',
    nom: { fr: 'Génie informatique', en: 'Computer engineering' },
    resume: {
      fr: 'Concevoir, développer et sécuriser des systèmes logiciels et des réseaux d’information.',
      en: 'Design, build and secure software systems and information networks.',
    },
    objectifs: [
      { fr: 'Concevoir et développer des applications web et mobiles', en: 'Design and build web and mobile applications' },
      { fr: 'Modéliser et administrer des bases de données', en: 'Model and administer databases' },
      { fr: 'Mettre en place des architectures sécurisées', en: 'Set up secure architectures' },
      { fr: 'Conduire un projet en équipe', en: 'Lead a project as a team' },
    ],
    matieres: [
      { fr: 'Algorithmique et programmation', en: 'Algorithms and programming' },
      { fr: 'Bases de données', en: 'Databases' },
      { fr: 'Génie logiciel', en: 'Software engineering' },
      { fr: 'Interaction homme-machine', en: 'Human-computer interaction' },
      { fr: 'Réseaux et sécurité', en: 'Networks and security' },
      { fr: 'Systèmes d’exploitation', en: 'Operating systems' },
    ],
    debouches: [
      { fr: 'Ingénieur logiciel', en: 'Software engineer' },
      { fr: 'Administrateur de bases de données', en: 'Database administrator' },
      { fr: 'Architecte de systèmes d’information', en: 'Information systems architect' },
      { fr: 'Chef de projet numérique', en: 'Digital project manager' },
    ],
    fraisScolarite: 650000,
  },
  {
    slug: 'reseaux-telecommunications',
    nom: { fr: 'Réseaux et télécommunications', en: 'Networks and telecommunications' },
    resume: {
      fr: 'Installer, exploiter et protéger les réseaux qui relient les personnes et les entreprises.',
      en: 'Install, operate and protect the networks that connect people and companies.',
    },
    objectifs: [
      { fr: 'Dimensionner et déployer un réseau local ou étendu', en: 'Size and deploy a local or wide-area network' },
      { fr: 'Exploiter les technologies radio et fibre optique', en: 'Work with radio and fibre-optic technologies' },
      { fr: 'Superviser et sécuriser un réseau en production', en: 'Monitor and secure a live network' },
    ],
    matieres: [
      { fr: 'Transmission de l’information', en: 'Information transmission' },
      { fr: 'Réseaux IP', en: 'IP networks' },
      { fr: 'Radiocommunications', en: 'Radio communications' },
      { fr: 'Sécurité des réseaux', en: 'Network security' },
      { fr: 'Électronique', en: 'Electronics' },
      { fr: 'Systèmes embarqués', en: 'Embedded systems' },
    ],
    debouches: [
      { fr: 'Ingénieur réseaux', en: 'Network engineer' },
      { fr: 'Ingénieur télécommunications', en: 'Telecommunications engineer' },
      { fr: 'Responsable de la sécurité du réseau', en: 'Network security officer' },
      { fr: 'Ingénieur d’exploitation', en: 'Operations engineer' },
    ],
    fraisScolarite: 650000,
  },
  {
    slug: 'genie-civil',
    nom: { fr: 'Génie civil', en: 'Civil engineering' },
    resume: {
      fr: 'Concevoir et réaliser des bâtiments, des routes et des ouvrages d’eau adaptés au terrain local.',
      en: 'Design and build buildings, roads and water structures suited to local conditions.',
    },
    objectifs: [
      { fr: 'Dimensionner une structure en béton armé', en: 'Size a reinforced-concrete structure' },
      { fr: 'Étudier un terrain et choisir des fondations', en: 'Survey a site and choose foundations' },
      { fr: 'Organiser et suivre un chantier', en: 'Plan and supervise a building site' },
    ],
    matieres: [
      { fr: 'Résistance des matériaux', en: 'Strength of materials' },
      { fr: 'Béton armé', en: 'Reinforced concrete' },
      { fr: 'Topographie', en: 'Surveying' },
      { fr: 'Mécanique des sols', en: 'Soil mechanics' },
      { fr: 'Hydraulique', en: 'Hydraulics' },
      { fr: 'Gestion de chantier', en: 'Site management' },
    ],
    debouches: [
      { fr: 'Ingénieur travaux', en: 'Site engineer' },
      { fr: 'Ingénieur en bureau d’études', en: 'Design office engineer' },
      { fr: 'Conducteur de travaux', en: 'Works supervisor' },
      { fr: 'Ingénieur voirie et réseaux divers', en: 'Roads and utilities engineer' },
    ],
    fraisScolarite: 700000,
  },
  {
    slug: 'genie-electrique',
    nom: { fr: 'Génie électrique', en: 'Electrical engineering' },
    resume: {
      fr: 'Produire, distribuer et maîtriser l’énergie électrique, y compris à partir du solaire.',
      en: 'Produce, distribute and control electrical energy, including from solar power.',
    },
    objectifs: [
      { fr: 'Dimensionner une installation électrique', en: 'Size an electrical installation' },
      { fr: 'Concevoir un système photovoltaïque', en: 'Design a photovoltaic system' },
      { fr: 'Automatiser et maintenir un procédé industriel', en: 'Automate and maintain an industrial process' },
    ],
    matieres: [
      { fr: 'Électrotechnique', en: 'Electrical engineering fundamentals' },
      { fr: 'Électronique de puissance', en: 'Power electronics' },
      { fr: 'Automatique', en: 'Control systems' },
      { fr: 'Énergies renouvelables', en: 'Renewable energy' },
      { fr: 'Machines électriques', en: 'Electrical machines' },
      { fr: 'Réseaux électriques', en: 'Power grids' },
    ],
    debouches: [
      { fr: 'Ingénieur énergie', en: 'Energy engineer' },
      { fr: 'Ingénieur de maintenance', en: 'Maintenance engineer' },
      { fr: 'Responsable d’exploitation', en: 'Operations manager' },
      { fr: 'Chargé d’études en énergie solaire', en: 'Solar energy design officer' },
    ],
    fraisScolarite: 650000,
  },
];

export const fraisInscription = 50000; // FCFA — exemple
