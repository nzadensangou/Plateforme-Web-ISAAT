CREATE TABLE IF NOT EXISTS opportunite (
    id UUID PRIMARY KEY,
    type VARCHAR(20) NOT NULL CHECK (type IN ('STAGE', 'EMPLOI')),
    titre_fr VARCHAR(240) NOT NULL,
    titre_en VARCHAR(240),
    description_fr TEXT,
    description_en TEXT,
    entreprise VARCHAR(200) NOT NULL,
    lieu VARCHAR(160),
    date_debut DATE,
    date_fin DATE,
    date_limite DATE,
    statut VARCHAR(20) NOT NULL DEFAULT 'PUBLIE',
    publie_le TIMESTAMPTZ
);

INSERT INTO opportunite (id, type, titre_fr, titre_en, description_fr, description_en, entreprise, lieu, date_debut, date_fin, date_limite, statut, publie_le)
VALUES
('90000000-0000-0000-0000-000000000001', 'STAGE',
 'Stage de fin d''année - Génie Informatique', 'Final-year internship - Computer Engineering',
 'Stage de six mois au sein d''une équipe de développement web. Profil étudiant en L3 ou licence professionnelle.',
 'Six-month internship within a web development team. Third-year or professional bachelor students.',
 'Solutions Cameroun SARL', 'Yaoundé', '2026-01-15', '2026-06-15', '2025-12-20', 'PUBLIE', NOW()),
('90000000-0000-0000-0000-000000000002', 'EMPLOI',
 'Développeur web junior', 'Junior web developer',
 'Recrutement d''un développeur junior pour une plateforme e-gouvernement. Contrat CDD renouvelable.',
 'Junior developer needed for an e-government platform. Fixed-term renewable contract.',
 'Digital Skills Hub', 'Douala', '2026-02-01', NULL, '2026-01-15', 'PUBLIE', NOW()),
('90000000-0000-0000-0000-000000000003', 'STAGE',
 'Stage en cybersécurité', 'Cybersecurity internship',
 'Mission de trois mois sur l''audit de sécurité des systèmes d''information.',
 'Three-month mission on information system security auditing.',
 'SecureNet Africa', 'Bafoussam', '2026-03-01', '2026-05-31', '2026-01-31', 'PUBLIE', NOW());
