package com.isaat.site.security;

import com.isaat.site.Proprietes;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.Date;
import java.util.Optional;
import javax.crypto.SecretKey;
import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Service;

/** Émet et vérifie le jeton de session, conservé dans un cookie HttpOnly. */
@Service
public class JwtService {
    public static final String COOKIE = "isaat_session";
    private final SecretKey cle;
    private final Proprietes.Jwt reglages;

    public JwtService(Proprietes p) {
        this.reglages = p.jwt();
        byte[] octets = reglages.secret().getBytes(StandardCharsets.UTF_8);
        if (octets.length < 32) throw new IllegalStateException("isaat.jwt.secret doit faire au moins 32 caractères");
        this.cle = Keys.hmacShaKeyFor(octets);
    }

    public String creer(Long idUtilisateur, String role) {
        Instant now = Instant.now();
        return Jwts.builder()
                .subject(String.valueOf(idUtilisateur))
                .claim("role", role)
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plus(Duration.ofMinutes(reglages.dureeMinutes()))))
                .signWith(cle)
                .compact();
    }

    public Optional<Long> idUtilisateur(String jeton) {
        try {
            Claims c = Jwts.parser().verifyWith(cle).build().parseSignedClaims(jeton).getPayload();
            return Optional.of(Long.valueOf(c.getSubject()));
        } catch (JwtException | IllegalArgumentException e) {
            return Optional.empty();
        }
    }

    public ResponseCookie cookie(String jeton) {
        return base(jeton).maxAge(Duration.ofMinutes(reglages.dureeMinutes())).build();
    }

    public ResponseCookie cookieVide() {
        return base("").maxAge(Duration.ZERO).build();
    }

    private ResponseCookie.ResponseCookieBuilder base(String valeur) {
        return ResponseCookie.from(COOKIE, valeur)
                .httpOnly(true).secure(reglages.cookieSecure()).sameSite("Strict").path("/");
    }
}
