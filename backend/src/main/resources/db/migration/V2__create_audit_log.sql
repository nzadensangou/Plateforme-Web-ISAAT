CREATE TABLE audit_log (
    id UUID PRIMARY KEY,
    occurred_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    actor_username VARCHAR(120),
    actor_role VARCHAR(30),
    action VARCHAR(80) NOT NULL,
    target_type VARCHAR(80),
    target_id VARCHAR(120),
    outcome VARCHAR(30) NOT NULL,
    details TEXT,
    ip_address VARCHAR(64)
);

CREATE INDEX audit_log_occurred_at_idx ON audit_log (occurred_at DESC);
CREATE INDEX audit_log_actor_idx ON audit_log (actor_username);
CREATE INDEX audit_log_action_idx ON audit_log (action);
