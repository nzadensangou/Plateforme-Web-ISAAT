package cm.isaat.plateforme.student;

import cm.isaat.plateforme.audit.AuditService;
import cm.isaat.plateforme.common.BadRequestException;
import cm.isaat.plateforme.domain.CompteToken;
import cm.isaat.plateforme.domain.Etudiant;
import cm.isaat.plateforme.domain.EtudiantRepository;
import cm.isaat.plateforme.mail.MailService;
import cm.isaat.plateforme.security.AccountTokenService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
public class StudentEmailController {
    private final EtudiantRepository etudiants;
    private final AccountTokenService tokens;
    private final MailService mail;
    private final AuditService audit;
    private final String frontendBaseUrl;

    public StudentEmailController(EtudiantRepository etudiants, AccountTokenService tokens, MailService mail,
                                  AuditService audit, @Value("${app.frontend-base-url:http://localhost:3000}") String frontendBaseUrl) {
        this.etudiants = etudiants; this.tokens = tokens; this.mail = mail; this.audit = audit; this.frontendBaseUrl = frontendBaseUrl;
    }

    @PostMapping("/api/v1/student/email/confirmation")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Transactional
    public void requestConfirmation(@AuthenticationPrincipal Jwt jwt, @Valid @RequestBody EmailRequest request) {
        Etudiant e = etudiants.findByUserAccountUsername(jwt.getSubject())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        String email = request.email() == null ? null : request.email().trim().toLowerCase();
        if (email == null || !email.contains("@")) throw new BadRequestException("Adresse email invalide");
        e.setEmail(email);
        AccountTokenService.IssuedToken token = tokens.issue(jwt.getSubject(), CompteToken.Type.CONFIRM_EMAIL, 48);
        String link = frontendBaseUrl + "/etudiant/profil?confirmEmailToken=" + token.value();
        mail.sendPlainText(email, "Confirmation de votre adresse email ISAAT",
                "Bonjour " + e.getPrenom() + ",\n\nConfirmez votre adresse email en ouvrant ce lien (valable 48 h) :\n"
                        + link + "\n\nSi vous n'êtes pas à l'origine de cette demande, ignorez ce message.");
        audit.record(jwt.getSubject(), "ETUDIANT", "EMAIL_CONFIRMATION_REQUEST", "ETUDIANT", e.getMatricule(), "SUCCESS", email, null);
    }

    @PostMapping("/api/v1/public/email/confirm")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Transactional
    public void confirm(@Valid @RequestBody TokenRequest request) {
        CompteToken token = tokens.consume(request.token(), CompteToken.Type.CONFIRM_EMAIL);
        Etudiant e = etudiants.findByUserAccountUsername(token.getUsername())
                .orElseThrow(() -> new BadRequestException("Compte introuvable"));
        e.confirmEmail();
        audit.record(token.getUsername(), "ETUDIANT", "EMAIL_CONFIRMED", "ETUDIANT", e.getMatricule(), "SUCCESS", e.getEmail(), null);
    }

    public record EmailRequest(@NotBlank String email) {}
    public record TokenRequest(@NotBlank String token) {}
}
