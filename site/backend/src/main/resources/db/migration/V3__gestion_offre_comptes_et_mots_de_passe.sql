CREATE TABLE jeton_reinitialisation (
    id             BIGSERIAL PRIMARY KEY,
    utilisateur_id BIGINT NOT NULL REFERENCES utilisateur (id) ON DELETE CASCADE,
    empreinte      VARCHAR(64) NOT NULL UNIQUE,
    expire_a       TIMESTAMP NOT NULL,
    cree_a         TIMESTAMP NOT NULL
);

CREATE INDEX idx_jeton_reinitialisation_utilisateur
    ON jeton_reinitialisation (utilisateur_id);

CREATE UNIQUE INDEX uq_utilisateur_email_insensible
    ON utilisateur (lower(email));

CREATE UNIQUE INDEX uq_etudiant_matricule_insensible
    ON etudiant (lower(matricule));
