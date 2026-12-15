import type { L } from '../localized';

/** DONNÉES D'EXEMPLE : à remplacer par les informations officielles du concours. */
export const concours = {
  annee: 2027,
  miseAJour: '2026-12-10',
  fraisConcours: 25000,
  ouverture: '2027-03-15',
  cloture: '2027-06-30',

  eligibilite: [
    {
      fr: 'Être titulaire d’un baccalauréat scientifique ou technique (séries C, D, E ou F) ou d’un GCE Advanced Level scientifique, ou le passer en 2027.',
      en: 'Hold a science or technical baccalauréat (series C, D, E or F) or a science GCE Advanced Level, or sit it in 2027.',
    },
    {
      fr: 'Déposer un dossier complet avant la date de clôture.',
      en: 'Submit a complete application before the closing date.',
    },
    {
      fr: 'Avoir réglé les frais de concours.',
      en: 'Have paid the entrance exam fee.',
    },
  ] as L[],

  epreuves: [
    { nom: { fr: 'Mathématiques', en: 'Mathematics' } as L, duree: '3 h' },
    { nom: { fr: 'Physique-chimie', en: 'Physics and chemistry' } as L, duree: '2 h' },
    { nom: { fr: 'Culture générale et langues', en: 'General knowledge and languages' } as L, duree: '2 h' },
  ],

  calendrier: [
    { debut: '2027-03-15', fin: null, etape: { fr: 'Ouverture du dépôt des dossiers', en: 'Applications open' } as L },
    { debut: '2027-06-30', fin: null, etape: { fr: 'Clôture du dépôt des dossiers', en: 'Applications close' } as L },
    { debut: '2027-07-10', fin: null, etape: { fr: 'Liste des candidats admis à composer', en: 'List of candidates admitted to the exam' } as L },
    { debut: '2027-07-20', fin: '2027-07-21', etape: { fr: 'Épreuves écrites', en: 'Written exams' } as L },
    { debut: '2027-08-05', fin: null, etape: { fr: 'Publication des résultats', en: 'Results published' } as L },
    { debut: '2027-08-16', fin: '2027-08-30', etape: { fr: 'Inscription des candidats admis', en: 'Enrolment of admitted candidates' } as L },
    { debut: '2027-09-20', fin: null, etape: { fr: 'Rentrée', en: 'Start of the academic year' } as L },
  ],

  centres: [
    { ville: 'Yaoundé', lieu: { fr: 'Sur le campus de l’école', en: 'On the school campus' } as L },
    { ville: 'Douala', lieu: { fr: 'Lycée d’exemple, centre n° 1', en: 'Example high school, centre no. 1' } as L },
    { ville: 'Bafoussam', lieu: { fr: 'Lycée d’exemple, centre n° 2', en: 'Example high school, centre no. 2' } as L },
    { ville: 'Bamenda', lieu: { fr: 'Lycée d’exemple, centre n° 3', en: 'Example high school, centre no. 3' } as L },
  ],

  pieces: [
    { id: 'formulaire', texte: { fr: 'Formulaire de candidature rempli et signé', en: 'Completed and signed application form' } as L },
    { id: 'naissance', texte: { fr: 'Acte de naissance (copie certifiée conforme)', en: 'Birth certificate (certified copy)' } as L },
    { id: 'diplome', texte: { fr: 'Baccalauréat ou attestation de réussite (copie certifiée conforme)', en: 'Baccalauréat or certificate of success (certified copy)' } as L },
    { id: 'releve', texte: { fr: 'Relevé de notes de la classe de Terminale', en: 'Final-year transcript' } as L },
    { id: 'identite', texte: { fr: 'Carte nationale d’identité (copie)', en: 'National ID card (copy)' } as L },
    { id: 'photos', texte: { fr: '4 photos d’identité récentes', en: '4 recent passport photos' } as L },
    { id: 'recu', texte: { fr: 'Reçu de paiement des frais de concours', en: 'Receipt for the entrance exam fee' } as L },
  ],

  documents: [
    { id: 'brochure', titre: { fr: 'Brochure de présentation des filières', en: 'Programmes brochure' } as L, poids: { fr: '1,2 Mo', en: '1.2 MB' } as L },
    { id: 'guide', titre: { fr: 'Guide d’admission 2027', en: 'Admission guide 2027' } as L, poids: { fr: '0,8 Mo', en: '0.8 MB' } as L },
    { id: 'formulaire', titre: { fr: 'Formulaire de candidature', en: 'Application form' } as L, poids: { fr: '0,3 Mo', en: '0.3 MB' } as L },
  ],
};
