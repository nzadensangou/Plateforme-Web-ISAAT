package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "compte_token")
public class CompteToken {
    public enum Type { ACTIVATION, RESET, CONFIRM_EMAIL }

    @Id private UUID id;
    @Column(nullable = false, length = 120) private String username;
    @Column(name = "token_hash", nullable = false, unique = true, length = 64) private String tokenHash;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 20) private Type type;
    @Column(name = "expires_at", nullable = false) private Instant expiresAt;
    @Column(name = "used_at") private Instant usedAt;

    protected CompteToken() {}
    public CompteToken(UUID id, String username, String tokenHash, Type type, Instant expiresAt) {
        this.id=id; this.username=username; this.tokenHash=tokenHash; this.type=type; this.expiresAt=expiresAt;
    }
    public boolean isUsable(Type expected, Instant now) {
        return type == expected && usedAt == null && expiresAt.isAfter(now);
    }
    public void markUsed(Instant now) { this.usedAt = now; }
    public UUID getId(){return id;} public String getUsername(){return username;} public String getTokenHash(){return tokenHash;}
    public Type getType(){return type;} public Instant getExpiresAt(){return expiresAt;} public Instant getUsedAt(){return usedAt;}
}
