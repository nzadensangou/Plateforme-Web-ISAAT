package cm.isaat.plateforme.publicapi;

import cm.isaat.plateforme.common.ResourceNotFoundException;
import cm.isaat.plateforme.domain.*;
import cm.isaat.plateforme.storage.FileStorageService;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.nio.file.Path;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/public")
public class PublicContentController {
    private final PageContenuRepository pages;
    private final DocumentTelechargeableRepository docs;
    private final FileStorageService storage;

    public PublicContentController(PageContenuRepository pages, DocumentTelechargeableRepository docs, FileStorageService storage) {
        this.pages = pages; this.docs = docs; this.storage = storage;
    }

    @GetMapping("/pages/{slug}")
    public PagePublic page(@PathVariable String slug) {
        PageContenu p = pages.findBySlugAndStatut(slug, PageContenu.Statut.PUBLIE)
                .orElseThrow(() -> new ResourceNotFoundException("Page introuvable"));
        return new PagePublic(p.getSlug(), p.getTitreFr(), p.getTitreEn(), p.getContenuFr(), p.getContenuEn(), p.getPublieLe() == null ? null : p.getPublieLe().toString());
    }

    @GetMapping("/documents")
    public List<DocumentPublic> documents() {
        return docs.findByStatutOrderByCreeLeDesc(DocumentTelechargeable.Statut.PUBLIE).stream()
                .map(d -> new DocumentPublic(d.getId(), d.getTitreFr(), d.getTitreEn(), d.getCategorie(), d.getNomFichier(), d.getContentType(), d.getTaille()))
                .toList();
    }

    @GetMapping("/documents/{id}/download")
    public ResponseEntity<Resource> download(@PathVariable UUID id) {
        DocumentTelechargeable d = docs.findById(id)
                .filter(x -> x.getStatut() == DocumentTelechargeable.Statut.PUBLIE)
                .orElseThrow(() -> new ResourceNotFoundException("Document introuvable"));
        Path path = storage.resolve("documents", d.getNomStocke());
        Resource resource = new FileSystemResource(path);
        if (!resource.exists()) throw new ResourceNotFoundException("Fichier introuvable");
        MediaType type = MediaType.APPLICATION_OCTET_STREAM;
        try { type = MediaType.parseMediaType(d.getContentType()); } catch (Exception ignored) {}
        return ResponseEntity.ok()
                .contentType(type)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + d.getNomFichier().replace("\"", "") + "\"")
                .body(resource);
    }

    public record PagePublic(String slug, String titreFr, String titreEn, String contenuFr, String contenuEn, String publieLe) {}
    public record DocumentPublic(UUID id, String titreFr, String titreEn, String categorie, String nomFichier, String contentType, long taille) {}
}
