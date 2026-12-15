CREATE TABLE contact_message (
    id UUID PRIMARY KEY,
    nom VARCHAR(120) NOT NULL,
    email VARCHAR(180) NOT NULL,
    sujet VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    statut VARCHAR(30) NOT NULL DEFAULT 'NOUVEAU',
    note_interne TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
CREATE INDEX contact_message_statut_idx ON contact_message (statut);

CREATE TABLE annonce (
    id UUID PRIMARY KEY,
    titre_fr VARCHAR(200) NOT NULL,
    titre_en VARCHAR(200),
    contenu_fr TEXT NOT NULL,
    contenu_en TEXT,
    audience VARCHAR(50) NOT NULL DEFAULT 'PUBLIC',
    urgent BOOLEAN NOT NULL DEFAULT FALSE,
    statut VARCHAR(30) NOT NULL DEFAULT 'BROUILLON',
    publie_le TIMESTAMP WITH TIME ZONE,
    auteur_username VARCHAR(120),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
CREATE INDEX annonce_statut_idx ON annonce (statut, publie_le DESC);

CREATE TABLE concours (
    id UUID PRIMARY KEY,
    annee INTEGER NOT NULL,
    filiere_id UUID REFERENCES filiere(id),
    titre_fr VARCHAR(200) NOT NULL,
    titre_en VARCHAR(200),
    description_fr TEXT,
    description_en TEXT,
    date_limite DATE,
    date_concours DATE,
    centres TEXT,
    frais_inscription NUMERIC(12,2),
    dossier_requis TEXT,
    statut VARCHAR(30) NOT NULL DEFAULT 'BROUILLON',
    publie_le TIMESTAMP WITH TIME ZONE
);
CREATE INDEX concours_annee_idx ON concours (annee DESC);

CREATE TABLE resultat_concours (
    id UUID PRIMARY KEY,
    concours_id UUID NOT NULL REFERENCES concours(id) ON DELETE CASCADE,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    filiere_id UUID REFERENCES filiere(id),
    statut VARCHAR(30) NOT NULL,
    publie_le TIMESTAMP WITH TIME ZONE
);
CREATE INDEX resultat_concours_concours_idx ON resultat_concours (concours_id);
CREATE INDEX resultat_concours_nom_idx ON resultat_concours (nom, prenom);

CREATE TABLE faq_item (
    id UUID PRIMARY KEY,
    question_fr VARCHAR(300) NOT NULL,
    question_en VARCHAR(300),
    reponse_fr TEXT NOT NULL,
    reponse_en TEXT,
    categorie VARCHAR(80),
    ordre_affichage INTEGER NOT NULL DEFAULT 0,
    publie BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE contenu_page (
    id UUID PRIMARY KEY,
    cle VARCHAR(80) NOT NULL,
    langue VARCHAR(5) NOT NULL,
    titre VARCHAR(200) NOT NULL,
    contenu TEXT NOT NULL,
    statut VARCHAR(30) NOT NULL DEFAULT 'BROUILLON',
    version INTEGER NOT NULL DEFAULT 1,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_by VARCHAR(120)
);
CREATE INDEX contenu_page_cle_idx ON contenu_page (cle, langue, statut);
