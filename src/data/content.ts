/**
 * Contenu éditorial du site de l'ISSAT.
 * Contenu provisoire : formations, chiffres, laboratoires, témoignages et actualités
 * sont des contenus de démonstration à confirmer par l'administration de l'ISSAT.
 */
import campusImg from "@/assets/campus.jpg";
import cyberImg from "@/assets/cybersecurite.jpg";
import dataImg from "@/assets/data-science.jpg";
import hackathonImg from "@/assets/hackathon.jpg";
import pedagogieImg from "@/assets/pedagogie.jpg";
import openDayImg from "@/assets/portes-ouvertes.jpg";
import rechercheImg from "@/assets/recherche.jpg";

export const SCHOOL = {
  name: "ISSAT",
  baseline: "Institut Supérieur des Sciences Appliquées et de Technologie",
  baselineEn: "Higher Institute of Applied Sciences and Technology",
  location: "Cameroun",
  locationEn: "Cameroon",
  slogan: "Comprendre le monde. Sécuriser demain.",
  sloganEn: "Understand the world. Secure tomorrow.",
  // Adresse et horaires non confirmés : à renseigner par l'administration de l'ISSAT.
  addressLine: "Adresse à renseigner",
  addressLineEn: "Address to be provided",
  city: "Cameroun",
  cityEn: "Cameroon",
  hours: "Horaires d'accueil à renseigner",
  hoursEn: "Opening hours to be provided",
} as const;

/**
 * Coordonnées et réseaux sociaux officiels de l'ISSAT.
 * Laisser vide tant que la valeur n'est pas confirmée : le site affiche alors « à renseigner »
 * et n'active aucun lien. Ne jamais saisir une valeur supposée.
 */
export const CONTACT: Record<
  "phone" | "email" | "admissionsEmail" | "facebook" | "whatsapp" | "instagram",
  string
> = {
  phone: "",
  email: "",
  admissionsEmail: "",
  facebook: "", // URL de la page Facebook officielle
  whatsapp: "", // URL de la chaîne WhatsApp officielle
  instagram: "", // URL du compte Instagram officiel
};

export const NAV_ITEMS = [
  { to: "/ecole", label: "L'Institut", labelEn: "The Institute" },
  { to: "/formations", label: "Formations", labelEn: "Programs" },
  { to: "/admissions", label: "Admissions", labelEn: "Admissions" },
  { to: "/recherche", label: "Recherche et innovation", labelEn: "Research & innovation" },
  { to: "/vie-etudiante", label: "Vie étudiante", labelEn: "Student life" },
  { to: "/actualites", label: "Actualités", labelEn: "News" },
  { to: "/contact", label: "Contact", labelEn: "Contact" },
] as const;

/* ------------------------------------------------------------------ Formations */

export type Level = {
  id: "licence" | "master-1" | "master-2";
  label: string;
  labelEn: string;
  duration: string;
  durationEn: string;
  access: string;
  accessEn: string;
  summary: string;
  summaryEn: string;
  courses: string[];
  coursesEn: string[];
  highlight: string;
  highlightEn: string;
};

export type Programme = {
  slug: "data-science" | "securite-informatique";
  name: string;
  nameEn: string;
  tagline: string;
  taglineEn: string;
  intro: string;
  introEn: string;
  image: string;
  imageAlt: string;
  imageAltEn: string;
  objectives: string[];
  objectivesEn: string[];
  levels: Level[];
  careers: string[];
  careersEn: string[];
};

export const PROGRAMMES: Programme[] = [
  {
    slug: "data-science",
    name: "Data Science",
    nameEn: "Data Science",
    tagline: "Donner du sens aux données pour éclairer les décisions.",
    taglineEn: "Making sense of data to inform decisions.",
    intro:
      "De la statistique à l'apprentissage automatique, la filière forme des scientifiques des données capables de poser un problème, de le modéliser et d'en défendre les résultats.",
    introEn:
      "From statistics to machine learning, this program trains data scientists to frame a problem, model it and communicate their findings.",
    image: dataImg,
    imageAlt:
      "Trois étudiants analysent des graphiques projetés sur un grand écran, dans une salle de cours lumineuse.",
    imageAltEn: "Three students analyse charts projected on a large screen in a bright classroom.",
    objectives: [
      "Maîtriser les fondements mathématiques et statistiques de l'analyse de données.",
      "Concevoir, entraîner et évaluer des modèles d'apprentissage automatique.",
      "Construire des chaînes de traitement fiables, de la collecte à la mise en production.",
      "Communiquer des résultats de façon claire, honnête et utile à la décision.",
    ],
    objectivesEn: [
      "Master the mathematical and statistical foundations of data analysis.",
      "Design, train and evaluate machine-learning models.",
      "Build reliable data pipelines, from collection to deployment.",
      "Communicate findings clearly, honestly and in a way that supports decision-making.",
    ],
    levels: [
      {
        id: "licence",
        label: "Licence",
        labelEn: "Bachelor's",
        duration: "3 ans · 6 semestres",
        durationEn: "3 years · 6 semesters",
        access: "Après le Baccalauréat, le GCE Advanced Level ou un diplôme équivalent",
        accessEn: "After the Baccalauréat, GCE Advanced Level or an equivalent qualification",
        summary:
          "Un socle solide en mathématiques, programmation et statistique, avec des projets appliqués dès la première année.",
        summaryEn:
          "A strong foundation in mathematics, programming and statistics, with applied projects from the first year.",
        courses: [
          "Algèbre, analyse et probabilités",
          "Programmation Python et bases de données",
          "Statistique descriptive et inférentielle",
          "Visualisation et communication des données",
        ],
        coursesEn: [
          "Algebra, calculus and probability",
          "Python programming and databases",
          "Descriptive and inferential statistics",
          "Data visualisation and communication",
        ],
        highlight: "Stage de 10 semaines en fin de troisième année",
        highlightEn: "A 10-week internship at the end of the third year",
      },
      {
        id: "master-1",
        label: "Master 1",
        labelEn: "Master's 1",
        duration: "1 an · 2 semestres",
        durationEn: "1 year · 2 semesters",
        access: "Après une licence scientifique ou un diplôme équivalent",
        accessEn: "After a science bachelor's degree or an equivalent qualification",
        summary:
          "L'année de l'approfondissement : apprentissage automatique, ingénierie des données et premier projet de recherche encadré.",
        summaryEn:
          "A year of advanced study in machine learning and data engineering, with a first supervised research project.",
        courses: [
          "Apprentissage automatique et optimisation",
          "Ingénierie des données et calcul distribué",
          "Séries temporelles et modèles bayésiens",
          "Éthique, droit et gouvernance des données",
        ],
        coursesEn: [
          "Machine learning and optimisation",
          "Data engineering and distributed computing",
          "Time series and Bayesian models",
          "Data ethics, law and governance",
        ],
        highlight: "Projet de recherche encadré par un laboratoire de l'école",
        highlightEn: "A research project supervised by one of the school's laboratories",
      },
      {
        id: "master-2",
        label: "Master 2",
        labelEn: "Master's 2",
        duration: "1 an · 2 semestres",
        durationEn: "1 year · 2 semesters",
        access: "Après un Master 1 ou un diplôme équivalent",
        accessEn: "After a Master's 1 degree or an equivalent qualification",
        summary:
          "Une année de spécialisation tournée vers l'expertise : apprentissage profond, mise en production et mémoire de fin d'études.",
        summaryEn:
          "A specialist year focused on deep learning, deployment and a final dissertation.",
        courses: [
          "Apprentissage profond et traitement du langage",
          "Modèles explicables et évaluation des biais",
          "Mise en production et suivi des modèles",
          "Séminaire de recherche et mémoire",
        ],
        coursesEn: [
          "Deep learning and natural language processing",
          "Explainable models and bias evaluation",
          "Model deployment and monitoring",
          "Research seminar and dissertation",
        ],
        highlight: "Stage de fin d'études de 4 à 6 mois, en entreprise ou en laboratoire",
        highlightEn: "A 4–6 month final internship in a company or laboratory",
      },
    ],
    careers: [
      "Data scientist",
      "Ingénieur ou ingénieure en apprentissage automatique",
      "Analyste de données",
      "Ingénieur ou ingénieure données",
      "Poursuite en doctorat",
    ],
    careersEn: [
      "Data scientist",
      "Machine-learning engineer",
      "Data analyst",
      "Data engineer",
      "PhD studies",
    ],
  },
  {
    slug: "securite-informatique",
    name: "Sécurité informatique",
    nameEn: "IT Security",
    tagline: "Protéger les systèmes dont la société dépend.",
    taglineEn: "Protecting the systems society depends on.",
    intro:
      "Réseaux, systèmes, cryptographie et gestion des risques : la filière forme des spécialistes qui savent concevoir des défenses, détecter les attaques et y répondre avec méthode.",
    introEn:
      "Networks, systems, cryptography and risk management: this program trains specialists to build defences, detect attacks and respond methodically.",
    image: cyberImg,
    imageAlt:
      "Un étudiant concentré travaille sur deux écrans affichant des schémas de réseau, dans un laboratoire de sécurité informatique.",
    imageAltEn:
      "A focused student works at two screens showing network diagrams in a cybersecurity lab.",
    objectives: [
      "Comprendre en profondeur le fonctionnement des systèmes, des réseaux et des applications.",
      "Identifier les vulnérabilités et concevoir des architectures résistantes.",
      "Détecter, analyser et traiter un incident de sécurité.",
      "Piloter la sécurité dans un cadre juridique, éthique et organisationnel.",
    ],
    objectivesEn: [
      "Understand how systems, networks and applications work in depth.",
      "Identify vulnerabilities and design resilient architectures.",
      "Detect, analyse and handle security incidents.",
      "Manage security within legal, ethical and organisational frameworks.",
    ],
    levels: [
      {
        id: "licence",
        label: "Licence",
        labelEn: "Bachelor's",
        duration: "3 ans · 6 semestres",
        durationEn: "3 years · 6 semesters",
        access: "Après le Baccalauréat, le GCE Advanced Level ou un diplôme équivalent",
        accessEn: "After the Baccalauréat, GCE Advanced Level or an equivalent qualification",
        summary:
          "Les fondamentaux de l'informatique et des réseaux, complétés par une initiation progressive aux enjeux de la sécurité.",
        summaryEn:
          "Foundations in computing and networking, complemented by a gradual introduction to security.",
        courses: [
          "Algorithmique et programmation système",
          "Architecture des ordinateurs et réseaux",
          "Systèmes d'exploitation et administration",
          "Introduction à la cryptographie",
        ],
        coursesEn: [
          "Algorithms and systems programming",
          "Computer architecture and networks",
          "Operating systems and administration",
          "Introduction to cryptography",
        ],
        highlight: "Stage de 10 semaines en fin de troisième année",
        highlightEn: "A 10-week internship at the end of the third year",
      },
      {
        id: "master-1",
        label: "Master 1",
        labelEn: "Master's 1",
        duration: "1 an · 2 semestres",
        durationEn: "1 year · 2 semesters",
        access: "Après une licence en informatique ou un diplôme équivalent",
        accessEn: "After a bachelor's degree in computing or an equivalent qualification",
        summary:
          "L'année de la pratique : sécurité offensive et défensive, travaux en laboratoire isolé et exercices de gestion de crise.",
        summaryEn:
          "A practical year covering offensive and defensive security, isolated lab work and crisis-management exercises.",
        courses: [
          "Sécurité des réseaux et des systèmes",
          "Tests d'intrusion et sécurité applicative",
          "Cryptographie appliquée",
          "Analyse de risques et conformité",
        ],
        coursesEn: [
          "Network and systems security",
          "Penetration testing and application security",
          "Applied cryptography",
          "Risk analysis and compliance",
        ],
        highlight: "Exercices pratiques dans un laboratoire réseau isolé",
        highlightEn: "Hands-on exercises in an isolated network lab",
      },
      {
        id: "master-2",
        label: "Master 2",
        labelEn: "Master's 2",
        duration: "1 an · 2 semestres",
        durationEn: "1 year · 2 semesters",
        access: "Après un Master 1 ou un diplôme équivalent",
        accessEn: "After a Master's 1 degree or an equivalent qualification",
        summary:
          "Une année d'expertise : détection avancée, réponse à incident, sécurité des environnements industriels et mémoire de fin d'études.",
        summaryEn:
          "An advanced year covering threat detection, incident response, industrial security and a final dissertation.",
        courses: [
          "Détection d'intrusion et supervision",
          "Investigation numérique et réponse à incident",
          "Sécurité du cloud et des systèmes industriels",
          "Gouvernance, droit et gestion de crise",
        ],
        coursesEn: [
          "Intrusion detection and monitoring",
          "Digital forensics and incident response",
          "Cloud and industrial systems security",
          "Governance, law and crisis management",
        ],
        highlight: "Stage de fin d'études de 4 à 6 mois, en entreprise ou en laboratoire",
        highlightEn: "A 4–6 month final internship in a company or laboratory",
      },
    ],
    careers: [
      "Analyste en centre de supervision de la sécurité",
      "Auditeur ou auditrice en sécurité",
      "Ingénieur ou ingénieure sécurité des systèmes",
      "Consultant ou consultante en gestion des risques",
      "Poursuite en doctorat",
    ],
    careersEn: [
      "Security operations centre analyst",
      "Security auditor",
      "Systems security engineer",
      "Risk management consultant",
      "PhD studies",
    ],
  },
];

export const getProgramme = (slug: string) => PROGRAMMES.find((p) => p.slug === slug);

/* ------------------------------------------------------------------ L'école */

export const KEY_FIGURES = [
  { value: "2", label: "filières scientifiques", labelEn: "science programs" },
  {
    value: "3",
    label: "niveaux, de la licence au master 2",
    labelEn: "levels, from Licence to Master 2",
  },
  { value: "4", label: "laboratoires et ateliers", labelEn: "labs and workshops" },
  { value: "12", label: "associations étudiantes", labelEn: "student societies" },
] as const;

export const VALUES = [
  {
    title: "Exigence",
    titleEn: "Rigour",
    text: "Un enseignement scientifique rigoureux, où l'on apprend à démontrer avant d'affirmer.",
    textEn: "Rigorous scientific teaching that puts evidence before assertion.",
  },
  {
    title: "Intégrité",
    titleEn: "Integrity",
    text: "Des données traitées avec honnêteté, des systèmes protégés avec responsabilité.",
    textEn: "Data handled honestly and systems protected responsibly.",
  },
  {
    title: "Ouverture",
    titleEn: "Openness",
    text: "Des promotions diverses et un dialogue constant entre disciplines, cultures et métiers.",
    textEn: "Diverse cohorts and ongoing dialogue across disciplines, cultures and professions.",
  },
  {
    title: "Engagement",
    titleEn: "Commitment",
    text: "Des projets au service de besoins concrets, au Cameroun et sur le continent.",
    textEn: "Projects that address real needs in Cameroon and across the continent.",
  },
] as const;

export const PEDAGOGY = [
  {
    title: "Apprendre par le projet",
    titleEn: "Learning through projects",
    text: "Chaque semestre s'articule autour d'un projet en équipe, évalué sur sa méthode autant que sur son résultat.",
    textEn: "Each semester includes a team project assessed on both its methods and its outcomes.",
  },
  {
    title: "Des promotions à taille humaine",
    titleEn: "Small, supportive cohorts",
    text: "Des groupes restreints en travaux dirigés et un enseignant référent pour chaque étudiant.",
    textEn: "Small tutorial groups and a faculty adviser for every student.",
  },
  {
    title: "La recherche dès le master",
    titleEn: "Research from the Master's",
    text: "Les étudiants de master rejoignent un laboratoire de l'école pour un projet encadré.",
    textEn: "Master's students join a school laboratory for a supervised project.",
  },
  {
    title: "L'expérience professionnelle",
    titleEn: "Professional experience",
    text: "Un stage à chaque cycle, en entreprise, en administration ou en laboratoire.",
    textEn: "An internship at every study cycle, in a company, public service or laboratory.",
  },
] as const;

/* ------------------------------------------------------------------ Admissions */

// Admissions : contenu d'exemple. Dates, conditions et modalités sont illustratives, pas officielles.
export const ADMISSION_STEPS = [
  {
    title: "Choisir sa formation",
    titleEn: "Choose a program",
    text: "Identifiez la filière et le niveau qui correspondent à votre parcours.",
    textEn: "Choose the subject and level that match your background.",
  },
  {
    title: "Déposer son dossier",
    titleEn: "Submit your application",
    text: "En ligne ou au service de la scolarité : relevés de notes, diplôme ou attestation de réussite, acte de naissance.",
    textEn:
      "Submit online or through student services with transcripts, a diploma or proof of completion, and a birth certificate.",
  },
  {
    title: "Passer le concours ou l'entretien",
    titleEn: "Take the entrance exam or interview",
    text: "Concours d'entrée en licence ; étude de dossier puis entretien en master.",
    textEn:
      "An entrance exam for the Bachelor's; application review followed by an interview for the Master's.",
  },
  {
    title: "Confirmer son inscription",
    titleEn: "Confirm your enrolment",
    text: "Vous recevez une réponse écrite et disposez de trois semaines pour confirmer.",
    textEn: "You will receive a written decision and have three weeks to confirm.",
  },
] as const;

export const ADMISSION_REQUIREMENTS = [
  {
    level: "Licence",
    levelEn: "Bachelor's",
    diploma:
      "Baccalauréat scientifique ou technique, GCE Advanced Level avec au moins deux matières scientifiques, ou diplôme équivalent.",
    diplomaEn:
      "A scientific or technical Baccalauréat, GCE Advanced Level with at least two science subjects, or an equivalent qualification.",
    route:
      "Concours d'entrée : épreuves écrites, puis entretien. Data Science : mathématiques et logique. Sécurité informatique : mathématiques et bases de l'informatique. Sujets proposés en français et en anglais.",
    routeEn:
      "Entrance exam with written tests followed by an interview. Data Science: mathematics and logic. IT Security: mathematics and computing basics. Tests are available in French and English.",
    profile: "Goût marqué pour les mathématiques et l'informatique.",
    profileEn: "A strong interest in mathematics and computing.",
    documents:
      "Relevés de notes, diplôme ou attestation de réussite, acte de naissance, lettre de motivation.",
    documentsEn: "Transcripts, diploma or proof of completion, birth certificate and cover letter.",
  },
  {
    level: "Master 1",
    levelEn: "Master's 1",
    diploma: "Licence ou Bachelor's degree (180 crédits) en sciences ou en informatique.",
    diplomaEn: "A bachelor's degree (180 credits) in science or computing.",
    route: "Étude de dossier, puis entretien avec deux enseignants. Pas d'épreuve écrite.",
    routeEn: "Application review followed by an interview with two lecturers. No written test.",
    profile: "Bases solides en programmation et en mathématiques appliquées.",
    profileEn: "A solid foundation in programming and applied mathematics.",
    documents: "Relevés de notes de licence, CV, lettre de motivation.",
    documentsEn: "Bachelor's transcripts, CV and cover letter.",
  },
  {
    level: "Master 2",
    levelEn: "Master's 2",
    diploma: "Master 1 (240 crédits) dans un domaine proche.",
    diplomaEn: "A Master's 1 degree (240 credits) in a related field.",
    route:
      "Étude de dossier et entretien sur le projet. En Sécurité informatique, un test technique peut compléter l'entretien.",
    routeEn:
      "Application review and interview about your project. IT Security applicants may also take a technical test.",
    profile: "Projet professionnel ou de recherche clairement formulé.",
    profileEn: "A clearly defined professional or research project.",
    documents: "Relevés de notes de master 1, CV, projet de spécialisation.",
    documentsEn: "Master's 1 transcripts, CV and specialisation project.",
  },
] as const;

export const ADMISSION_CALENDAR = [
  {
    date: "11 janvier 2027",
    dateEn: "January 11, 2027",
    title: "Ouverture des candidatures",
    titleEn: "Applications open",
    text: "Pour la rentrée d'octobre 2027, tous niveaux.",
    textEn: "For the October 2027 intake, at all levels.",
  },
  {
    date: "6 février 2027",
    dateEn: "February 6, 2027",
    title: "Journée portes ouvertes",
    titleEn: "Open day",
    text: "Rencontres avec les enseignants et les étudiants.",
    textEn: "Meet lecturers and students.",
  },
  {
    date: "28 mai 2027",
    dateEn: "May 28, 2027",
    title: "Clôture des dossiers de master",
    titleEn: "Master's application deadline",
    text: "Date limite de dépôt pour le master 1 et le master 2.",
    textEn: "Deadline for Master's 1 and Master's 2 applications.",
  },
  {
    date: "Du 7 au 18 juin 2027",
    dateEn: "June 7–18, 2027",
    title: "Entretiens de master",
    titleEn: "Master's interviews",
    text: "Sur le campus ou à distance.",
    textEn: "On campus or remotely.",
  },
  {
    date: "16 juillet 2027",
    dateEn: "July 16, 2027",
    title: "Clôture des inscriptions au concours de licence",
    titleEn: "Bachelor's entrance exam registration closes",
    text: "Inscription possible sous réserve, dans l'attente des résultats du Baccalauréat ou du GCE.",
    textEn: "You may register while awaiting your Baccalauréat or GCE results.",
  },
  {
    date: "7 août 2027",
    dateEn: "August 7, 2027",
    title: "Concours d'entrée en licence",
    titleEn: "Bachelor's entrance exam",
    text: "Épreuves écrites, suivies des entretiens.",
    textEn: "Written tests followed by interviews.",
  },
  {
    date: "27 août 2027",
    dateEn: "August 27, 2027",
    title: "Résultats du concours",
    titleEn: "Entrance exam results",
    text: "Réponse écrite envoyée à chaque candidat.",
    textEn: "Each applicant will receive a written decision.",
  },
  {
    date: "4 octobre 2027",
    dateEn: "October 4, 2027",
    title: "Rentrée",
    titleEn: "Start of term",
    text: "Semaine d'accueil et d'intégration.",
    textEn: "Welcome and induction week.",
  },
] as const;

export const ADMISSION_FAQ = [
  {
    q: "Je suis titulaire du GCE Advanced Level : puis-je candidater ?",
    qEn: "I have a GCE Advanced Level: can I apply?",
    a: "Oui. Le Baccalauréat et le GCE Advanced Level donnent tous deux accès au concours d'entrée en licence. Les sujets sont proposés en français et en anglais, et l'entretien se déroule dans la langue de votre choix.",
    aEn: "Yes. Both the Baccalauréat and GCE Advanced Level qualify you to take the Bachelor's entrance exam. Tests are available in French and English, and you may choose the interview language.",
  },
  {
    q: "Je n'ai pas encore mes résultats d'examen : puis-je m'inscrire au concours ?",
    qEn: "I do not have my exam results yet: can I register for the entrance exam?",
    a: "Oui. Vous pouvez vous inscrire sous réserve ; l'admission devient définitive sur présentation du diplôme ou de l'attestation de réussite.",
    aEn: "Yes. You may register provisionally; admission is confirmed once you provide your diploma or proof of completion.",
  },
  {
    q: "Faut-il passer un concours pour entrer en master ?",
    qEn: "Do I need to take an entrance exam for the Master's?",
    a: "Non. L'admission en master repose sur l'étude du dossier et un entretien. Seule l'entrée en licence passe par un concours.",
    aEn: "No. Master's admission is based on an application review and interview. Only Bachelor's admission requires an entrance exam.",
  },
  {
    q: "Puis-je candidater aux deux filières ?",
    qEn: "Can I apply to both programs?",
    a: "Oui. Vous pouvez déposer un dossier pour chacune des deux filières ; les épreuves communes ne sont passées qu'une fois.",
    aEn: "Yes. You may apply to both programs; shared exams only need to be taken once.",
  },
  {
    q: "Quels sont les frais de scolarité ?",
    qEn: "What are the tuition fees?",
    a: "Ce prototype n'affiche aucun montant. Dans une version réelle, les frais seraient indiqués ici en francs CFA (FCFA).",
    aEn: "This prototype does not display any amounts. A live version would list fees here in CFA francs (XAF).",
  },
  {
    q: "Comment obtenir un dossier de candidature ?",
    qEn: "How can I get an application package?",
    a: "Envoyez-nous une demande depuis la page Contact en choisissant l'objet « Candidature et admissions ». Dans ce prototype, aucune plateforme de dépôt réelle n'est disponible.",
    aEn: "Send a request from the Contact page and select “Applications and admissions”. This prototype does not have a live application portal.",
  },
] as const;

/* ------------------------------------------------------------------ Recherche */

export const RESEARCH_AREAS = [
  {
    title: "Apprentissage automatique de confiance",
    titleEn: "Trustworthy machine learning",
    text: "Modèles explicables, mesure des biais et robustesse quand les données sont rares ou imparfaites.",
    textEn: "Explainable models, bias measurement and robustness when data is scarce or imperfect.",
  },
  {
    title: "Données de santé et confidentialité",
    titleEn: "Health data and privacy",
    text: "Apprentissage sans partage des données brutes et techniques d'anonymisation.",
    textEn: "Learning without sharing raw data, and anonymisation techniques.",
  },
  {
    title: "Détection et réponse aux attaques",
    titleEn: "Attack detection and response",
    text: "Supervision des réseaux, détection d'anomalies et aide à la décision en situation de crise.",
    textEn: "Network monitoring, anomaly detection and decision support in a crisis.",
  },
  {
    title: "Sécurité des services numériques mobiles",
    titleEn: "Security of mobile digital services",
    text: "Protection des paiements mobiles et des services accessibles sur des téléphones et des réseaux modestes.",
    textEn: "Protecting mobile payments and services that run on modest phones and networks.",
  },
] as const;

export const LABS = [
  {
    code: "L2D",
    name: "Laboratoire Données & Décision",
    nameEn: "Data & Decision Laboratory",
    text: "Statistique, apprentissage automatique et aide à la décision.",
    textEn: "Statistics, machine learning and decision support.",
    team: "14 chercheurs et doctorants",
    teamEn: "14 researchers and PhD students",
  },
  {
    code: "L3S",
    name: "Laboratoire Sécurité des Systèmes",
    nameEn: "Systems Security Laboratory",
    text: "Sécurité des réseaux, des logiciels et des environnements industriels.",
    textEn: "Security for networks, software and industrial environments.",
    team: "11 chercheurs et doctorants",
    teamEn: "11 researchers and PhD students",
  },
  {
    code: "ACI",
    name: "Atelier Calcul & Infrastructures",
    nameEn: "Computing & Infrastructure Workshop",
    text: "Plateforme de calcul partagée et réseau d'expérimentation isolé.",
    textEn: "A shared computing platform and isolated experimental network.",
    team: "5 ingénieurs",
    teamEn: "5 engineers",
  },
] as const;

export const RESEARCH_PROJECTS = [
  {
    name: "ATLAS",
    nameEn: "ATLAS",
    lab: "L2D",
    labEn: "L2D",
    period: "2025 – 2028",
    status: "En cours",
    text: "Entraîner des modèles sur des données de santé synthétiques réparties entre plusieurs sites, sans les centraliser.",
    textEn:
      "Training models on synthetic health data distributed across several sites without centralising the data.",
  },
  {
    name: "SENTINELLE",
    nameEn: "SENTINELLE",
    lab: "L3S",
    labEn: "L3S",
    period: "2026 – 2029",
    status: "En cours",
    text: "Détecter en temps réel les comportements anormaux sur des réseaux industriels simulés.",
    textEn: "Detecting abnormal behaviour in simulated industrial networks in real time.",
  },
  {
    name: "VERITAS",
    nameEn: "VERITAS",
    lab: "L2D",
    labEn: "L2D",
    period: "2024 – 2026",
    status: "Terminé",
    text: "Évaluer la fidélité des explications fournies par les modèles de classification.",
    textEn: "Evaluating how faithfully classification models explain their predictions.",
  },
  {
    name: "CRYPTA",
    nameEn: "CRYPTA",
    lab: "L3S",
    labEn: "L3S",
    period: "2026 – 2028",
    status: "En cours",
    text: "Renforcer la sécurité d'un service de paiement mobile de démonstration, de l'application au serveur.",
    textEn:
      "Strengthening the security of a demo mobile payment service, from the app to the server.",
  },
] as const;

/* ------------------------------------------------------------------ Vie étudiante */

export const CAMPUS_FACILITIES = [
  {
    title: "Bibliothèque et espaces de travail",
    titleEn: "Library and study spaces",
    text: "Ouverts de 8 h à 22 h en semaine, avec salles de groupe réservables.",
    textEn: "Open from 8 am to 10 pm on weekdays, with bookable group rooms.",
  },
  {
    title: "Laboratoires en accès libre",
    titleEn: "Open-access laboratories",
    text: "Salles machines, Wi-Fi sur le campus et alimentation électrique secourue, accessibles hors des cours.",
    textEn: "Computer labs, campus Wi-Fi and backup power are available outside class hours.",
  },
  {
    title: "Restauration et cafétéria",
    titleEn: "Dining and cafeteria",
    text: "Une offre variée sur place, à tarif étudiant.",
    textEn: "A varied on-campus menu at student prices.",
  },
  {
    title: "Accompagnement",
    titleEn: "Student support",
    text: "Référent handicap, cellule d'écoute et aide à la recherche de logement.",
    textEn: "Accessibility support, a listening service and help finding accommodation.",
  },
] as const;

export const ASSOCIATIONS = [
  {
    name: "Bureau des étudiants",
    nameEn: "Student Union",
    category: "Vie de campus",
    categoryEn: "Campus life",
    text: "Accueil des nouveaux, événements et représentation étudiante.",
    textEn: "Welcoming new students, organising events and representing the student body.",
  },
  {
    name: "M-Sec",
    nameEn: "M-Sec",
    category: "Technique",
    categoryEn: "Technical",
    text: "Entraînement aux compétitions de sécurité informatique.",
    textEn: "Training for cybersecurity competitions.",
  },
  {
    name: "DataLab étudiant",
    nameEn: "Student DataLab",
    category: "Technique",
    categoryEn: "Technical",
    text: "Défis d'analyse de données et projets associatifs.",
    textEn: "Data-analysis challenges and community projects.",
  },
  {
    name: "Robotique & Makers",
    nameEn: "Robotics & Makers",
    category: "Technique",
    categoryEn: "Technical",
    text: "Atelier de fabrication, électronique et impression 3D.",
    textEn: "Making, electronics and 3D-printing workshops.",
  },
  {
    name: "Elles codent",
    nameEn: "Women Who Code",
    category: "Engagement",
    categoryEn: "Outreach",
    text: "Mentorat et interventions dans les lycées et collèges.",
    textEn: "Mentoring and outreach visits to secondary schools.",
  },
  {
    name: "Association sportive",
    nameEn: "Sports Association",
    category: "Sport",
    categoryEn: "Sports",
    text: "Football, basket-ball, handball et course à pied.",
    textEn: "Football, basketball, handball and running.",
  },
] as const;

export const YEAR_HIGHLIGHTS = [
  {
    when: "Octobre",
    whenEn: "October",
    title: "Semaine d'intégration",
    titleEn: "Orientation week",
    text: "Découverte du campus, des associations et de la promotion.",
    textEn: "Discover the campus, student societies and your cohort.",
  },
  {
    when: "Novembre",
    whenEn: "November",
    title: "Nuit du Code",
    titleEn: "Nuit du Code",
    text: "48 heures de projets en équipe, toutes filières confondues.",
    textEn: "48 hours of team projects across both programs.",
  },
  {
    when: "Février",
    whenEn: "February",
    title: "Semaine de la jeunesse",
    titleEn: "Youth Week",
    text: "Tournois sportifs et projets étudiants ouverts au public, autour du 11 février.",
    textEn: "Sports tournaments and student projects open to the public around February 11.",
  },
  {
    when: "Mars",
    whenEn: "March",
    title: "Forum des entreprises",
    titleEn: "Company Forum",
    text: "Rencontres pour les stages et le premier emploi.",
    textEn: "Meet employers to explore internships and first jobs.",
  },
  {
    when: "Juillet",
    whenEn: "July",
    title: "Soutenances et remise des diplômes",
    titleEn: "Dissertations and graduation",
    text: "Présentation publique des projets de fin d'études.",
    textEn: "Public presentations of final-year projects.",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Ce que j'ai trouvé ici, c'est une exigence qui ne laisse personne de côté. On avance vite, mais jamais seul.",
    quoteEn:
      "What I found here is a high standard that leaves no one behind. We move fast, but never alone.",
    name: "Aïcha N.",
    role: "Étudiante en master 1 Data Science",
    roleEn: "Master 1 Data Science student",
  },
  {
    quote:
      "Les exercices en laboratoire isolé m'ont appris à garder mon calme et à suivre une méthode face à un incident.",
    quoteEn:
      "The exercises in the isolated lab taught me to stay calm and follow a method when an incident occurs.",
    name: "Brice T.",
    role: "Étudiant en master 2 Sécurité informatique",
    roleEn: "Master 2 IT Security student",
  },
] as const;

/* ------------------------------------------------------------------ Actualités */

export type NewsItem = {
  slug: string;
  type: "actualite" | "evenement";
  title: string;
  titleEn: string;
  excerpt: string;
  excerptEn: string;
  date: string; // ISO
  dateLabel: string;
  image: string;
  imageAlt: string;
  imageAltEn: string;
  place?: string;
  placeEn?: string;
  time?: string;
  timeEn?: string;
  body: string[];
  bodyEn: string[];
};

export const NEWS: NewsItem[] = [
  {
    slug: "ouverture-candidatures-2027",
    titleEn: "Applications for the 2027 intake open on 11 January",
    excerptEn:
      "Licence, Master 1 and Master 2: the sample admissions calendar is published for both programs.",
    type: "actualite",
    title: "Les candidatures pour la rentrée 2027 ouvrent le 11 janvier",
    date: "2026-12-08",
    dateLabel: "8 décembre 2026",
    excerpt:
      "Licence, master 1 et master 2 : le calendrier d'admission est publié pour les deux filières de l'école.",
    image: openDayImg,
    imageAlt: "Un étudiant accueille une lycéenne et son père dans le hall vitré de l'école.",
    imageAltEn:
      "A student welcomes a high-school student and her father in the school's glass lobby.",
    body: [
      "Les candidatures pour la rentrée d'octobre 2027 ouvrent le 11 janvier. Les dossiers de master sont attendus jusqu'au 28 mai ; les inscriptions au concours d'entrée en licence restent ouvertes jusqu'au 16 juillet.",
      "Les deux filières, Data Science et Sécurité informatique, sont accessibles en licence, en master 1 et en master 2. L'entrée en licence se fait sur concours, ouvert aux titulaires du Baccalauréat ou du GCE Advanced Level ; l'entrée en master se fait sur dossier et entretien.",
      "Le détail des étapes, des conditions et du calendrier est présenté sur la page Admissions. Ces informations sont des exemples de démonstration.",
    ],
    bodyEn: [
      "Applications for the October 2027 intake open on January 11. Master's applications are due by May 28; registration for the Bachelor's entrance exam remains open until July 16.",
      "Both programs, Data Science and IT Security, are available at Bachelor's, Master's 1 and Master's 2 level. Bachelor's admission is by entrance exam, open to holders of the Baccalauréat or GCE Advanced Level; Master's admission is based on an application review and interview.",
      "The Admissions page outlines the steps, requirements and calendar. This information is provided as a demonstration.",
    ],
  },
  {
    slug: "retour-nuit-du-code",
    titleEn: "Nuit du Code: 48 hours, 18 teams, one shared energy",
    excerptEn:
      "Licence and master's students tackled challenges combining data analysis and security.",
    type: "actualite",
    title: "Nuit du Code : 48 heures, 18 équipes, une même énergie",
    date: "2026-11-26",
    dateLabel: "26 novembre 2026",
    excerpt:
      "Étudiants de licence et de master ont relevé ensemble des défis mêlant analyse de données et sécurité.",
    image: hackathonImg,
    imageAlt:
      "Des équipes d'étudiants travaillent de nuit autour de tables couvertes d'ordinateurs et de notes.",
    imageAltEn: "Student teams work through the night at tables covered with computers and notes.",
    body: [
      "La Nuit du Code a réuni 18 équipes mixtes, de la première année de licence au master 2, autour de défis proposés par les enseignants et les associations.",
      "Le projet retenu par le jury étudiant propose un tableau de bord qui aide à repérer les connexions inhabituelles sur un réseau de démonstration.",
      "Les projets seront présentés au public lors de la journée portes ouvertes du 6 février 2027.",
    ],
    bodyEn: [
      "Nuit du Code brought together 18 mixed teams, from first-year Bachelor's students to Master's 2 students, to tackle challenges set by lecturers and student societies.",
      "The project selected by the student jury proposes a dashboard to help identify unusual connections on a demo network.",
      "The projects will be presented to the public at the open day on February 6, 2027.",
    ],
  },
  {
    slug: "projet-sentinelle",
    titleEn: "The L3S lab launches the SENTINELLE project",
    excerptEn:
      "Three years of work on detecting abnormal behaviour in simulated industrial networks.",
    type: "actualite",
    title: "Le laboratoire L3S lance le projet SENTINELLE",
    date: "2026-11-12",
    dateLabel: "12 novembre 2026",
    excerpt:
      "Trois ans de travaux sur la détection des comportements anormaux dans les réseaux industriels simulés.",
    image: rechercheImg,
    imageAlt:
      "Deux chercheurs échangent devant un tableau vitré couvert de schémas, près d'une baie de calcul.",
    imageAltEn: "Two researchers discuss diagrams on a glass board beside a computing rack.",
    body: [
      "Le Laboratoire Sécurité des Systèmes engage un nouveau projet consacré à la supervision des réseaux industriels, sur une plateforme d'expérimentation entièrement simulée.",
      "Quatre étudiants de master 2 rejoindront l'équipe dès le second semestre dans le cadre de leur projet de recherche.",
      "Ce projet, comme l'ensemble des contenus de ce site, est un exemple de démonstration.",
    ],
    bodyEn: [
      "The Systems Security Laboratory is launching a new project on industrial network monitoring, using a fully simulated test platform.",
      "Four Master's 2 students will join the team in the second semester as part of their research project.",
      "This project, like all content on this site, is provided as a demonstration.",
    ],
  },
  {
    slug: "conference-ia-explicable",
    titleEn: "Talk: can an AI explain its decisions?",
    excerptEn: "An evening open to all on what can be expected from an explainable model.",
    type: "evenement",
    title: "Conférence : une IA peut-elle expliquer ses décisions ?",
    date: "2027-01-21",
    dateLabel: "21 janvier 2027",
    time: "18 h 30 – 20 h",
    timeEn: "6:30–8 pm",
    place: "Amphithéâtre Turing, campus de l'ISSAT",
    placeEn: "Turing Auditorium, ISSAT campus",
    excerpt:
      "Une soirée ouverte à tous pour comprendre ce que l'on peut attendre d'un modèle explicable.",
    image: pedagogieImg,
    imageAlt: "Une enseignante présente un schéma à un amphithéâtre d'étudiants attentifs.",
    imageAltEn: "A lecturer presents a diagram to an attentive auditorium of students.",
    body: [
      "Les chercheurs du Laboratoire Données & Décision présentent, sans prérequis technique, les méthodes qui permettent d'interpréter les décisions d'un modèle et leurs limites.",
      "La conférence sera suivie d'un temps d'échange avec le public. Entrée libre, dans la limite des places disponibles.",
    ],
    bodyEn: [
      "Researchers from the Data & Decision Laboratory will explain, without requiring technical knowledge, methods for interpreting a model's decisions and their limitations.",
      "The talk will be followed by a discussion with the audience. Free admission, subject to availability.",
    ],
  },
  {
    slug: "journee-portes-ouvertes",
    titleEn: "Open day",
    excerptEn: "Campus tours, lab demonstrations and conversations with lecturers and students.",
    type: "evenement",
    title: "Journée portes ouvertes",
    date: "2027-02-06",
    dateLabel: "6 février 2027",
    time: "10 h – 17 h",
    timeEn: "10 am–5 pm",
    place: "Campus de l'ISSAT",
    placeEn: "ISSAT campus",
    excerpt:
      "Visites du campus, démonstrations en laboratoire et échanges avec les enseignants et les étudiants.",
    image: openDayImg,
    imageAlt: "Un étudiant accueille une lycéenne et son père dans le hall vitré de l'école.",
    imageAltEn:
      "A student welcomes a high-school student and her father in the school's glass lobby.",
    body: [
      "Lycéens, étudiants et familles sont invités à découvrir le campus, les salles de travaux pratiques et les laboratoires.",
      "Au programme : présentations des deux filières à 10 h 30 et 14 h 30, démonstrations des projets étudiants et rendez-vous individuels avec le service des admissions.",
    ],
    bodyEn: [
      "High-school students, university students and families are invited to explore the campus, practical classrooms and laboratories.",
      "The program includes presentations of both tracks at 10:30 am and 2:30 pm, student project demonstrations and one-to-one meetings with admissions staff.",
    ],
  },
  {
    slug: "forum-entreprises",
    titleEn: "Company forum: internships and first jobs",
    excerptEn: "A day of meetings between students and the organisations that recruit.",
    type: "evenement",
    title: "Forum des entreprises : stages et premier emploi",
    date: "2027-03-11",
    dateLabel: "11 mars 2027",
    time: "9 h 30 – 16 h 30",
    timeEn: "9:30 am–4:30 pm",
    place: "Atrium, campus de l'ISSAT",
    placeEn: "Atrium, ISSAT campus",
    excerpt: "Une journée de rencontres entre les étudiants et les organisations qui recrutent.",
    image: campusImg,
    imageAlt: "Vaste bibliothèque lumineuse où des étudiants travaillent à de longues tables.",
    imageAltEn: "Students work at long tables in a spacious, bright library.",
    body: [
      "Le forum réunit les étudiants de licence 3 et de master autour d'entretiens courts, d'ateliers CV et de présentations de métiers.",
      "Les entreprises et organisations qui souhaitent participer peuvent écrire à l'école depuis la page Contact.",
    ],
    bodyEn: [
      "The forum brings Bachelor's 3 and Master's students together for short interviews, CV workshops and career presentations.",
      "Companies and organisations interested in taking part can contact the school through the Contact page.",
    ],
  },
];

export const getNews = (slug: string) => NEWS.find((n) => n.slug === slug);

/* ------------------------------------------------------------------ Espace étudiant (démonstration) */

export const DEMO_STUDENT = {
  name: "Nadège Mbarga",
  programme: "Master 1 Data Science",
  number: "20261147",
  group: "Groupe B",
} as const;

export const DEMO_SCHEDULE = [
  {
    day: "Lundi 14 déc.",
    time: "9 h 00 – 12 h 00",
    course: "Apprentissage automatique",
    kind: "Cours",
    room: "Amphi Turing",
  },
  {
    day: "Lundi 14 déc.",
    time: "14 h 00 – 16 h 00",
    course: "Calcul distribué",
    kind: "TP",
    room: "Salle B204",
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
    time: "9 h 00 – 12 h 00",
    course: "Projet de recherche",
    kind: "Projet",
    room: "Laboratoire L2D",
  },
  {
    day: "Jeudi 17 déc.",
    time: "13 h 30 – 16 h 30",
    course: "Éthique et gouvernance des données",
    kind: "Cours",
    room: "Salle A205",
  },
  {
    day: "Vendredi 18 déc.",
    time: "9 h 00 – 11 h 00",
    course: "Modèles bayésiens",
    kind: "Examen",
    room: "Amphi Lovelace",
  },
] as const;

export const DEMO_GRADES = [
  { course: "Apprentissage automatique", coef: 4, grade: 15.5 },
  { course: "Calcul distribué", coef: 3, grade: 13 },
  { course: "Séries temporelles", coef: 3, grade: 14.5 },
  { course: "Éthique et gouvernance des données", coef: 2, grade: 16 },
  { course: "Anglais scientifique", coef: 2, grade: 12.5 },
] as const;

export const DEMO_DOCUMENTS = [
  { name: "Certificat de scolarité 2026-2027", kind: "PDF · 1 page", date: "5 octobre 2026" },
  { name: "Relevé de notes – Licence 3", kind: "PDF · 2 pages", date: "10 juillet 2026" },
  { name: "Règlement des études", kind: "PDF · 18 pages", date: "1er octobre 2026" },
  { name: "Convention de stage (modèle)", kind: "Document · 4 pages", date: "2 novembre 2026" },
] as const;

/* ------------------------------------------------------------------ Espace administration (démonstration) */

export const DEMO_ADMIN = {
  nom: "Administrateur",
  prenom: "ISSAT",
  email: "admin@issat.example",
  service: "Direction des études",
  statistiques: {
    etudiantsInscrits: 847,
    enseignants: 42,
    formations: 2,
    inscriptionsEnCours: 156,
  },
  alertes: [
    {
      type: "inscription",
      message: "12 dossiers d'inscription en attente de validation",
      priorite: "haute",
    },
    {
      type: "paiement",
      message: "23 étudiants avec retard de paiement scolarité",
      priorite: "moyenne",
    },
    {
      type: "emploi_du_temps",
      message: "Conflit de salle détecté pour le Master 1 Sécurité",
      priorite: "haute",
    },
  ],
} as const;
