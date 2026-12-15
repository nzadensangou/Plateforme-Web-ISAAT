package cm.isaat.plateforme.security;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "user_account")
public class UserAccount {
    public enum StatutCompte { ACTIF, SUSPENDU }

    @Id
    private UUID id;

    @Column(nullable = false, unique = true, length = 120)
    private String username;

    @Column(name = "password_hash", nullable = false, length = 100)
    private String passwordHash;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private AppRole role;

    @Column(nullable = false)
    private boolean enabled;

    @Column(name = "must_change_password", nullable = false)
    private boolean mustChangePassword;

    @Column(name = "failed_login_attempts", nullable = false)
    private int failedLoginAttempts;

    @Column(name = "locked_until")
    private Instant lockedUntil;

    @Enumerated(EnumType.STRING)
    @Column(name = "statut_compte", nullable = false, length = 20)
    private StatutCompte statutCompte = StatutCompte.ACTIF;

    @Column(name = "motif_suspension", columnDefinition = "text")
    private String motifSuspension;

    @Column(name = "provisional_password_issued_at")
    private Instant provisionalPasswordIssuedAt;

    @Column(name = "provisional_password_expires_at")
    private Instant provisionalPasswordExpiresAt;

    protected UserAccount() {
    }

    public UserAccount(
            UUID id,
            String username,
            String passwordHash,
            AppRole role,
            boolean enabled,
            boolean mustChangePassword
    ) {
        this.id = id;
        this.username = username;
        this.passwordHash = passwordHash;
        this.role = role;
        this.enabled = enabled;
        this.mustChangePassword = mustChangePassword;
    }

    public UUID getId() { return id; }
    public String getUsername() { return username; }
    public String getPasswordHash() { return passwordHash; }
    public AppRole getRole() { return role; }
    public boolean isEnabled() { return enabled; }
    public boolean mustChangePassword() { return mustChangePassword; }

    public boolean isLoginAllowed(Instant now) {
        if (!enabled) return false;
        if (mustChangePassword && provisionalPasswordExpiresAt != null && provisionalPasswordExpiresAt.isBefore(now)) {
            return false;
        }
        return lockedUntil == null || !lockedUntil.isAfter(now);
    }

    public void recordFailedLogin(Instant now) {
        if (lockedUntil != null && lockedUntil.isAfter(now)) {
            return;
        }
        if (lockedUntil != null) {
            failedLoginAttempts = 0;
            lockedUntil = null;
        }
        failedLoginAttempts++;
        if (failedLoginAttempts >= 5) {
            lockedUntil = now.plusSeconds(15 * 60);
        }
    }

    public void recordSuccessfulLogin() {
        failedLoginAttempts = 0;
        lockedUntil = null;
    }

    public void changePassword(String encodedPassword) {
        this.passwordHash = encodedPassword;
        this.mustChangePassword = false;
        this.provisionalPasswordIssuedAt = null;
        this.provisionalPasswordExpiresAt = null;
    }

    public void resetTemporaryPassword(String encodedPassword) {
        resetTemporaryPassword(encodedPassword, Instant.now().plusSeconds(7L * 24 * 60 * 60));
    }

    public void resetTemporaryPassword(String encodedPassword, Instant expiresAt) {
        this.passwordHash = encodedPassword;
        this.mustChangePassword = true;
        this.failedLoginAttempts = 0;
        this.lockedUntil = null;
        this.provisionalPasswordIssuedAt = Instant.now();
        this.provisionalPasswordExpiresAt = expiresAt;
    }

    public void suspend(String motif) {
        this.statutCompte = StatutCompte.SUSPENDU;
        this.motifSuspension = motif;
        this.enabled = false;
        this.failedLoginAttempts = 0;
        this.lockedUntil = null;
    }

    public void reactivate() {
        this.statutCompte = StatutCompte.ACTIF;
        this.motifSuspension = null;
        this.enabled = true;
        this.failedLoginAttempts = 0;
        this.lockedUntil = null;
    }

    public StatutCompte getStatutCompte() { return statutCompte; }
    public String getMotifSuspension() { return motifSuspension; }
    public boolean isSuspended() { return statutCompte == StatutCompte.SUSPENDU; }
    public Instant getProvisionalPasswordExpiresAt() { return provisionalPasswordExpiresAt; }
}
