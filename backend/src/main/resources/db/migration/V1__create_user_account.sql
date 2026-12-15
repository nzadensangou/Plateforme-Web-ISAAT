CREATE TABLE user_account (
    id UUID PRIMARY KEY,
    username VARCHAR(120) NOT NULL UNIQUE,
    password_hash VARCHAR(100) NOT NULL,
    role VARCHAR(30) NOT NULL CHECK (
        role IN ('ETUDIANT', 'ENSEIGNANT', 'ADMINISTRATION', 'ADMIN_SYS', 'ALUMNI', 'ENTREPRISE')
    ),
    enabled BOOLEAN NOT NULL DEFAULT TRUE,
    must_change_password BOOLEAN NOT NULL DEFAULT TRUE,
    failed_login_attempts INTEGER NOT NULL DEFAULT 0,
    locked_until TIMESTAMP WITH TIME ZONE
);

CREATE UNIQUE INDEX one_system_administrator
    ON user_account (role)
    WHERE role = 'ADMIN_SYS';

CREATE TABLE refresh_token (
    id UUID PRIMARY KEY,
    username VARCHAR(120) NOT NULL,
    token_hash VARCHAR(64) NOT NULL UNIQUE,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    revoked BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE INDEX refresh_token_username_idx ON refresh_token (username);
