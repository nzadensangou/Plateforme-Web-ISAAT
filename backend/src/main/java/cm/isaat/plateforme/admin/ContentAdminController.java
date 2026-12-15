package cm.isaat.plateforme.admin;

import cm.isaat.plateforme.common.BadRequestException;
import cm.isaat.plateforme.common.ResourceNotFoundException;
import cm.isaat.plateforme.domain.*;
import cm.isaat.plateforme.storage.FileStorageService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/admin")
@Transactional
public class ContentAdminController {
    private final PageContenuRepository pages;
    private final PageContenuRevisionRepository revisions;
    private final DocumentTelechargeableRepository docs;
    private final FileStorageService storage;

    public ContentAdminController(PageContenuRepository pages, PageContenuRevisionRepository revisions,
                                  DocumentTelechargeableRepository docs, FileStorageService storage) {
        this.pages = pages; this.revisions = revisions; this.docs = docs; this.storage = storage;
    }

    @GetMapping("/pages")
    @Transactional(readOnly = true)
    public List<PageAdmin> listPages() {
        return pages.findAll().stream().map(this::toDto).toList();
    }

    @GetMapping("/pages/{id}")
    @Transactional(readOnly = true)
    public PageAdmin getPage(@PathVariable UUID id) { return toDto(page(id)); }

    @PostMapping("/pages")
    @ResponseStatus(HttpStatus.CREATED)
    public PageAdmin createPage(@AuthenticationPrincipal Jwt jwt, @Valid @RequestBody PageRequest req) {
        pages.findBySlug(req.slug().trim().toLowerCase()).ifPresent(p -> { throw new BadRequestException("Slug déjà utilisé"); });
        PageContenu p = new PageContenu(UUID.randomUUID(), req.slug().trim().toLowerCase(), req.titreFr().trim(), blank(req.titreEn()), req.contenuFr(), blank(req.contenuEn()), actor(jwt));
        snapshot(p, "Création", actor(jwt));
        return toDto(pages.save(p));
    }

    @PutMapping("/pages/{id}")
    public PageAdmin updatePage(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id, @Valid @RequestBody PageRequest req) {
        PageContenu p = page(id);
        snapshot(p, "Modification", actor(jwt));
        p.update(req.titreFr().trim(), blank(req.titreEn()), req.contenuFr(), blank(req.contenuEn()), actor(jwt));
        return toDto(p);
    }

    @PostMapping("/pages/{id}/publier")
    public PageAdmin publish(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id) {
        PageContenu p = page(id);
        snapshot(p, "Publication", actor(jwt));
        p.publish();
        p.update(p.getTitreFr(), p.getTitreEn(), p.getContenuFr(), p.getContenuEn(), actor(jwt));
        return toDto(p);
    }

    @PostMapping("/pages/{id}/brouillon")
    public PageAdmin draft(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id) {
        PageContenu p = page(id);
        snapshot(p, "Mise en brouillon", actor(jwt));
        p.draft();
        p.update(p.getTitreFr(), p.getTitreEn(), p.getContenuFr(), p.getContenuEn(), actor(jwt));
        return toDto(p);
    }

    @GetMapping("/pages/{id}/revisions")
    @Transactional(readOnly = true)
    public List<RevisionDto> revisions(@PathVariable UUID id) {
        page(id);
        return revisions.findByPageIdOrderByCreeLeDesc(id).stream().map(this::toDto).toList();
    }

    @PostMapping("/pages/{id}/revisions/{revisionId}/restaurer")
    public PageAdmin restore(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id, @PathVariable UUID revisionId) {
        PageContenu p = page(id);
        PageContenuRevision rev = revisions.findById(revisionId).filter(r -> r.getPage().getId().equals(id))
                .orElseThrow(() -> new ResourceNotFoundException("Révision introuvable"));
        snapshot(p, "Avant restauration", actor(jwt));
        p.restore(rev.getTitreFr(), rev.getTitreEn(), rev.getContenuFr(), rev.getContenuEn(), rev.getStatut(), actor(jwt));
        return toDto(p);
    }

    @GetMapping("/documents")
    @Transactional(readOnly = true)
    public List<DocumentAdmin> listDocuments() { return docs.findAllByOrderByCreeLeDesc().stream().map(this::toDto).toList(); }

    @PostMapping(value = "/documents", consumes = "multipart/form-data")
    @ResponseStatus(HttpStatus.CREATED)
    public DocumentAdmin uploadDocument(@AuthenticationPrincipal Jwt jwt,
                                        @RequestParam String titreFr,
                                        @RequestParam(required = false) String titreEn,
                                        @RequestParam(required = false) String categorie,
                                        @RequestParam("file") MultipartFile file) {
        FileStorageService.StoredFile stored = storage.store(file, "documents");
        DocumentTelechargeable d = new DocumentTelechargeable(UUID.randomUUID(), titreFr.trim(), blank(titreEn), blank(categorie),
                stored.originalName(), stored.storedName(), stored.contentType(), stored.size(), actor(jwt));
        return toDto(docs.save(d));
    }

    @PostMapping("/documents/{id}/publier")
    public DocumentAdmin publishDocument(@PathVariable UUID id) {
        DocumentTelechargeable d = doc(id); d.publish(); return toDto(d);
    }

    @PostMapping("/documents/{id}/brouillon")
    public DocumentAdmin draftDocument(@PathVariable UUID id) {
        DocumentTelechargeable d = doc(id); d.draft(); return toDto(d);
    }

    @DeleteMapping("/documents/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteDocument(@PathVariable UUID id) { docs.delete(doc(id)); }

    private void snapshot(PageContenu p, String note, String actor) {
        revisions.save(new PageContenuRevision(UUID.randomUUID(), p, p.getTitreFr(), p.getTitreEn(), p.getContenuFr(), p.getContenuEn(), p.getStatut().name(), note, actor));
    }
    private PageContenu page(UUID id) { return pages.findById(id).orElseThrow(() -> new ResourceNotFoundException("Page introuvable")); }
    private DocumentTelechargeable doc(UUID id) { return docs.findById(id).orElseThrow(() -> new ResourceNotFoundException("Document introuvable")); }
    private PageAdmin toDto(PageContenu p) { return new PageAdmin(p.getId(), p.getSlug(), p.getTitreFr(), p.getTitreEn(), p.getContenuFr(), p.getContenuEn(), p.getStatut().name(), p.getPublieLe(), p.getMajLe(), p.getMajPar()); }
    private RevisionDto toDto(PageContenuRevision r) { return new RevisionDto(r.getId(), r.getTitreFr(), r.getTitreEn(), r.getStatut(), r.getNote(), r.getCreeLe(), r.getCreePar()); }
    private DocumentAdmin toDto(DocumentTelechargeable d) { return new DocumentAdmin(d.getId(), d.getTitreFr(), d.getTitreEn(), d.getCategorie(), d.getNomFichier(), d.getContentType(), d.getTaille(), d.getStatut().name(), d.getPublieLe()); }
    private static String actor(Jwt jwt) { return jwt == null ? "system" : jwt.getSubject(); }
    private static String blank(String v) { return v == null || v.isBlank() ? null : v.trim(); }

    public record PageRequest(@NotBlank String slug, @NotBlank String titreFr, String titreEn, @NotBlank String contenuFr, String contenuEn) {}
    public record PageAdmin(UUID id, String slug, String titreFr, String titreEn, String contenuFr, String contenuEn, String statut, Instant publieLe, Instant majLe, String majPar) {}
    public record RevisionDto(UUID id, String titreFr, String titreEn, String statut, String note, Instant creeLe, String creePar) {}
    public record DocumentAdmin(UUID id, String titreFr, String titreEn, String categorie, String nomFichier, String contentType, long taille, String statut, Instant publieLe) {}
}
