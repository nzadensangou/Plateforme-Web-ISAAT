package cm.isaat.plateforme.security;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.UUID;

@Configuration
public class BootstrapAdminConfiguration {
    private static final Logger logger = LoggerFactory.getLogger(BootstrapAdminConfiguration.class);

    @Bean
    ApplicationRunner bootstrapAdmin(
            UserAccountRepository users,
            PasswordEncoder passwordEncoder,
            @Value("${security.bootstrap-admin.username:}") String username,
            @Value("${security.bootstrap-admin.password:}") String password
    ) {
        return arguments -> {
            if (username.isBlank() && password.isBlank()) {
                logger.info("No bootstrap administrator configured");
                return;
            }
            if (username.isBlank() || password.isBlank()) {
                throw new IllegalStateException(
                        "Set both SECURITY_BOOTSTRAP_ADMIN_USERNAME and SECURITY_BOOTSTRAP_ADMIN_PASSWORD"
                );
            }
            if (users.count() > 0) {
                logger.info("Administrator bootstrap skipped because accounts already exist");
                return;
            }

            UserAccount administrator = new UserAccount(
                    UUID.randomUUID(),
                    username,
                    passwordEncoder.encode(password),
                    AppRole.ADMIN_SYS,
                    true,
                    true
            );
            administrator.resetTemporaryPassword(passwordEncoder.encode(password), java.time.Instant.now().plus(java.time.Duration.ofDays(7)));
            users.save(administrator);
            logger.warn("Bootstrap administrator created; change its temporary password at first sign-in");
        };
    }
}
