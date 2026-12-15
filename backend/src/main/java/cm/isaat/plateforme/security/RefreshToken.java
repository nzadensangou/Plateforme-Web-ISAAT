package cm.isaat.plateforme.security;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "refresh_token")
public class RefreshToken {
    @Id
    private UUID id;

    @Column(nullable = false, length = 120)
    private String username;

    @Column(name = "token_hash", nullable = false, unique = true, length = 64)
    private String tokenHash;

    @Column(name = "expires_at", nullable = false)
    private Instant expiresAt;

    @Column(nullable = false)
    private boolean revoked;

    protected RefreshToken() {
    }

    RefreshToken(UUID id, String username, String tokenHash, Instant expiresAt) {
        this.id = id;
        this.username = username;
        this.tokenHash = tokenHash;
        this.expiresAt = expiresAt;
    }

    public String getUsername() {
        return username;
    }

    public boolean isUsableAt(Instant now) {
        return !revoked && expiresAt.isAfter(now);
    }

    public void revoke() {
        revoked = true;
    }
}
