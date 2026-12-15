CREATE TABLE departement (
    id UUID PRIMARY KEY,
    code VARCHAR(30) NOT NULL UNIQUE,
    nom VARCHAR(150) NOT NULL,
    description TEXT
);

CREATE TABLE filiere (
    id UUID PRIMARY KEY,
    code VARCHAR(30) NOT NULL UNIQUE,
    nom VARCHAR(150) NOT NULL,
    niveau VARCHAR(50) NOT NULL,
    departement_id UUID NOT NULL REFERENCES departement(id),
    description TEXT,
    objectifs TEXT,
    debouches TEXT,
    duree VARCHAR(50)
);

CREATE INDEX filiere_departement_idx ON filiere (departement_id);

CREATE TABLE matiere (
    id UUID PRIMARY KEY,
    code VARCHAR(30) NOT NULL UNIQUE,
    nom VARCHAR(150) NOT NULL,
    coefficient NUMERIC(4,2) NOT NULL DEFAULT 1,
    semestre VARCHAR(30),
    filiere_id UUID NOT NULL REFERENCES filiere(id),
    archivee BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE INDEX matiere_filiere_idx ON matiere (filiere_id);

CREATE TABLE salle (
    id UUID PRIMARY KEY,
    code VARCHAR(30) NOT NULL UNIQUE,
    nom VARCHAR(100) NOT NULL,
    capacite INTEGER,
    batiment VARCHAR(100)
);

CREATE TABLE personnel_profile (
    id UUID PRIMARY KEY,
    user_account_id UUID NOT NULL UNIQUE REFERENCES user_account(id) ON DELETE CASCADE,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    email VARCHAR(180),
    departement_id UUID REFERENCES departement(id)
);

CREATE INDEX personnel_profile_departement_idx ON personnel_profile (departement_id);

CREATE TABLE etudiant (
    id UUID PRIMARY KEY,
    user_account_id UUID NOT NULL UNIQUE REFERENCES user_account(id) ON DELETE CASCADE,
    matricule VARCHAR(30) NOT NULL UNIQUE,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    filiere_id UUID NOT NULL REFERENCES filiere(id),
    niveau VARCHAR(30) NOT NULL,
    email VARCHAR(180),
    email_confirme BOOLEAN NOT NULL DEFAULT FALSE,
    annonces_urgentes_par_email BOOLEAN NOT NULL DEFAULT FALSE,
    actif BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE INDEX etudiant_filiere_idx ON etudiant (filiere_id);
CREATE INDEX etudiant_nom_idx ON etudiant (nom, prenom);

CREATE TABLE affectation (
    id UUID PRIMARY KEY,
    enseignant_user_id UUID NOT NULL REFERENCES user_account(id),
    matiere_id UUID NOT NULL REFERENCES matiere(id),
    filiere_id UUID NOT NULL REFERENCES filiere(id),
    niveau VARCHAR(30) NOT NULL,
    annee_academique VARCHAR(20) NOT NULL,
    date_debut DATE,
    date_fin DATE,
    CONSTRAINT affectation_unique UNIQUE (enseignant_user_id, matiere_id, filiere_id, niveau, annee_academique)
);

CREATE INDEX affectation_enseignant_idx ON affectation (enseignant_user_id);
CREATE INDEX affectation_matiere_idx ON affectation (matiere_id);

CREATE TABLE ancien_etudiant (
    id UUID PRIMARY KEY,
    matricule VARCHAR(30),
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    filiere_id UUID REFERENCES filiere(id),
    annee_sortie INTEGER,
    email VARCHAR(180)
);

CREATE INDEX ancien_etudiant_nom_idx ON ancien_etudiant (nom, prenom);
CREATE UNIQUE INDEX ancien_etudiant_matricule_idx ON ancien_etudiant (matricule) WHERE matricule IS NOT NULL;
