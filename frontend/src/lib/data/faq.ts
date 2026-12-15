import type { L } from '../localized';

export type Question = { id: string; q: L; r: L };

/** DONNÉES D'EXEMPLE */
export const questions: Question[] = [
  {
    id: 'date-concours',
    q: { fr: 'Quand a lieu le concours d’entrée ?', en: 'When is the entrance exam?' },
    r: {
      fr: 'Les épreuves écrites ont lieu les 20 et 21 juillet 2027. Le calendrier complet figure sur la page Concours.',
      en: 'The written exams take place on 20 and 21 July 2027. The full calendar is on the Entrance exam page.',
    },
  },
  {
    id: 'conditions',
    q: { fr: 'Qui peut candidater ?', en: 'Who can apply?' },
    r: {
      fr: 'Les titulaires d’un baccalauréat scientifique ou technique (séries C, D, E ou F) ou d’un GCE Advanced Level scientifique, ou les candidats qui le passent en 2027.',
      en: 'Holders of a science or technical baccalauréat (series C, D, E or F) or a science GCE Advanced Level, or candidates sitting it in 2027.',
    },
  },
  {
    id: 'frais-concours',
    q: { fr: 'Combien coûtent les frais de concours ?', en: 'How much is the entrance exam fee?' },
    r: {
      fr: 'Les frais de concours sont de 25 000 FCFA, quelle que soit la filière choisie.',
      en: 'The entrance exam fee is 25,000 FCFA, whichever programme you choose.',
    },
  },
  {
    id: 'depot-dossier',
    q: { fr: 'Où déposer mon dossier de candidature ?', en: 'Where do I submit my application?' },
    r: {
      fr: 'À la scolarité de l’école, du lundi au vendredi de 8 h à 16 h, avant le 30 juin 2027. La liste des pièces à fournir est sur la page Concours.',
      en: 'At the school’s registrar’s office, Monday to Friday, 8 am to 4 pm, before 30 June 2027. The list of required documents is on the Entrance exam page.',
    },
  },
  {
    id: 'centres',
    q: { fr: 'Dans quelles villes passe-t-on les épreuves ?', en: 'In which cities are the exams held?' },
    r: {
      fr: 'À Yaoundé, Douala, Bafoussam et Bamenda. Les lieux exacts sont indiqués sur la page Concours.',
      en: 'In Yaoundé, Douala, Bafoussam and Bamenda. Exact venues are listed on the Entrance exam page.',
    },
  },
  {
    id: 'paiement',
    q: { fr: 'Peut-on payer les frais en ligne ?', en: 'Can I pay the fees online?' },
    r: {
      fr: 'Pas pour le moment. Les montants se consultent sur le site ; le règlement se fait selon les modalités indiquées sur la page Frais.',
      en: 'Not at the moment. Amounts are listed on the site; payment is made as explained on the Fees page.',
    },
  },
  {
    id: 'choisir-filiere',
    q: { fr: 'Comment choisir ma filière ?', en: 'How do I choose a programme?' },
    r: {
      fr: 'Comparez les objectifs et les débouchés sur les fiches de filières. Si vous hésitez encore, posez votre question à la scolarité via la page Contact.',
      en: 'Compare objectives and career paths on the programme pages. If you are still unsure, ask the registrar’s office through the Contact page.',
    },
  },
  {
    id: 'langue',
    q: { fr: 'Le site existe-t-il en anglais ?', en: 'Is the site available in French?' },
    r: {
      fr: 'Oui : utilisez le sélecteur FR / EN en haut de la page. Les espaces réservés aux étudiants et au personnel sont pour l’instant en français.',
      en: 'Yes: use the FR / EN switch at the top of the page. The student and staff areas are currently in French only.',
    },
  },
];
