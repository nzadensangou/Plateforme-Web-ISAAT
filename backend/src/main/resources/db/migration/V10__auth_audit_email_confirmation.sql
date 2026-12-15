ALTER TABLE user_account ADD COLUMN IF NOT EXISTS provisional_password_expires_at TIMESTAMPTZ;
ALTER TABLE user_account ADD COLUMN IF NOT EXISTS provisional_password_issued_at TIMESTAMPTZ;

ALTER TABLE compte_token DROP CONSTRAINT IF EXISTS compte_token_type_check;
ALTER TABLE compte_token ADD CONSTRAINT compte_token_type_check
    CHECK (type IN ('ACTIVATION', 'RESET', 'CONFIRM_EMAIL'));

CREATE INDEX IF NOT EXISTS audit_log_occurred_at_idx ON audit_log (occurred_at DESC);
CREATE INDEX IF NOT EXISTS audit_log_actor_idx ON audit_log (actor_username);
CREATE INDEX IF NOT EXISTS audit_log_action_idx ON audit_log (action);
CREATE INDEX IF NOT EXISTS audit_log_target_idx ON audit_log (target_type, target_id);
