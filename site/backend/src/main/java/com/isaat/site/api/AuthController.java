package com.isaat.site.api;

import com.isaat.site.api.Dto.Profil;
import com.isaat.site.repo.Depots.UtilisateurRepo;
import com.isaat.site.service.JetonMotDePasseService;
import com.isaat.site.security.JwtService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    public record Connexion(@NotBlank(message = "L'email est obligatoire.") String email,
                            @NotBlank(message = "Le mot de passe est obligatoire.") String motDePasse) {}
    public record DemandeReinitialisation(@NotBlank @Email String email) {}
    public record NouveauMotDePasse(@NotBlank String token,
                                    @NotBlank @Size(min = 8, max = 100) String nouveau) {}
    public record ReponseReinitialisation(String message) {}

    private final UtilisateurRepo utilisateurs;
    private final PasswordEncoder encoder;
    private final JwtService jwt;
    private final JetonMotDePasseService jetons;

    public AuthController(UtilisateurRepo u, PasswordEncoder e, JwtService j, JetonMotDePasseService r) {
        this.utilisateurs = u; this.encoder = e; this.jwt = j; this.jetons = r;
    }

    @PostMapping("/connexion")
    @Transactional(readOnly = true)
    ResponseEntity<Profil> connexion(@Valid @RequestBody Connexion c) {
        var u = utilisateurs.findByEmailIgnoreCase(c.email().trim()).orElse(null);
        // même message que l'email soit connu ou non
        if (u == null || !encoder.matches(c.motDePasse(), u.motDePasseHache))
            throw new ApiException(HttpStatus.UNAUTHORIZED, "IDENTIFIANTS_INCORRECTS", "Email ou mot de passe incorrect.");
        if (!u.actif)
            throw new ApiException(HttpStatus.FORBIDDEN, "COMPTE_DESACTIVE", "Ce compte est désactivé. Contactez l'administration.");
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, jwt.cookie(jwt.creer(u.id, u.role())).toString())
                .body(Profil.de(u));
    }

    @PostMapping("/deconnexion")
    ResponseEntity<Void> deconnexion() {
        return ResponseEntity.noContent().header(HttpHeaders.SET_COOKIE, jwt.cookieVide().toString()).build();
    }

    @PostMapping("/reinitialisation")
    ResponseEntity<ReponseReinitialisation> demanderReinitialisation(@Valid @RequestBody DemandeReinitialisation d) {
        jetons.demanderReinitialisation(d.email());
        return ResponseEntity.accepted().body(new ReponseReinitialisation(
                "Si un compte actif est associé à cette adresse, un lien de réinitialisation a été envoyé."));
    }

    @PostMapping("/reinitialisation/consommer")
    ResponseEntity<Void> consommerReinitialisation(@Valid @RequestBody NouveauMotDePasse n) {
        jetons.definirNouveauMotDePasse(n.token(), n.nouveau());
        return ResponseEntity.noContent().build();
    }
}
