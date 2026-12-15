-- Données de référence fictives (D42) — à remplacer par les données officielles ISAAT.
INSERT INTO departement (id, code, nom, description) VALUES
  ('11111111-1111-1111-1111-111111111111', 'DST', 'Département des Sciences et Technologies', 'Sciences appliquées et technologies.'),
  ('22222222-2222-2222-2222-222222222222', 'DGI', 'Département de Génie Industriel', 'Génie industriel et maintenance.');

INSERT INTO filiere (id, code, nom, niveau, departement_id, description, objectifs, debouches, duree) VALUES
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'GI', 'Génie Informatique', 'Licence', '11111111-1111-1111-1111-111111111111',
   'Formation en développement logiciel, systèmes et réseaux.', 'Former des techniciens capables de concevoir des solutions numériques.', 'Développeur, administrateur systèmes, technicien support.', '3 ans'),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'GEE', 'Génie Électrique et Électronique', 'Licence', '11111111-1111-1111-1111-111111111111',
   'Formation en électronique, automatismes et énergie.', 'Maîtriser les systèmes électriques et électroniques.', 'Technicien électronicien, automaticien.', '3 ans'),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'GIM', 'Génie Industriel et Maintenance', 'Licence', '22222222-2222-2222-2222-222222222222',
   'Formation en maintenance industrielle et organisation.', 'Optimiser le fonctionnement des systèmes industriels.', 'Technicien de maintenance, chef d''équipe.', '3 ans');

INSERT INTO matiere (id, code, nom, coefficient, semestre, filiere_id, archivee) VALUES
  ('10000000-0000-0000-0000-000000000001', 'GI-ALGO', 'Algorithmique', 3.00, 'S1', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', FALSE),
  ('10000000-0000-0000-0000-000000000002', 'GI-WEB',  'Développement Web', 2.00, 'S1', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', FALSE),
  ('10000000-0000-0000-0000-000000000003', 'GEE-CIR', 'Circuits électriques', 3.00, 'S1', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', FALSE),
  ('10000000-0000-0000-0000-000000000004', 'GIM-MAI', 'Maintenance industrielle', 3.00, 'S1', 'cccccccc-cccc-cccc-cccc-cccccccccccc', FALSE);

INSERT INTO salle (id, code, nom, capacite, batiment) VALUES
  ('20000000-0000-0000-0000-000000000001', 'A101', 'Salle A101', 60, 'Bloc A'),
  ('20000000-0000-0000-0000-000000000002', 'LABO1', 'Laboratoire Informatique 1', 30, 'Bloc B');

INSERT INTO ancien_etudiant (id, matricule, nom, prenom, filiere_id, annee_sortie, email) VALUES
  ('30000000-0000-0000-0000-000000000001', '23GI0001', 'NKOA', 'Marie', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 2025, 'marie.nkoa@example.com'),
  ('30000000-0000-0000-0000-000000000002', '23GEE0002', 'TALLA', 'Jean', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 2024, 'jean.talla@example.com');
