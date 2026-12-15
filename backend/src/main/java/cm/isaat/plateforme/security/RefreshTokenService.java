package cm.isaat.plateforme.security;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Instant;
import java.util.Base64;
import java.util.HexFormat;
import java.util.UUID;

@Service
public class RefreshTokenService {
    private final RefreshTokenRepository tokens;
    private final SecureRandom secureRandom = new SecureRandom();
    private final long validityDays;

    public RefreshTokenService(
            RefreshTokenRepository tokens,
            @Value("${security.jwt.refresh-token-days}") long validityDays
    ) {
        this.tokens = tokens;
        this.validityDays = validityDays;
    }

    @Transactional
    public IssuedRefreshToken issue(String username) {
        byte[] random = new byte[32];
        secureRandom.nextBytes(random);
        String rawToken = Base64.getUrlEncoder().withoutPadding().encodeToString(random);
        Instant expiresAt = Instant.now().plusSeconds(validityDays * 24 * 60 * 60);
        tokens.save(new RefreshToken(UUID.randomUUID(), username, hash(rawToken), expiresAt));
        return new IssuedRefreshToken(rawToken, expiresAt);
    }

    @Transactional
    public String consume(String rawToken) {
        RefreshToken token = tokens.findForUpdateByTokenHash(hash(rawToken))
                .filter(refreshToken -> refreshToken.isUsableAt(Instant.now()))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Jeton invalide ou expiré"));
        token.revoke();
        return token.getUsername();
    }

    @Transactional
    public void revokeAll(String username) {
        tokens.revokeAllByUsername(username);
    }

    static String hash(String rawToken) {
        try {
            byte[] digest = MessageDigest.getInstance("SHA-256")
                    .digest(rawToken.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(digest);
        } catch (NoSuchAlgorithmException exception) {
            throw new IllegalStateException("SHA-256 is required by the Java runtime", exception);
        }
    }

    public record IssuedRefreshToken(String value, Instant expiresAt) {
    }
}
