package cm.isaat.plateforme.publicapi;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/public")
public class PublicController {
    private final PublicService service;

    public PublicController(PublicService service) {
        this.service = service;
    }

    @GetMapping("/filieres")
    public List<PublicApiDtos.FilierePublic> filieres(@RequestParam(required = false) String niveau,
                                                      @RequestParam(required = false) String departement) {
        return service.filieres(niveau, departement);
    }

    @GetMapping("/filieres/{id}")
    public PublicApiDtos.FilierePublic filiere(@PathVariable UUID id) {
        return service.filiere(id);
    }

    @GetMapping("/annonces")
    public List<PublicApiDtos.AnnoncePublic> annonces() { return service.annonces(); }

    @GetMapping("/faq")
    public List<PublicApiDtos.FaqPublic> faqs() { return service.faqs(); }

    @GetMapping("/concours")
    public List<PublicApiDtos.ConcoursPublic> concours() { return service.concours(); }

    @GetMapping("/concours/{id}/resultats")
    public List<PublicApiDtos.ResultatPublic> resultats(@PathVariable UUID id, @RequestParam(required = false) String q) {
        return service.resultats(id, q);
    }

    @GetMapping("/opportunites")
    public List<PublicApiDtos.OpportunitePublic> opportunites(@RequestParam(required = false) String type) {
        return service.opportunites(type);
    }

    @GetMapping("/search")
    public List<PublicApiDtos.SearchResult> search(@RequestParam String q) {
        return service.search(q);
    }

    @PostMapping("/contact")
    @ResponseStatus(HttpStatus.CREATED)
    public void contact(@Valid @RequestBody PublicApiDtos.ContactRequest request) {
        service.submitContact(request);
    }
}
