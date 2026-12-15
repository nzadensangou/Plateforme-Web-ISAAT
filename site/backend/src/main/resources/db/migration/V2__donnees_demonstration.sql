-- Contenu de démonstration, à remplacer par le contenu réel de l'école.
INSERT INTO departement (nom, description) VALUES
 ('Informatique', 'Former des ingénieurs et des techniciens capables de concevoir, développer et sécuriser les systèmes d''information des organisations : génie logiciel, réseaux, cybersécurité et données.'),
 ('Gestion', 'Préparer les futurs cadres à piloter une entreprise : comptabilité, finance, marketing, ressources humaines et entrepreneuriat, avec des stages dès la deuxième année.');

INSERT INTO formation (nom, niveau, duree, langue, programme, conditions_admission, frais_scolarite, departement_id) VALUES
 ('Licence en génie logiciel', 'Licence', '3 ans', 'Français',
  E'Année 1 : algorithmique, programmation orientée objet, mathématiques pour l''informatique, architecture des ordinateurs.\nAnnée 2 : bases de données, développement web, réseaux, génie logiciel et méthodes agiles.\nAnnée 3 : développement mobile, sécurité des applications, gestion de projet, stage et projet de fin d''études.',
  'Baccalauréat scientifique ou technique (séries C, D, E, F). Étude du dossier, puis entretien de motivation.', '350 000 FCFA par an', 1),
 ('Master en systèmes et réseaux', 'Master', '2 ans', 'Français et anglais',
  E'Semestre 1 : administration système Linux et Windows Server, réseaux avancés, virtualisation.\nSemestre 2 : cloud et conteneurs, supervision, sécurité des réseaux.\nSemestres 3 et 4 : cybersécurité offensive et défensive, stage de six mois, mémoire de recherche.',
  'Licence en informatique ou diplôme équivalent. Étude du dossier, puis entretien technique.', '500 000 FCFA par an', 1),
 ('Licence en gestion des entreprises', 'Licence', '3 ans', 'Français',
  E'Année 1 : comptabilité générale, économie, mathématiques financières, communication professionnelle.\nAnnée 2 : marketing, droit des affaires, gestion des ressources humaines, stage d''observation.\nAnnée 3 : contrôle de gestion, entrepreneuriat, management de projet, stage de fin d''études.',
  'Baccalauréat, toutes séries. Étude du dossier.', '300 000 FCFA par an', 2),
 ('Master en finance et comptabilité', 'Master', '2 ans', 'Français',
  E'Semestres 1 et 2 : analyse financière, audit, fiscalité des entreprises, marchés financiers.\nSemestres 3 et 4 : gestion des risques, comptabilité internationale, stage de six mois, mémoire professionnel.',
  'Licence en gestion, comptabilité ou économie. Étude du dossier, puis entretien.', '450 000 FCFA par an', 2);

INSERT INTO publication (titre, contenu, date_publication, type, etat) VALUES
 ('Ouverture des inscriptions pour la nouvelle année académique',
  E'Les inscriptions pour la nouvelle année académique sont ouvertes. Les candidats retirent et déposent leur dossier directement auprès du service de la scolarité, du lundi au vendredi de 8 h à 16 h.\n\nPièces à fournir : acte de naissance, copie certifiée du dernier diplôme, quatre photos d''identité et le reçu des frais de dossier. Les conditions propres à chaque formation sont détaillées sur sa fiche.',
  NOW() - INTERVAL '2 days', 'ACTUALITE', 'PUBLIE'),
 ('Concours d''entrée : dates et épreuves',
  E'Le concours d''entrée se déroule en deux temps : une épreuve écrite (culture générale, mathématiques et logique) puis un entretien de motivation devant un jury.\n\nLes convocations sont affichées au secrétariat et publiées sur ce site une semaine avant l''épreuve. Les candidats se présentent munis d''une pièce d''identité.',
  NOW() - INTERVAL '6 days', 'INFORMATION', 'PUBLIE'),
 ('Communiqué : rentrée académique',
  E'La direction informe les étudiants que la rentrée académique aura lieu le premier lundi du prochain trimestre. La présence à la séance d''ouverture est obligatoire.\n\nLes emplois du temps de chaque formation sont disponibles dans l''espace étudiant dès leur validation par l''administration.',
  NOW() - INTERVAL '9 days', 'COMMUNIQUE', 'PUBLIE'),
 ('Journée portes ouvertes',
  E'L''école ouvre ses portes aux futurs étudiants et à leurs familles. Au programme : visite des laboratoires et des salles informatiques, démonstrations de projets d''étudiants, rencontres avec les enseignants et les responsables de département.\n\nEntrée libre, sans inscription préalable.',
  NOW() - INTERVAL '12 days', 'EVENEMENT', 'PUBLIE'),
 ('Stage de fin d''études en développement web',
  E'Une entreprise partenaire propose un stage de six mois en développement web (React et Java) pour un étudiant de dernière année de licence en génie logiciel.\n\nLes candidatures, composées d''un CV et d''une lettre de motivation, sont à déposer auprès de l''administration avant la fin du mois.',
  NOW() - INTERVAL '15 days', 'OFFRE', 'PUBLIE'),
 ('Conférence : la cybersécurité au quotidien',
  E'Un professionnel du secteur animera une conférence ouverte à tous sur les bonnes pratiques de sécurité numérique : mots de passe, hameçonnage, sauvegardes.\n\nLa conférence sera suivie d''un temps d''échanges avec les étudiants du master en systèmes et réseaux.',
  NOW() - INTERVAL '20 days', 'EVENEMENT', 'PUBLIE'),
 ('Brouillon : calendrier des examens', 'Texte en préparation, non visible du public.', NULL, 'COMMUNIQUE', 'BROUILLON');

INSERT INTO faq (question, reponse, theme) VALUES
 ('Comment m''inscrire ?', 'Consultez la fiche de la formation souhaitée : elle indique les conditions d''admission et la marche à suivre. Le dépôt du dossier se fait auprès de l''école ; le site ne permet pas de s''inscrire en ligne.', 'Admission'),
 ('Quels sont les frais de scolarité ?', 'Les frais annuels sont indiqués sur la fiche de chaque formation. Ils peuvent être réglés en plusieurs tranches, à convenir avec l''administration.', 'Admission'),
 ('Y a-t-il un concours d''entrée ?', 'Oui pour certaines formations. Les dates et les épreuves sont publiées dans la rubrique Publications.', 'Admission'),
 ('Comment consulter mes notes ?', 'Connectez-vous avec votre compte étudiant : vos notes sont affichées dans votre espace. Elles proviennent du système de notes de l''école et ne sont pas conservées par le site.', 'Espace étudiant'),
 ('Je n''ai pas de compte étudiant. Que faire ?', 'Les comptes sont créés par l''administration. Contactez-la en indiquant votre matricule.', 'Espace étudiant'),
 ('Où trouver mon emploi du temps ?', 'Dans votre espace étudiant, rubrique « Mon emploi du temps » : un PDF par formation, mis à jour par l''administration.', 'Espace étudiant');
