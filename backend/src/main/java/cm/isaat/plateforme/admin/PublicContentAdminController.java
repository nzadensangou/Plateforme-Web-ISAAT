package cm.isaat.plateforme.admin;

import cm.isaat.plateforme.common.BadRequestException;
import cm.isaat.plateforme.common.ResourceNotFoundException;
import cm.isaat.plateforme.domain.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/admin")
@Transactional
public class PublicContentAdminController {
    private final ContactMessageRepository contacts;
    private final AnnonceRepository annonces;
    private final AnnonceRevisionRepository annonceRevisions;
    private final FaqItemRepository faqs;
    private final FaqRevisionRepository faqRevisions;
    private final ConcoursRepository concours;
    private final ResultatConcoursRepository resultats;
    private final FiliereRepository filieres;

    public PublicContentAdminController(ContactMessageRepository contacts, AnnonceRepository annonces, AnnonceRevisionRepository annonceRevisions,
                                        FaqItemRepository faqs, FaqRevisionRepository faqRevisions,
                                        ConcoursRepository concours, ResultatConcoursRepository resultats, FiliereRepository filieres) {
        this.contacts = contacts; this.annonces = annonces; this.annonceRevisions = annonceRevisions;
        this.faqs = faqs; this.faqRevisions = faqRevisions;
        this.concours = concours; this.resultats = resultats; this.filieres = filieres;
    }

    @GetMapping("/contacts")
    @Transactional(readOnly = true)
    public List<ContactAdmin> listContacts() { return contacts.findAll().stream().map(this::toDto).toList(); }

    @PatchMapping("/contacts/{id}")
    public ContactAdmin updateContact(@PathVariable UUID id, @RequestBody ContactUpdateRequest req) {
        ContactMessage m = contacts.findById(id).orElseThrow(() -> new ResourceNotFoundException("Message introuvable"));
        ContactMessage.Statut statut = req.statut() == null || req.statut().isBlank() ? m.getStatut() : parse(req.statut(), ContactMessage.Statut.class);
        m.updateStatut(statut, req.noteInterne());
        return toDto(contacts.save(m));
    }

    @GetMapping("/annonces")
    @Transactional(readOnly = true)
    public List<AnnonceAdmin> listAnnonces() {
        return annonces.findAll().stream().sorted(Comparator.comparing(Annonce::getCreatedAt).reversed()).map(this::toDto).toList();
    }

    @PostMapping("/annonces")
    @ResponseStatus(HttpStatus.CREATED)
    public AnnonceAdmin createAnnonce(@AuthenticationPrincipal Jwt jwt, @Valid @RequestBody AnnonceRequest req) {
        String actor = actor(jwt);
        Annonce a = new Annonce(UUID.randomUUID(), req.titreFr(), req.titreEn(), req.contenuFr(), req.contenuEn(),
                req.audience() == null || req.audience().isBlank() ? "PUBLIC" : req.audience(), req.urgent(), actor);
        snapshotAnnonce(a, "Création", actor);
        return toDto(annonces.save(a));
    }

    @PutMapping("/annonces/{id}")
    public AnnonceAdmin updateAnnonce(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id, @Valid @RequestBody AnnonceRequest req) {
        Annonce a = annonce(id);
        String actor = actor(jwt);
        snapshotAnnonce(a, "Modification", actor);
        a.update(req.titreFr(), req.titreEn(), req.contenuFr(), req.contenuEn(), req.audience() == null || req.audience().isBlank() ? "PUBLIC" : req.audience(), req.urgent(), actor);
        return toDto(a);
    }

    @PostMapping("/annonces/{id}/publier")
    public AnnonceAdmin publishAnnonce(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id) {
        Annonce a = annonce(id); String actor = actor(jwt); snapshotAnnonce(a, "Publication", actor); a.publish(actor); return toDto(a);
    }

    @PostMapping("/annonces/{id}/brouillon")
    public AnnonceAdmin draftAnnonce(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id) {
        Annonce a = annonce(id); String actor = actor(jwt); snapshotAnnonce(a, "Mise en brouillon", actor); a.draft(actor); return toDto(a);
    }

    @GetMapping("/annonces/{id}/revisions")
    @Transactional(readOnly = true)
    public List<RevisionDto> annonceRevisions(@PathVariable UUID id) {
        annonce(id);
        return annonceRevisions.findByAnnonceIdOrderByCreeLeDesc(id).stream().map(r -> new RevisionDto(r.getId(), r.getTitreFr(), r.getTitreEn(), r.getStatut(), r.getNote(), r.getCreeLe(), r.getCreePar())).toList();
    }

    @PostMapping("/annonces/{id}/revisions/{revisionId}/restaurer")
    public AnnonceAdmin restoreAnnonce(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id, @PathVariable UUID revisionId) {
        Annonce a = annonce(id); String actor = actor(jwt);
        AnnonceRevision r = annonceRevisions.findById(revisionId).filter(x -> x.getAnnonce().getId().equals(id)).orElseThrow(() -> new ResourceNotFoundException("Révision introuvable"));
        snapshotAnnonce(a, "Avant restauration", actor);
        a.restore(r.getTitreFr(), r.getTitreEn(), r.getContenuFr(), r.getContenuEn(), r.getAudience(), r.isUrgent(), Annonce.Statut.valueOf(r.getStatut()), actor);
        return toDto(a);
    }

    @GetMapping("/faq")
    @Transactional(readOnly = true)
    public List<FaqAdmin> listFaq() { return faqs.findAll().stream().sorted(Comparator.comparing(FaqItem::getOrdreAffichage)).map(this::toDto).toList(); }

    @PostMapping("/faq")
    @ResponseStatus(HttpStatus.CREATED)
    public FaqAdmin createFaq(@AuthenticationPrincipal Jwt jwt, @Valid @RequestBody FaqRequest req) {
        String actor = actor(jwt);
        FaqItem f = new FaqItem(UUID.randomUUID(), req.questionFr(), req.questionEn(), req.reponseFr(), req.reponseEn(), req.categorie(), req.ordreAffichage() == null ? 0 : req.ordreAffichage(), false);
        f.update(req.questionFr(), req.questionEn(), req.reponseFr(), req.reponseEn(), req.categorie(), req.ordreAffichage() == null ? 0 : req.ordreAffichage(), false, actor);
        snapshotFaq(f, "Création", actor);
        return toDto(faqs.save(f));
    }

    @PutMapping("/faq/{id}")
    public FaqAdmin updateFaq(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id, @Valid @RequestBody FaqRequest req) {
        FaqItem f = faq(id); String actor = actor(jwt); snapshotFaq(f, "Modification", actor);
        f.update(req.questionFr(), req.questionEn(), req.reponseFr(), req.reponseEn(), req.categorie(), req.ordreAffichage() == null ? f.getOrdreAffichage() : req.ordreAffichage(), f.isPublie(), actor);
        return toDto(f);
    }

    @PostMapping("/faq/{id}/publier")
    public FaqAdmin publishFaq(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id) { FaqItem f = faq(id); String actor = actor(jwt); snapshotFaq(f, "Publication", actor); f.publish(actor); return toDto(f); }
    @PostMapping("/faq/{id}/brouillon")
    public FaqAdmin draftFaq(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id) { FaqItem f = faq(id); String actor = actor(jwt); snapshotFaq(f, "Mise en brouillon", actor); f.draft(actor); return toDto(f); }

    @GetMapping("/faq/{id}/revisions")
    @Transactional(readOnly = true)
    public List<RevisionDto> faqRevisions(@PathVariable UUID id) {
        faq(id);
        return faqRevisions.findByFaqItemIdOrderByCreeLeDesc(id).stream().map(r -> new RevisionDto(r.getId(), r.getQuestionFr(), r.getQuestionEn(), r.isPublie() ? "PUBLIE" : "BROUILLON", r.getNote(), r.getCreeLe(), r.getCreePar())).toList();
    }

    @PostMapping("/faq/{id}/revisions/{revisionId}/restaurer")
    public FaqAdmin restoreFaq(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id, @PathVariable UUID revisionId) {
        FaqItem f = faq(id); String actor = actor(jwt);
        FaqRevision r = faqRevisions.findById(revisionId).filter(x -> x.getFaqItem().getId().equals(id)).orElseThrow(() -> new ResourceNotFoundException("Révision introuvable"));
        snapshotFaq(f, "Avant restauration", actor);
        f.restore(r.getQuestionFr(), r.getQuestionEn(), r.getReponseFr(), r.getReponseEn(), r.getCategorie(), r.isPublie(), actor);
        return toDto(f);
    }

    @GetMapping("/concours")
    @Transactional(readOnly = true)
    public List<ConcoursAdmin> listConcours() {
        return concours.findAll().stream().sorted(Comparator.comparing(Concours::getAnnee).reversed()).map(this::toDto).toList();
    }

    @PostMapping("/concours")
    @ResponseStatus(HttpStatus.CREATED)
    public ConcoursAdmin createConcours(@Valid @RequestBody ConcoursRequest req) {
        Filiere filiere = req.filiereId() == null ? null : filieres.findById(req.filiereId()).orElse(null);
        Concours c = new Concours(UUID.randomUUID(), req.annee(), filiere, req.titreFr(), req.titreEn(), req.descriptionFr(), req.descriptionEn(),
                req.dateLimite(), req.dateConcours(), req.centres(), req.fraisInscription(), req.dossierRequis());
        return toDto(concours.save(c));
    }

    @PostMapping("/concours/{id}/publier")
    public ConcoursAdmin publishConcours(@PathVariable UUID id) {
        Concours c = concours.findById(id).orElseThrow(() -> new ResourceNotFoundException("Concours introuvable"));
        c.publish();
        return toDto(concours.save(c));
    }

    @GetMapping("/concours/{id}/resultats")
    @Transactional(readOnly = true)
    public List<ResultatAdmin> listResultats(@PathVariable UUID id) { return resultats.findByConcoursId(id).stream().map(this::toDto).toList(); }

    @PostMapping("/concours/{id}/resultats")
    @ResponseStatus(HttpStatus.CREATED)
    public ResultatAdmin addResultat(@PathVariable UUID id, @Valid @RequestBody ResultatRequest req) {
        Concours c = concours.findById(id).orElseThrow(() -> new ResourceNotFoundException("Concours introuvable"));
        Filiere filiere = req.filiereId() == null ? null : filieres.findById(req.filiereId()).orElse(null);
        ResultatConcours.Statut statut = parse(req.statut(), ResultatConcours.Statut.class);
        return toDto(resultats.save(new ResultatConcours(UUID.randomUUID(), c, req.nom(), req.prenom(), filiere, statut)));
    }

    private void snapshotAnnonce(Annonce a, String note, String actor) {
        annonceRevisions.save(new AnnonceRevision(UUID.randomUUID(), a, a.getTitreFr(), a.getTitreEn(), a.getContenuFr(), a.getContenuEn(), a.getAudience(), a.isUrgent(), a.getStatut().name(), note, actor));
    }
    private void snapshotFaq(FaqItem f, String note, String actor) {
        faqRevisions.save(new FaqRevision(UUID.randomUUID(), f, f.getQuestionFr(), f.getQuestionEn(), f.getReponseFr(), f.getReponseEn(), f.getCategorie(), f.isPublie(), note, actor));
    }
    private Annonce annonce(UUID id) { return annonces.findById(id).orElseThrow(() -> new ResourceNotFoundException("Annonce introuvable")); }
    private FaqItem faq(UUID id) { return faqs.findById(id).orElseThrow(() -> new ResourceNotFoundException("FAQ introuvable")); }
    private ContactAdmin toDto(ContactMessage m) { return new ContactAdmin(m.getId(), m.getNom(), m.getEmail(), m.getSujet(), m.getMessage(), m.getStatut().name(), m.getNoteInterne(), m.getCreatedAt()); }
    private AnnonceAdmin toDto(Annonce a) { return new AnnonceAdmin(a.getId(), a.getTitreFr(), a.getTitreEn(), a.getContenuFr(), a.getContenuEn(), a.getAudience(), a.isUrgent(), a.getStatut().name(), a.getPublieLe(), a.getAuteurUsername(), a.getMajLe()); }
    private FaqAdmin toDto(FaqItem f) { return new FaqAdmin(f.getId(), f.getQuestionFr(), f.getQuestionEn(), f.getReponseFr(), f.getReponseEn(), f.getCategorie(), f.getOrdreAffichage(), f.isPublie(), f.getMajLe()); }
    private ConcoursAdmin toDto(Concours c) { Filiere f = c.getFiliere(); return new ConcoursAdmin(c.getId(), c.getAnnee(), f == null ? null : f.getId(), f == null ? null : f.getNom(), c.getTitreFr(), c.getTitreEn(), c.getDescriptionFr(), c.getDescriptionEn(), c.getDateLimite(), c.getDateConcours(), c.getCentres(), c.getFraisInscription(), c.getDossierRequis(), c.getStatut().name(), c.getPublieLe()); }
    private ResultatAdmin toDto(ResultatConcours r) { Filiere f = r.getFiliere(); return new ResultatAdmin(r.getId(), r.getNom(), r.getPrenom(), f == null ? null : f.getNom(), r.getStatut().name(), r.getPublieLe()); }
    private static String actor(Jwt jwt) { return jwt == null ? "system" : jwt.getSubject(); }
    private static <E extends Enum<E>> E parse(String value, Class<E> type) { try { return Enum.valueOf(type, value.trim().toUpperCase()); } catch (Exception e) { throw new BadRequestException("Valeur invalide: " + value); } }

    public record ContactAdmin(UUID id, String nom, String email, String sujet, String message, String statut, String noteInterne, Instant createdAt) {}
    public record AnnonceAdmin(UUID id, String titreFr, String titreEn, String contenuFr, String contenuEn, String audience, boolean urgent, String statut, Instant publieLe, String auteurUsername, Instant majLe) {}
    public record FaqAdmin(UUID id, String questionFr, String questionEn, String reponseFr, String reponseEn, String categorie, int ordreAffichage, boolean publie, Instant majLe) {}
    public record RevisionDto(UUID id, String titreFr, String titreEn, String statut, String note, Instant creeLe, String creePar) {}
    public record ConcoursAdmin(UUID id, Integer annee, UUID filiereId, String filiereNom, String titreFr, String titreEn, String descriptionFr, String descriptionEn, LocalDate dateLimite, LocalDate dateConcours, String centres, BigDecimal fraisInscription, String dossierRequis, String statut, Instant publieLe) {}
    public record ResultatAdmin(UUID id, String nom, String prenom, String filiereNom, String statut, Instant publieLe) {}
    public record ContactUpdateRequest(String statut, String noteInterne) {}
    public record AnnonceRequest(@NotBlank String titreFr, String titreEn, @NotBlank String contenuFr, String contenuEn, String audience, boolean urgent) {}
    public record FaqRequest(@NotBlank String questionFr, String questionEn, @NotBlank String reponseFr, String reponseEn, String categorie, Integer ordreAffichage) {}
    public record ConcoursRequest(@NotNull Integer annee, UUID filiereId, @NotBlank String titreFr, String titreEn, String descriptionFr, String descriptionEn, LocalDate dateLimite, LocalDate dateConcours, String centres, BigDecimal fraisInscription, String dossierRequis) {}
    public record ResultatRequest(@NotBlank String nom, @NotBlank String prenom, UUID filiereId, @NotBlank String statut) {}
}
