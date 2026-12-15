CREATE TABLE IF NOT EXISTS page_contenu (
    id UUID PRIMARY KEY,
    slug VARCHAR(80) NOT NULL UNIQUE,
    titre_fr VARCHAR(200) NOT NULL,
    titre_en VARCHAR(200),
    contenu_fr TEXT NOT NULL,
    contenu_en TEXT,
    statut VARCHAR(20) NOT NULL DEFAULT 'BROUILLON' CHECK (statut IN ('BROUILLON', 'PUBLIE')),
    publie_le TIMESTAMPTZ,
    maj_le TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    maj_par VARCHAR(120)
);

CREATE TABLE IF NOT EXISTS page_contenu_revision (
    id UUID PRIMARY KEY,
    page_id UUID NOT NULL REFERENCES page_contenu(id) ON DELETE CASCADE,
    titre_fr VARCHAR(200) NOT NULL,
    titre_en VARCHAR(200),
    contenu_fr TEXT NOT NULL,
    contenu_en TEXT,
    statut VARCHAR(20) NOT NULL,
    note VARCHAR(255),
    cree_le TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    cree_par VARCHAR(120)
);
CREATE INDEX IF NOT EXISTS page_contenu_revision_page_idx ON page_contenu_revision (page_id, cree_le DESC);

CREATE TABLE IF NOT EXISTS document_telechargeable (
    id UUID PRIMARY KEY,
    titre_fr VARCHAR(200) NOT NULL,
    titre_en VARCHAR(200),
    categorie VARCHAR(80),
    nom_fichier VARCHAR(255) NOT NULL,
    nom_stocke VARCHAR(255) NOT NULL,
    content_type VARCHAR(120) NOT NULL,
    taille BIGINT NOT NULL,
    statut VARCHAR(20) NOT NULL DEFAULT 'BROUILLON' CHECK (statut IN ('BROUILLON', 'PUBLIE')),
    publie_le TIMESTAMPTZ,
    cree_le TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    cree_par VARCHAR(120)
);

INSERT INTO page_contenu (id, slug, titre_fr, titre_en, contenu_fr, contenu_en, statut, publie_le, maj_par)
VALUES
('70000000-0000-0000-0000-000000000001', 'ecole',
 'L''école ISAAT',
 'The ISAAT school',
 'L''Institut Supérieur des Sciences Appliquées et des Technologies (ISAAT) forme des talents capables de transformer les connaissances scientifiques en solutions concrètes.

## Mission
Offrir une formation professionnalisante, ancrée dans les sciences appliquées, l''innovation et les besoins du tissu économique.

## Organisation
L''ISAAT est organisée en départements et filières portés par un corps enseignant et administratif engagé. Les informations détaillées (départements, contacts, horaires) sont publiées par l''administration.',
 'The Higher Institute of Applied Sciences and Technologies (ISAAT) trains talents able to turn scientific knowledge into practical solutions.

## Mission
Provide professional training rooted in applied sciences, innovation, and the needs of the economy.

## Organization
ISAAT is organized into departments and programs supported by committed teaching and administrative staff. Detailed information (departments, contacts, hours) is published by the administration.',
 'PUBLIE', NOW(), 'system'),
('70000000-0000-0000-0000-000000000002', 'contact',
 'Contact',
 'Contact',
 'Pour toute demande d''information, utilisez le formulaire de contact ou présentez-vous à la scolarité de l''ISAAT à Yaoundé. La réponse est faite par email ou par téléphone.',
 'For any information request, use the contact form or visit the ISAAT student office in Yaoundé. Replies are provided by email or phone.',
 'PUBLIE', NOW(), 'system')
ON CONFLICT (slug) DO NOTHING;
