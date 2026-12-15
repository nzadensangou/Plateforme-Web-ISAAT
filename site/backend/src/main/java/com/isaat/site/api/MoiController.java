package com.isaat.site.api;

import com.isaat.site.api.Dto.*;
import com.isaat.site.domain.*;
import com.isaat.site.repo.Depots.*;
import com.isaat.site.service.NotesClient;
import com.isaat.site.service.Stockage;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.util.List;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

/** Espace de l'utilisateur connecté. */
@RestController
@RequestMapping("/api/moi")
public class MoiController {
    public record Langue(@Pattern(regexp = "fr|en", message = "Langue non prise en charge.") String langue) {}
    public record ChangementMotDePasse(@NotBlank(message = "L'ancien mot de passe est obligatoire.") String ancien,
                                       @NotBlank @Size(min = 8, max = 100, message = "Le nouveau mot de passe doit faire au moins 8 caractères.") String nouveau) {}

    private final UtilisateurRepo utilisateurs;
    private final EmploiRepo emplois;
    private final PasswordEncoder encoder;
    private final NotesClient notes;
    private final Stockage stockage;

    public MoiController(UtilisateurRepo u, EmploiRepo e, PasswordEncoder enc, NotesClient n, Stockage s) {
        this.utilisateurs = u; this.emplois = e; this.encoder = enc; this.notes = n; this.stockage = s;
    }

    private Utilisateur courant(Authentication auth) {
        return utilisateurs.findById((Long) auth.getPrincipal())
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "NON_CONNECTE", "Connexion requise."));
    }

    private Etudiant etudiant(Authentication auth) {
        if (courant(auth) instanceof Etudiant e) return e;
        throw new ApiException(HttpStatus.FORBIDDEN, "INTERDIT", "Cette page est réservée aux étudiants.");
    }

    @GetMapping
    Profil profil(Authentication auth) {
        return Profil.de(courant(auth));
    }

    @PutMapping("/langue")
    @Transactional
    Profil langue(Authentication auth, @Valid @RequestBody Langue l) {
        Utilisateur u = courant(auth);
        u.languePreferee = l.langue();
        return Profil.de(u);
    }

    @PutMapping("/mot-de-passe")
    @Transactional
    ResponseEntity<Void> motDePasse(Authentication auth, @Valid @RequestBody ChangementMotDePasse c) {
        Utilisateur u = courant(auth);
        if (!encoder.matches(c.ancien(), u.motDePasseHache))
            throw new ApiException(HttpStatus.BAD_REQUEST, "ANCIEN_INCORRECT", "L'ancien mot de passe est incorrect.");
        u.motDePasseHache = encoder.encode(c.nouveau());
        return ResponseEntity.noContent().build();
    }

    /** Les notes viennent du système externe, avec le matricule du compte connecté. */
    @GetMapping("/notes")
    List<NotesClient.Note> notes(Authentication auth) {
        Etudiant e = etudiant(auth);
        try {
            return notes.notesDe(e.matricule);
        } catch (NotesClient.MatriculeInconnu ex) {
            throw new ApiException(HttpStatus.NOT_FOUND, "MATRICULE_INCONNU",
                    "Votre matricule est inconnu du système de notes. Contactez l'administration.");
        } catch (NotesClient.Indisponible ex) {
            throw new ApiException(HttpStatus.SERVICE_UNAVAILABLE, "NOTES_INDISPONIBLES",
                    "Notes momentanément indisponibles.");
        }
    }

    @GetMapping("/emploi-du-temps")
    EmploiInfo emploi(Authentication auth) {
        return emploiDe(etudiant(auth));
    }

    @GetMapping("/emploi-du-temps/pdf")
    ResponseEntity<Resource> pdf(Authentication auth) {
        Etudiant e = etudiant(auth);
        EmploiDuTemps edt = trouver(e);
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"emploi-du-temps.pdf\"")
                .body(new FileSystemResource(stockage.chemin(edt.fichierPdf)));
    }

    private EmploiInfo emploiDe(Etudiant e) {
        EmploiDuTemps edt = trouver(e);
        return new EmploiInfo(e.formation.nom, edt.dateMiseAJour);
    }

    private EmploiDuTemps trouver(Etudiant e) {
        if (e.formation == null)
            throw new ApiException(HttpStatus.NOT_FOUND, "SANS_FORMATION",
                    "Vous n'êtes rattaché à aucune formation. Contactez l'administration.");
        return emplois.findByFormationId(e.formation.id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "SANS_PDF", "Emploi du temps pas encore publié."));
    }
}
