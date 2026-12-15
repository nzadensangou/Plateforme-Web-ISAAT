CREATE TABLE cours_recurrent (
    id UUID PRIMARY KEY,
    matiere_id UUID NOT NULL REFERENCES matiere(id),
    enseignant_user_id UUID NOT NULL REFERENCES user_account(id),
    filiere_id UUID NOT NULL REFERENCES filiere(id),
    niveau VARCHAR(30) NOT NULL,
    salle_id UUID REFERENCES salle(id),
    jour_semaine INTEGER NOT NULL CHECK (jour_semaine BETWEEN 1 AND 7),
    heure_debut TIME NOT NULL,
    heure_fin TIME NOT NULL,
    date_debut DATE NOT NULL,
    date_fin DATE
);

CREATE TABLE evaluation (
    id UUID PRIMARY KEY,
    matiere_id UUID NOT NULL REFERENCES matiere(id),
    intitule VARCHAR(120) NOT NULL,
    poids NUMERIC(5,2) NOT NULL CHECK (poids > 0 AND poids <= 100),
    cree_par VARCHAR(120) NOT NULL,
    date_creation TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    figee BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE INDEX evaluation_matiere_idx ON evaluation (matiere_id);

CREATE TABLE note (
    id UUID PRIMARY KEY,
    etudiant_id UUID NOT NULL REFERENCES etudiant(id),
    evaluation_id UUID NOT NULL REFERENCES evaluation(id),
    valeur NUMERIC(4,2) NOT NULL CHECK (valeur >= 0 AND valeur <= 20),
    statut VARCHAR(20) NOT NULL CHECK (statut IN ('BROUILLON', 'VALIDE', 'SOUMIS')),
    saisi_par VARCHAR(120) NOT NULL,
    date_saisie TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    validee_par VARCHAR(120),
    date_validation TIMESTAMPTZ,
    CONSTRAINT note_unique UNIQUE (etudiant_id, evaluation_id)
);

CREATE INDEX note_etudiant_idx ON note (etudiant_id);
CREATE INDEX note_evaluation_idx ON note (evaluation_id);

CREATE TABLE seance (
    id UUID PRIMARY KEY,
    cours_recurrent_id UUID REFERENCES cours_recurrent(id),
    matiere_id UUID NOT NULL REFERENCES matiere(id),
    filiere_id UUID NOT NULL REFERENCES filiere(id),
    niveau VARCHAR(30) NOT NULL,
    salle_id UUID REFERENCES salle(id),
    date_seance DATE NOT NULL,
    heure_debut TIME NOT NULL,
    heure_fin TIME NOT NULL,
    type VARCHAR(30) NOT NULL CHECK (type IN ('COURS', 'EXAMEN', 'RATTRAPAGE')),
    statut VARCHAR(20) NOT NULL DEFAULT 'ACTIVE' CHECK (statut IN ('ACTIVE', 'ANNULEE')),
    motif_annulation TEXT,
    consigne TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX seance_classe_date_idx ON seance (filiere_id, niveau, date_seance);
CREATE INDEX seance_matiere_idx ON seance (matiere_id);

CREATE TABLE seance_salle (
    seance_id UUID NOT NULL REFERENCES seance(id) ON DELETE CASCADE,
    salle_id UUID NOT NULL REFERENCES salle(id),
    PRIMARY KEY (seance_id, salle_id)
);

CREATE TABLE changement_seance (
    id UUID PRIMARY KEY,
    seance_id UUID NOT NULL REFERENCES seance(id),
    type VARCHAR(30) NOT NULL CHECK (type IN ('SALLE', 'HEURE', 'ANNULATION', 'AJOUT')),
    ancienne_valeur TEXT,
    nouvelle_valeur TEXT,
    date_changement TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    auteur_username VARCHAR(120) NOT NULL
);

CREATE INDEX changement_seance_date_idx ON changement_seance (date_changement);

CREATE TABLE absence (
    id UUID PRIMARY KEY,
    etudiant_id UUID NOT NULL REFERENCES etudiant(id),
    seance_id UUID NOT NULL REFERENCES seance(id),
    saisie_par VARCHAR(120) NOT NULL,
    date_saisie TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    statut VARCHAR(20) NOT NULL DEFAULT 'ACTIVE' CHECK (statut IN ('ACTIVE', 'ANNULEE')),
    retard BOOLEAN NOT NULL DEFAULT FALSE,
    annulee_par VARCHAR(120),
    date_annulation TIMESTAMPTZ,
    CONSTRAINT absence_unique UNIQUE (etudiant_id, seance_id)
);

CREATE INDEX absence_etudiant_idx ON absence (etudiant_id);

CREATE TABLE releve_annuel (
    id UUID PRIMARY KEY,
    etudiant_id UUID NOT NULL REFERENCES etudiant(id),
    annee_academique VARCHAR(20) NOT NULL,
    moyenne NUMERIC(5,2),
    rang INTEGER,
    effectif_classe INTEGER,
    statut VARCHAR(20) NOT NULL CHECK (statut IN ('CALCULE', 'PUBLIE')),
    date_publication TIMESTAMPTZ,
    publie_par VARCHAR(120),
    CONSTRAINT releve_unique UNIQUE (etudiant_id, annee_academique)
);

INSERT INTO user_account (id, username, password_hash, role, enabled, must_change_password) VALUES
    ('d0000000-0000-0000-0000-000000000001', 'ETU0001', '$2b$12$XKLqqXXhuKkQnAspU74bzedRqR5dVZUrCf.zeq5JUSvQG0m2qCPnG', 'ETUDIANT', TRUE, FALSE),
    ('d0000000-0000-0000-0000-000000000002', 'ENS0001', '$2b$12$XKLqqXXhuKkQnAspU74bzedRqR5dVZUrCf.zeq5JUSvQG0m2qCPnG', 'ENSEIGNANT', TRUE, FALSE);

INSERT INTO etudiant (id, user_account_id, matricule, nom, prenom, filiere_id, niveau, email, email_confirme, annonces_urgentes_par_email, actif)
VALUES ('e0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001', '24GI0001', 'MBONGO', 'Sandra', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'L1', 'sandra.mbongo@example.com', TRUE, TRUE, TRUE);

INSERT INTO personnel_profile (id, user_account_id, nom, prenom, email, departement_id)
VALUES ('f0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000002', 'FOTSO', 'Jean', 'jean.fotso@example.com', '11111111-1111-1111-1111-111111111111');

INSERT INTO affectation (id, enseignant_user_id, matiere_id, filiere_id, niveau, annee_academique, date_debut, date_fin)
VALUES ('90000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000001', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'L1', '2026-2027', '2026-09-01', '2027-07-31');

INSERT INTO evaluation (id, matiere_id, intitule, poids, cree_par, figee) VALUES
    ('b1000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'Contrôle continu 1', 40.00, 'ENS0001', TRUE),
    ('b1000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000001', 'Examen final', 60.00, 'ENS0001', TRUE);

INSERT INTO note (id, etudiant_id, evaluation_id, valeur, statut, saisi_par, validee_par, date_validation) VALUES
    ('c1000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000001', 14.50, 'VALIDE', 'ENS0001', 'ADMIN001', NOW()),
    ('c1000000-0000-0000-0000-000000000002', 'e0000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000002', 12.00, 'VALIDE', 'ENS0001', 'ADMIN001', NOW());

INSERT INTO seance (id, matiere_id, filiere_id, niveau, salle_id, date_seance, heure_debut, heure_fin, type, statut) VALUES
    ('a1000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'L1', '20000000-0000-0000-0000-000000000001', '2026-12-16', '08:00', '10:00', 'COURS', 'ACTIVE'),
    ('a1000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000001', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'L1', '20000000-0000-0000-0000-000000000002', '2026-12-18', '14:00', '16:00', 'EXAMEN', 'ACTIVE');

INSERT INTO seance_salle (seance_id, salle_id) VALUES
    ('a1000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000001');

INSERT INTO changement_seance (id, seance_id, type, ancienne_valeur, nouvelle_valeur, auteur_username)
VALUES ('d1000000-0000-0000-0000-000000000001', 'a1000000-0000-0000-0000-000000000001', 'SALLE', 'A101', 'A101 (bâtiment B)', 'ADMIN001');

INSERT INTO absence (id, etudiant_id, seance_id, saisie_par, retard) VALUES
    ('e1000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000001', 'a1000000-0000-0000-0000-000000000001', 'ENS0001', FALSE);

INSERT INTO releve_annuel (id, etudiant_id, annee_academique, moyenne, rang, effectif_classe, statut, date_publication, publie_par)
VALUES ('f1000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000001', '2026-2027', 13.00, 12, 85, 'PUBLIE', NOW(), 'ADMIN001');
