package cm.isaat.plateforme.security;

import org.junit.jupiter.api.Test;

import java.time.Instant;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;

class AppRoleTest {
    @Test
    void definesOnlyTheAuthenticatedRolesInTheSpecification() {
        assertThat(Set.of(AppRole.values())).containsExactlyInAnyOrder(
                AppRole.ETUDIANT,
                AppRole.ENSEIGNANT,
                AppRole.ADMINISTRATION,
                AppRole.ADMIN_SYS,
                AppRole.ALUMNI,
                AppRole.ENTREPRISE
        );
    }

    @Test
    void locksAnAccountForFifteenMinutesAfterFiveFailedLogins() {
        UserAccount account = new UserAccount(
                java.util.UUID.randomUUID(), "student-1", "hash", AppRole.ETUDIANT, true, true
        );
        Instant now = Instant.parse("2026-12-14T12:00:00Z");

        for (int attempt = 0; attempt < 5; attempt++) {
            account.recordFailedLogin(now);
        }

        assertThat(account.isLoginAllowed(now)).isFalse();
        assertThat(account.isLoginAllowed(now.plusSeconds(14 * 60))).isFalse();
        assertThat(account.isLoginAllowed(now.plusSeconds(15 * 60))).isTrue();
    }

    @Test
    void resetsFailedAttemptsAfterASuccessfulLogin() {
        UserAccount account = new UserAccount(
                java.util.UUID.randomUUID(), "student-1", "hash", AppRole.ETUDIANT, true, true
        );
        Instant now = Instant.parse("2026-12-14T12:00:00Z");
        account.recordFailedLogin(now);
        account.recordFailedLogin(now);

        account.recordSuccessfulLogin();
        for (int attempt = 0; attempt < 4; attempt++) {
            account.recordFailedLogin(now);
        }

        assertThat(account.isLoginAllowed(now)).isTrue();
    }
}
