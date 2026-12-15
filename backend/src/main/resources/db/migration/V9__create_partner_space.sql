ALTER TABLE user_account ADD COLUMN IF NOT EXISTS statut_compte VARCHAR(20) NOT NULL DEFAULT 'ACTIF';
ALTER TABLE user_account ADD COLUMN IF NOT EXISTS motif_suspension TEXT;
UPDATE user_account SET statut_compte = 'ACTIF' WHERE statut_compte IS NULL;

CREATE TABLE IF NOT EXISTS compte_token (
    id UUID PRIMARY KEY,
    username VARCHAR(120) NOT NULL,
    token_hash VARCHAR(64) NOT NULL UNIQUE,
    type VARCHAR(20) NOT NULL CHECK (type IN ('ACTIVATION', 'RESET')),
    expires_at TIMESTAMPTZ NOT NULL,
    used_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS demande_alumni (
    id UUID PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    filiere_id UUID,
    annee_sortie INTEGER,
    email VARCHAR(180) NOT NULL,
    telephone VARCHAR(40),
    ancien_etudiant_id UUID,
    statut VARCHAR(20) NOT NULL DEFAULT 'EN_ATTENTE' CHECK (statut IN ('EN_ATTENTE', 'VALIDEE', 'REFUSEE')),
    motif_refus TEXT,
    cree_le TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS profil_alumni (
    id UUID PRIMARY KEY,
    user_account_id UUID NOT NULL UNIQUE REFERENCES user_account(id),
    ancien_etudiant_id UUID REFERENCES ancien_etudiant(id),
    promotion INTEGER,
    filiere_id UUID REFERENCES filiere(id),
    profession VARCHAR(160),
    entreprise VARCHAR(160),
    telephone VARCHAR(40),
    visible_annuaire BOOLEAN NOT NULL DEFAULT FALSE,
    email_visible BOOLEAN NOT NULL DEFAULT FALSE,
    telephone_visible BOOLEAN NOT NULL DEFAULT FALSE,
    cree_le TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS entreprise (
    id UUID PRIMARY KEY,
    raison_sociale VARCHAR(200) NOT NULL UNIQUE,
    secteur VARCHAR(120),
    ville VARCHAR(120),
    contact_nom VARCHAR(120) NOT NULL,
    contact_email VARCHAR(180) NOT NULL,
    user_account_id UUID UNIQUE REFERENCES user_account(id),
    statut VARCHAR(20) NOT NULL DEFAULT 'ACTIF' CHECK (statut IN ('ACTIF', 'SUSPENDU')),
    motif_suspension TEXT,
    cree_le TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS offre (
    id UUID PRIMARY KEY,
    titre VARCHAR(240) NOT NULL,
    type VARCHAR(20) NOT NULL CHECK (type IN ('STAGE', 'EMPLOI', 'PFE')),
    description TEXT,
    lieu VARCHAR(160),
    date_limite DATE,
    contact_nom VARCHAR(120) NOT NULL,
    contact_email VARCHAR(180) NOT NULL,
    contact_telephone VARCHAR(40),
    statut VARCHAR(20) NOT NULL DEFAULT 'EN_ATTENTE' CHECK (statut IN ('EN_ATTENTE', 'VALIDEE', 'CLOTUREE', 'EXPIREE', 'REFUSEE', 'RETIREE')),
    motif_retrait TEXT,
    auteur_type VARCHAR(20) NOT NULL CHECK (auteur_type IN ('ALUMNI', 'ENTREPRISE')),
    auteur_id UUID NOT NULL,
    entreprise_id UUID REFERENCES entreprise(id),
    cree_le TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    modifie_le TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS offre_historique (
    id UUID PRIMARY KEY,
    offre_id UUID NOT NULL REFERENCES offre(id),
    action VARCHAR(40) NOT NULL,
    detail TEXT,
    auteur_username VARCHAR(120),
    date_action TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS partenariat (
    id UUID PRIMARY KEY,
    auteur_type VARCHAR(20) NOT NULL CHECK (auteur_type IN ('ALUMNI', 'ENTREPRISE')),
    auteur_id UUID NOT NULL,
    objet VARCHAR(240) NOT NULL,
    description TEXT,
    type_collaboration VARCHAR(120),
    contact VARCHAR(240) NOT NULL,
    statut VARCHAR(20) NOT NULL DEFAULT 'RECUE' CHECK (statut IN ('RECUE', 'EN_ETUDE', 'ACCEPTEE', 'REFUSEE')),
    note_interne TEXT,
    cree_le TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO user_account (id, username, password_hash, role, enabled, must_change_password, statut_compte)
VALUES
('a1000000-0000-0000-0000-000000000001', 'marie.nkoa@example.com', '$2b$12$XKLqqXXhuKkQnAspU74bzedRqR5dVZUrCf.zeq5JUSvQG0m2qCPnG', 'ALUMNI', TRUE, FALSE, 'ACTIF'),
('a1000000-0000-0000-0000-000000000002', 'rh@digitalskills.cm', '$2b$12$XKLqqXXhuKkQnAspU74bzedRqR5dVZUrCf.zeq5JUSvQG0m2qCPnG', 'ENTREPRISE', TRUE, FALSE, 'ACTIF');

INSERT INTO profil_alumni (id, user_account_id, ancien_etudiant_id, promotion, filiere_id, profession, entreprise, telephone, visible_annuaire, email_visible, telephone_visible)
VALUES ('b1000000-0000-0000-0000-000000000001', 'a1000000-0000-0000-0000-000000000001',
        '30000000-0000-0000-0000-000000000001', 2025, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
        'Développeuse web', 'Digital Skills Hub', '+237 690 000 001', TRUE, TRUE, FALSE);

INSERT INTO entreprise (id, raison_sociale, secteur, ville, contact_nom, contact_email, user_account_id, statut)
VALUES ('c1000000-0000-0000-0000-000000000001', 'Digital Skills Hub', 'Numérique', 'Douala',
        'Alice MBALLA', 'rh@digitalskills.cm', 'a1000000-0000-0000-0000-000000000002', 'ACTIF');

INSERT INTO demande_alumni (id, nom, prenom, filiere_id, annee_sortie, email, telephone, ancien_etudiant_id, statut)
VALUES ('d1000000-0000-0000-0000-000000000001', 'TALLA', 'Jean', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
        2024, 'jean.talla@example.com', '+237 690 000 002', '30000000-0000-0000-0000-000000000002', 'EN_ATTENTE');

INSERT INTO offre (id, titre, type, description, lieu, date_limite, contact_nom, contact_email, contact_telephone,
                   statut, auteur_type, auteur_id, entreprise_id)
VALUES ('e1000000-0000-0000-0000-000000000001', 'Alternance développement web', 'EMPLOI',
        'Alternance de 12 mois au sein de l''équipe produit.', 'Douala', '2026-12-31',
        'Alice MBALLA', 'rh@digitalskills.cm', '+237 690 000 003', 'VALIDEE',
        'ENTREPRISE', 'c1000000-0000-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000001');

INSERT INTO offre_historique (id, offre_id, action, detail, auteur_username)
VALUES ('f1000000-0000-0000-0000-000000000001', 'e1000000-0000-0000-0000-000000000001',
        'VALIDATION', 'Première offre validée', 'admin');

INSERT INTO partenariat (id, auteur_type, auteur_id, objet, description, type_collaboration, contact, statut)
VALUES ('01000000-0000-0000-0000-000000000001', 'ALUMNI', 'b1000000-0000-0000-0000-000000000001',
        'Projet PFE avec Digital Skills Hub', 'Encadrement de deux étudiants en fin de cycle.',
        'PFE', 'marie.nkoa@example.com', 'EN_ETUDE');
