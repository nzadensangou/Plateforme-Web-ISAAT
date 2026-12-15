package cm.isaat.plateforme.security;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.List;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {
    private final AuthenticationManager authenticationManager;
    private final JwtEncoder jwtEncoder;
    private final UserAccountRepository users;
    private final PasswordEncoder passwordEncoder;
    private final RefreshTokenService refreshTokens;
    private final SecurityAuditEvents audit;
    private final String issuer;
    private final long accessTokenMinutes;

    public AuthController(
            AuthenticationManager authenticationManager,
            JwtEncoder jwtEncoder,
            UserAccountRepository users,
            PasswordEncoder passwordEncoder,
            RefreshTokenService refreshTokens,
            SecurityAuditEvents audit,
            @Value("${security.jwt.issuer}") String issuer,
            @Value("${security.jwt.access-token-minutes}") long accessTokenMinutes
    ) {
        this.authenticationManager = authenticationManager;
        this.jwtEncoder = jwtEncoder;
        this.users = users;
        this.passwordEncoder = passwordEncoder;
        this.refreshTokens = refreshTokens;
        this.audit = audit;
        this.issuer = issuer;
        this.accessTokenMinutes = accessTokenMinutes;
    }

    @PostMapping("/login")
    public TokenResponse login(@Valid @RequestBody LoginRequest request, HttpServletRequest httpRequest) {
        Authentication authentication;
        try {
            authentication = authenticationManager.authenticate(
                    UsernamePasswordAuthenticationToken.unauthenticated(request.username(), request.password())
            );
        } catch (AuthenticationException exception) {
            users.findByUsername(request.username()).ifPresent(account -> {
                account.recordFailedLogin(Instant.now());
                users.save(account);
            });
            audit.loginFailure(request.username(), httpRequest, "BAD_CREDENTIALS");
            if (exception instanceof DisabledException) {
                throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Compte suspendu ou mot de passe provisoire expiré. Contactez l'ISAAT.");
            }
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Identifiants invalides");
        }
        UserAccount account = findAccount(authentication.getName());
        account.recordSuccessfulLogin();
        users.save(account);
        audit.loginSuccess(account.getUsername(), account.getRole().name(), httpRequest);
        return issueToken(authentication.getName(), account);
    }

    @PostMapping("/change-password")
    public TokenResponse changePassword(
            @AuthenticationPrincipal Jwt jwt,
            @Valid @RequestBody PasswordChangeRequest request,
            HttpServletRequest httpRequest
    ) {
        UserAccount account = findAccount(jwt.getSubject());
        if (!account.mustChangePassword()
                && (request.currentPassword() == null
                || !passwordEncoder.matches(request.currentPassword(), account.getPasswordHash()))) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Mot de passe actuel invalide");
        }
        account.changePassword(passwordEncoder.encode(request.newPassword()));
        users.save(account);
        refreshTokens.revokeAll(account.getUsername());
        audit.passwordChanged(account.getUsername(), httpRequest);
        return issueToken(account.getUsername(), account);
    }

    @PostMapping("/refresh")
    public TokenResponse refresh(@Valid @RequestBody RefreshRequest request) {
        String username = refreshTokens.consume(request.refreshToken());
        UserAccount account = findAccount(username);
        if (!account.isLoginAllowed(Instant.now())) {
            refreshTokens.revokeAll(account.getUsername());
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Compte suspendu ou mot de passe provisoire expiré. Contactez l'ISAAT.");
        }
        return issueToken(username, account);
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(@AuthenticationPrincipal Jwt jwt, HttpServletRequest httpRequest) {
        refreshTokens.revokeAll(jwt.getSubject());
        audit.logout(jwt.getSubject(), httpRequest);
        return ResponseEntity.noContent().build();
    }

    private UserAccount findAccount(String username) {
        return users.findByUsername(username)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));
    }

    private TokenResponse issueToken(String username, UserAccount account) {
        Instant now = Instant.now();
        List<String> roles = List.of(account.getRole().name());
        JwtClaimsSet claims = JwtClaimsSet.builder()
                .issuer(issuer)
                .subject(username)
                .issuedAt(now)
                .expiresAt(now.plusSeconds(accessTokenMinutes * 60))
                .claim("roles", roles)
                .claim("mustChangePassword", account.mustChangePassword())
                .build();

        String token = jwtEncoder.encode(JwtEncoderParameters.from(
                JwsHeader.with(MacAlgorithm.HS256).build(),
                claims
        )).getTokenValue();
        RefreshTokenService.IssuedRefreshToken refresh = refreshTokens.issue(username);
        return new TokenResponse(
                token,
                refresh.value(),
                "Bearer",
                accessTokenMinutes * 60,
                refresh.expiresAt(),
                roles,
                account.mustChangePassword()
        );
    }

    public record LoginRequest(@NotBlank String username, @NotBlank String password) {
    }

    public record RefreshRequest(@NotBlank String refreshToken) {
    }

    public record TokenResponse(
            String accessToken,
            String refreshToken,
            String tokenType,
            long expiresIn,
            Instant refreshTokenExpiresAt,
            List<String> roles,
            boolean mustChangePassword
    ) {
    }
}
