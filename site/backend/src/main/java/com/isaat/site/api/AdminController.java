package com.isaat.site.api;

import com.isaat.site.api.Dto.*;
import com.isaat.site.domain.*;
import com.isaat.site.repo.Depots.*;
import com.isaat.site.service.JetonMotDePasseService;
import com.isaat.site.service.Stockage;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;
import org.hibernate.exception.ConstraintViolationException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

/** Gestion des contenus, réservée au rôle ADMIN (voir SecurityConfig). */
@RestController
@RequestMapping("/api/admin")
public class AdminController {
    public record PublicationEntree(
            @NotBlank(message = "Le titre est obligatoire.") @Size(max = 200, message = "200 caractères au plus.") String titre,
            @NotBlank(message = "Le contenu est obligatoire.") String contenu,
            @NotNull(message = "Le type est obligatoire.") Publication.Type type,
            @NotNull(message = "L'état est obligatoire.") Publication.Etat etat) {}
    public record EtatEntree(@NotNull Publication.Etat etat) {}
    public record DepartementEntree(@NotBlank @Size(max = 150) String nom, String description) {}
    public record FormationEntree(
            @NotBlank @Size(max = 200) String nom,
            @NotBlank @Size(max = 50) String niveau,
            @NotBlank @Size(max = 50) String duree,
            @NotBlank @Size(max = 30) String langue,
            @NotBlank String programme,
            @NotBlank String conditionsAdmission,
            @NotBlank @Size(max = 100) String fraisScolarite,
            @NotNull Long departementId) {}
    public record EtudiantEntree(
            @NotBlank @Size(max = 100) String nom,
            @NotBlank @Size(max = 100) String prenom,
            @NotBlank @Email @Size(max = 200) String email,
            @NotBlank @Size(max = 30) String matricule,
            @NotNull Long formationId) {}
    public record ActifEntree(@NotNull Boolean actif) {}

    public record FaqEntree(
            @NotBlank(message = "La question est obligatoire.") @Size(max = 300, message = "300 caractères au plus.") String question,
            @NotBlank(message = "La réponse est obligatoire.") String reponse,
            @Size(max = 100, message = "100 caractères au plus.") String theme) {}

    private final PublicationRepo publications;
    private final FaqRepo faq;
    private final FormationRepo formations;
    private final EmploiRepo emplois;
    private final DepartementRepo departements;
    private final EtudiantRepo etudiants;
    private final UtilisateurRepo utilisateurs;
    private final Stockage stockage;
    private final PasswordEncoder encodeur;
    private final JetonMotDePasseService jetons;

    public AdminController(PublicationRepo p, FaqRepo f, FormationRepo fo, EmploiRepo e,
                           DepartementRepo d, EtudiantRepo et, UtilisateurRepo u, Stockage s,
                           PasswordEncoder enc, JetonMotDePasseService j) {
        this.publications = p;
        this.faq = f;
        this.formations = fo;
        this.emplois = e;
        this.departements = d;
        this.etudiants = et;
        this.utilisateurs = u;
        this.stockage = s;
        this.encodeur = enc;
        this.jetons = j;
    }

    private static ApiException introuvable() {
        return new ApiException(HttpStatus.NOT_FOUND, "INTROUVABLE", "Élément introuvable.");
    }

    private static ApiException conflitCompte(DataIntegrityViolationException erreur) {
        for (Throwable cause = erreur; cause != null; cause = cause.getCause()) {
            if (cause instanceof ConstraintViolationException violation) {
                if ("uq_utilisateur_email_insensible".equals(violation.getConstraintName()))
                    return new ApiException(HttpStatus.CONFLICT, "EMAIL_DEJA_UTILISE",
                            "Cette adresse email est déjà utilisée.");
                if ("uq_etudiant_matricule_insensible".equals(violation.getConstraintName()))
                    return new ApiException(HttpStatus.CONFLICT, "MATRICULE_DEJA_UTILISE",
                            "Ce matricule est déjà utilisé.");
            }
        }
        return null;
    }

    // ---- publications ----
    @GetMapping("/publications")
    List<PublicationDto> publications() {
        return publications.findAllByOrderByIdDesc().stream().map(p ->
                new PublicationDto(p.id, p.titre, p.contenu, p.type.name(), p.etat.name(), p.datePublication)).toList();
    }

    @PostMapping("/publications")
    @Transactional
    ResponseEntity<PublicationDto> creer(@Valid @RequestBody PublicationEntree e) {
        Publication p = new Publication();
        appliquer(p, e);
        return ResponseEntity.status(HttpStatus.CREATED).body(vue(publications.save(p)));
    }

    @PutMapping("/publications/{id}")
    @Transactional
    PublicationDto modifier(@PathVariable Long id, @Valid @RequestBody PublicationEntree e) {
        Publication p = publications.findById(id).orElseThrow(AdminController::introuvable);
        appliquer(p, e);
        return vue(p);
    }

    @PatchMapping("/publications/{id}/etat")
    @Transactional
    PublicationDto etat(@PathVariable Long id, @Valid @RequestBody EtatEntree e) {
        Publication p = publications.findById(id).orElseThrow(AdminController::introuvable);
        changerEtat(p, e.etat());
        return vue(p);
    }

    @DeleteMapping("/publications/{id}")
    ResponseEntity<Void> supprimer(@PathVariable Long id) {
        if (!publications.existsById(id)) throw introuvable();
        publications.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    private void appliquer(Publication p, PublicationEntree e) {
        p.titre = e.titre().trim();
        p.contenu = e.contenu().trim();
        p.type = e.type();
        changerEtat(p, e.etat());
    }

    /** La date de publication est fixée au moment où la publication passe à l'état publié. */
    private void changerEtat(Publication p, Publication.Etat etat) {
        if (etat == Publication.Etat.PUBLIE && (p.etat != Publication.Etat.PUBLIE || p.datePublication == null))
            p.datePublication = LocalDateTime.now();
        p.etat = etat;
    }

    private static PublicationDto vue(Publication p) {
        return new PublicationDto(p.id, p.titre, p.contenu, p.type.name(), p.etat.name(), p.datePublication);
    }

    // ---- FAQ ----
    @PostMapping("/faq")
    @Transactional
    ResponseEntity<FaqDto> creerFaq(@Valid @RequestBody FaqEntree e) {
        Faq f = new Faq();
        appliquerFaq(f, e);
        return ResponseEntity.status(HttpStatus.CREATED).body(vueFaq(faq.save(f)));
    }

    @PutMapping("/faq/{id}")
    @Transactional
    FaqDto modifierFaq(@PathVariable Long id, @Valid @RequestBody FaqEntree e) {
        Faq f = faq.findById(id).orElseThrow(AdminController::introuvable);
        appliquerFaq(f, e);
        return vueFaq(f);
    }

    @DeleteMapping("/faq/{id}")
    ResponseEntity<Void> supprimerFaq(@PathVariable Long id) {
        if (!faq.existsById(id)) throw introuvable();
        faq.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    private static void appliquerFaq(Faq f, FaqEntree e) {
        f.question = e.question().trim();
        f.reponse = e.reponse().trim();
        f.theme = e.theme() == null || e.theme().isBlank() ? null : e.theme().trim();
    }

    private static FaqDto vueFaq(Faq f) {
        return new FaqDto(f.id, f.question, f.reponse, f.theme);
    }

    // ---- offre de formation ----
    @GetMapping("/offre/departements")
    List<DepartementDto> departements() {
        Map<Long, List<FormationResume>> parDept = formations.findAllByOrderByNomAsc().stream()
                .collect(Collectors.groupingBy(f -> f.departement.id,
                        Collectors.mapping(FormationResume::de, Collectors.toList())));
        return departements.findAllByOrderByNomAsc().stream()
                .map(d -> new DepartementDto(d.id, d.nom, d.description, parDept.getOrDefault(d.id, List.of())))
                .toList();
    }

    @PostMapping("/offre/departements")
    @Transactional
    ResponseEntity<DepartementDto> creerDepartement(@Valid @RequestBody DepartementEntree e) {
        Departement d = new Departement();
        appliquer(d, e);
        d = departements.save(d);
        return ResponseEntity.status(HttpStatus.CREATED).body(new DepartementDto(d.id, d.nom, d.description, List.of()));
    }

    @PutMapping("/offre/departements/{id}")
    @Transactional
    DepartementDto modifierDepartement(@PathVariable Long id, @Valid @RequestBody DepartementEntree e) {
        Departement d = departements.findById(id).orElseThrow(AdminController::introuvable);
        appliquer(d, e);
        return new DepartementDto(d.id, d.nom, d.description, List.of());
    }

    @DeleteMapping("/offre/departements/{id}")
    @Transactional
    ResponseEntity<Void> supprimerDepartement(@PathVariable Long id) {
        Departement d = departements.findById(id).orElseThrow(AdminController::introuvable);
        if (formations.existsByDepartementId(id))
            throw new ApiException(HttpStatus.CONFLICT, "DEPARTEMENT_CONTIENT_FORMATIONS",
                    "Supprimez d'abord les formations de ce département.");
        departements.delete(d);
        return ResponseEntity.noContent().build();
    }

    private static void appliquer(Departement d, DepartementEntree e) {
        d.nom = e.nom().trim();
        d.description = e.description() == null ? "" : e.description().trim();
    }

    @GetMapping("/offre/formations")
    List<FormationGestion> formationsGestion() {
        return formations.findAllByOrderByNomAsc().stream().map(FormationGestion::de).toList();
    }

    @PostMapping("/offre/formations")
    @Transactional
    ResponseEntity<FormationGestion> creerFormation(@Valid @RequestBody FormationEntree e) {
        Formation f = new Formation();
        appliquer(f, e);
        return ResponseEntity.status(HttpStatus.CREATED).body(FormationGestion.de(formations.save(f)));
    }

    @PutMapping("/offre/formations/{id}")
    @Transactional
    FormationGestion modifierFormation(@PathVariable Long id, @Valid @RequestBody FormationEntree e) {
        Formation f = formations.findById(id).orElseThrow(AdminController::introuvable);
        appliquer(f, e);
        return FormationGestion.de(f);
    }

    @DeleteMapping("/offre/formations/{id}")
    @Transactional
    ResponseEntity<Void> supprimerFormation(@PathVariable Long id) {
        Formation f = formations.findById(id).orElseThrow(AdminController::introuvable);
        if (etudiants.existsByFormationId(id))
            throw new ApiException(HttpStatus.CONFLICT, "FORMATION_UTILISEE",
                    "Cette formation ne peut pas être supprimée tant que des étudiants y sont rattachés.");
        emplois.findByFormationId(id).ifPresent(emploi -> {
            emplois.delete(emploi);
            stockage.supprimer(emploi.fichierPdf);
        });
        formations.delete(f);
        return ResponseEntity.noContent().build();
    }

    private void appliquer(Formation f, FormationEntree e) {
        f.nom = e.nom().trim();
        f.niveau = e.niveau().trim();
        f.duree = e.duree().trim();
        f.langue = e.langue().trim();
        f.programme = e.programme().trim();
        f.conditionsAdmission = e.conditionsAdmission().trim();
        f.fraisScolarite = e.fraisScolarite().trim();
        f.departement = departements.findById(e.departementId()).orElseThrow(AdminController::introuvable);
    }

    // ---- comptes étudiants ----
    @GetMapping("/etudiants")
    List<EtudiantGestion> etudiants() {
        return etudiants.findAllByOrderByNomAscPrenomAsc().stream().map(EtudiantGestion::de).toList();
    }

    @PostMapping("/etudiants")
    @Transactional
    ResponseEntity<EtudiantGestion> creerEtudiant(@Valid @RequestBody EtudiantEntree e) {
        String email = e.email().trim();
        String matricule = e.matricule().trim();
        if (utilisateurs.existsByEmailIgnoreCase(email))
            throw new ApiException(HttpStatus.CONFLICT, "EMAIL_DEJA_UTILISE", "Cette adresse email est déjà utilisée.");
        if (etudiants.existsByMatriculeIgnoreCase(matricule))
            throw new ApiException(HttpStatus.CONFLICT, "MATRICULE_DEJA_UTILISE", "Ce matricule est déjà utilisé.");
        Formation formation = formations.findById(e.formationId()).orElseThrow(AdminController::introuvable);
        Etudiant etudiant = new Etudiant();
        etudiant.nom = e.nom().trim();
        etudiant.prenom = e.prenom().trim();
        etudiant.email = email;
        etudiant.matricule = matricule;
        etudiant.formation = formation;
        etudiant.motDePasseHache = encodeur.encode(UUID.randomUUID().toString());
        try {
            etudiant = etudiants.saveAndFlush(etudiant);
        } catch (DataIntegrityViolationException erreur) {
            ApiException conflit = conflitCompte(erreur);
            if (conflit != null) throw conflit;
            throw erreur;
        }
        jetons.envoyerLienInitial(etudiant);
        return ResponseEntity.status(HttpStatus.CREATED).body(EtudiantGestion.de(etudiant));
    }

    @PatchMapping("/etudiants/{id}/actif")
    @Transactional
    EtudiantGestion activerEtudiant(@PathVariable Long id, @Valid @RequestBody ActifEntree e) {
        Etudiant etudiant = etudiants.findById(id).orElseThrow(AdminController::introuvable);
        etudiant.actif = e.actif();
        return EtudiantGestion.de(etudiant);
    }

    // ---- emploi du temps ----
    @GetMapping("/formations")
    List<FormationAdmin> formations() {
        return formations.findAllByOrderByNomAsc().stream().map(f ->
                new FormationAdmin(f.id, f.nom, emplois.findByFormationId(f.id).map(e -> e.dateMiseAJour).orElse(null))).toList();
    }

    @PutMapping("/formations/{id}/emploi-du-temps")
    @Transactional
    EmploiInfo deposer(@PathVariable Long id, @RequestParam("fichier") MultipartFile fichier) throws IOException {
        Formation f = formations.findById(id).orElseThrow(AdminController::introuvable);
        byte[] octets = fichier.getBytes();
        boolean pdf = octets.length > 4 && octets[0] == '%' && octets[1] == 'P' && octets[2] == 'D' && octets[3] == 'F';
        if (!pdf) throw new ApiException(HttpStatus.BAD_REQUEST, "PAS_UN_PDF", "Le fichier doit être un PDF.");
        String nom = "emploi-du-temps-formation-" + f.id + ".pdf";
        stockage.ecrire(nom, octets);
        EmploiDuTemps edt = emplois.findByFormationId(f.id).orElseGet(() -> {
            EmploiDuTemps n = new EmploiDuTemps();
            n.formation = f;
            return n;
        });
        edt.fichierPdf = nom;
        edt.dateMiseAJour = LocalDateTime.now();
        emplois.save(edt);
        return new EmploiInfo(f.nom, edt.dateMiseAJour);
    }
}
