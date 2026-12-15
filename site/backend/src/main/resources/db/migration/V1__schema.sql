-- Schéma issu du diagramme de classes métier.
CREATE TABLE departement (
    id          BIGSERIAL PRIMARY KEY,
    nom         VARCHAR(150) NOT NULL,
    description TEXT
);

CREATE TABLE formation (
    id                   BIGSERIAL PRIMARY KEY,
    nom                  VARCHAR(200) NOT NULL,
    niveau               VARCHAR(50),
    duree                VARCHAR(50),
    langue               VARCHAR(30),
    programme            TEXT,
    conditions_admission TEXT,
    frais_scolarite      VARCHAR(100),
    departement_id       BIGINT NOT NULL REFERENCES departement (id)
);

CREATE TABLE emploi_du_temps (
    id               BIGSERIAL PRIMARY KEY,
    formation_id     BIGINT NOT NULL UNIQUE REFERENCES formation (id),
    fichier_pdf      VARCHAR(255) NOT NULL,
    date_mise_a_jour TIMESTAMP NOT NULL
);

CREATE TABLE publication (
    id               BIGSERIAL PRIMARY KEY,
    titre            VARCHAR(200) NOT NULL,
    contenu          TEXT NOT NULL,
    date_publication TIMESTAMP,
    type             VARCHAR(20) NOT NULL,
    etat             VARCHAR(20) NOT NULL
);

CREATE TABLE faq (
    id       BIGSERIAL PRIMARY KEY,
    question VARCHAR(300) NOT NULL,
    reponse  TEXT NOT NULL,
    theme    VARCHAR(100)
);

CREATE TABLE utilisateur (
    id                  BIGSERIAL PRIMARY KEY,
    nom                 VARCHAR(100) NOT NULL,
    prenom              VARCHAR(100) NOT NULL,
    email               VARCHAR(200) NOT NULL UNIQUE,
    mot_de_passe_hache  VARCHAR(100) NOT NULL,
    langue_preferee     VARCHAR(5) NOT NULL DEFAULT 'fr',
    actif               BOOLEAN NOT NULL DEFAULT TRUE,
    -- données techniques de connexion, absentes du diagramme métier
    echecs_connexion    INT NOT NULL DEFAULT 0,
    bloque_jusqua       TIMESTAMP
);

CREATE TABLE etudiant (
    id           BIGINT PRIMARY KEY REFERENCES utilisateur (id),
    matricule    VARCHAR(30) NOT NULL UNIQUE,
    formation_id BIGINT REFERENCES formation (id)
);

CREATE TABLE administrateur (
    id       BIGINT PRIMARY KEY REFERENCES utilisateur (id),
    fonction VARCHAR(100)
);

CREATE INDEX idx_publication_etat_date ON publication (etat, date_publication DESC);
