alter table annonce add column if not exists maj_le timestamp not null default now();
alter table annonce add column if not exists maj_par varchar(120);

create table if not exists annonce_revision (
    id uuid primary key,
    annonce_id uuid not null references annonce(id) on delete cascade,
    titre_fr varchar(200) not null,
    titre_en varchar(200),
    contenu_fr text not null,
    contenu_en text,
    audience varchar(50) not null,
    urgent boolean not null default false,
    statut varchar(30) not null,
    note varchar(120),
    cree_le timestamp not null default now(),
    cree_par varchar(120)
);
create index if not exists idx_annonce_revision_annonce on annonce_revision(annonce_id, cree_le desc);

alter table faq_item add column if not exists maj_le timestamp not null default now();
alter table faq_item add column if not exists maj_par varchar(120);

create table if not exists faq_revision (
    id uuid primary key,
    faq_item_id uuid not null references faq_item(id) on delete cascade,
    question_fr varchar(300) not null,
    question_en varchar(300),
    reponse_fr text not null,
    reponse_en text,
    categorie varchar(80),
    publie boolean not null default true,
    note varchar(120),
    cree_le timestamp not null default now(),
    cree_par varchar(120)
);
create index if not exists idx_faq_revision_item on faq_revision(faq_item_id, cree_le desc);

insert into page_contenu (id, slug, titre_fr, titre_en, contenu_fr, contenu_en, statut, publie_le)
select '00000000-0000-0000-0000-000000000103', 'faq', 'Questions fréquentes', 'Frequently asked questions',
       'Retrouvez les réponses aux questions les plus courantes sur l''ISAAT, les admissions et la vie académique.',
       'Find answers to common questions about ISAAT, admissions and academic life.',
       'PUBLIE', now()
where not exists (select 1 from page_contenu where slug = 'faq');
