package cm.isaat.plateforme.security;

import cm.isaat.plateforme.common.BadRequestException;
import cm.isaat.plateforme.domain.CompteToken;
import cm.isaat.plateforme.domain.CompteTokenRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Base64;
import java.util.HexFormat;
import java.util.UUID;

@Service
public class AccountTokenService {
    private final CompteTokenRepository tokens;
    private final SecureRandom secureRandom = new SecureRandom();

    public AccountTokenService(CompteTokenRepository tokens) {
        this.tokens = tokens;
    }

    @Transactional
    public IssuedToken issue(String username, CompteToken.Type type, long ttlHours) {
        byte[] random = new byte[32];
        secureRandom.nextBytes(random);
        String raw = Base64.getUrlEncoder().withoutPadding().encodeToString(random);
        Instant expiresAt = Instant.now().plus(ttlHours, ChronoUnit.HOURS);
        tokens.save(new CompteToken(UUID.randomUUID(), username, hash(raw), type, expiresAt));
        return new IssuedToken(raw, expiresAt);
    }

    @Transactional
    public CompteToken consume(String rawToken, CompteToken.Type expectedType) {
        CompteToken token = tokens.findByTokenHash(hash(rawToken))
                .orElseThrow(() -> new BadRequestException("Lien invalide ou expiré"));
        if (!token.isUsable(expectedType, Instant.now())) {
            throw new BadRequestException("Lien invalide ou expiré");
        }
        token.markUsed(Instant.now());
        return token;
    }

    public static String hash(String rawToken) {
        try {
            byte[] digest = MessageDigest.getInstance("SHA-256").digest(rawToken.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(digest);
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException("SHA-256 indisponible", e);
        }
    }

    public record IssuedToken(String value, Instant expiresAt) {}
}
