INSERT INTO concours (id, annee, filiere_id, titre_fr, titre_en, description_fr, description_en, date_limite, date_concours, centres, frais_inscription, dossier_requis, statut, publie_le)
VALUES
('40000000-0000-0000-0000-000000000001', 2026, NULL,
 'Concours d''entrée ISAAT 2026', 'ISAAT Entrance Exam 2026',
 'Concours national pour l''admission en première année des filières de licence.',
 'National entrance exam for first-year admission into bachelor programs.',
 '2026-09-15', '2026-09-30', 'Yaoundé, Douala, Bafoussam', 20000,
 'Copie de l''acte de naissance, relevés, diplôme ou attestation, 4 photos.',
 'PUBLIE', NOW());

INSERT INTO resultat_concours (id, concours_id, nom, prenom, filiere_id, statut, publie_le) VALUES
('50000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000001', 'ATANGANA', 'Paul', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'ADMIS', NOW()),
('50000000-0000-0000-0000-000000000002', '40000000-0000-0000-0000-000000000001', 'MBALLA', 'Alice', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'ADMIS', NOW()),
('50000000-0000-0000-0000-000000000003', '40000000-0000-0000-0000-000000000001', 'NDI', 'Brice', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'LISTE_ATTENTE', NOW());

INSERT INTO faq_item (id, question_fr, question_en, reponse_fr, reponse_en, categorie, ordre_affichage, publie) VALUES
('60000000-0000-0000-0000-000000000001', 'Qui peut candidater au concours ?', 'Who can apply for the exam?',
 'Les candidats titulaires du baccalauréat ou d''un diplôme équivalent, selon la filière visée.',
 'Candidates holding a baccalaureate or equivalent diploma, depending on the target program.',
 'Admission', 1, TRUE),
('60000000-0000-0000-0000-000000000002', 'Les frais sont-ils payables en ligne ?', 'Can fees be paid online?',
 'Non. La plateforme affiche les informations de frais, le paiement se fait selon les modalités officielles de l''ISAAT.',
 'No. The platform displays fee information; payment follows official ISAAT procedures.',
 'Frais', 2, TRUE);

INSERT INTO annonce (id, titre_fr, titre_en, contenu_fr, contenu_en, audience, urgent, statut, publie_le, auteur_username)
VALUES ('70000000-0000-0000-0000-000000000001',
 'Ouverture des informations de concours', 'Entrance exam information available',
 'Les informations sur le concours d''entrée 2026 sont disponibles sur la plateforme.',
 'Information about the 2026 entrance exam is available on the platform.',
 'PUBLIC', FALSE, 'PUBLIE', NOW(), 'system');
