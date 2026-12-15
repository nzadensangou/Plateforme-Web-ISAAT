package cm.isaat.plateforme.publicapi;

import cm.isaat.plateforme.common.BadRequestException;
import cm.isaat.plateforme.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class PublicService {
    private final FiliereRepository filieres;
    private final AnnonceRepository annonces;
    private final FaqItemRepository faqs;
    private final ConcoursRepository concoursRepo;
    private final ResultatConcoursRepository resultats;
    private final ContactMessageRepository contacts;
    private final OpportuniteRepository opportunites;
    private final PageContenuRepository pages;
    private final DocumentTelechargeableRepository documents;

    public PublicService(FiliereRepository filieres, AnnonceRepository annonces, FaqItemRepository faqs,
                         ConcoursRepository concoursRepo, ResultatConcoursRepository resultats, ContactMessageRepository contacts,
                         OpportuniteRepository opportunites, PageContenuRepository pages, DocumentTelechargeableRepository documents) {
        this.filieres = filieres;
        this.annonces = annonces;
        this.faqs = faqs;
        this.concoursRepo = concoursRepo;
        this.resultats = resultats;
        this.contacts = contacts;
        this.opportunites = opportunites;
        this.pages = pages;
        this.documents = documents;
    }

    public List<PublicApiDtos.FilierePublic> filieres(String niveau, String departement) {
        return filieres.findAll().stream()
                .filter(f -> niveau == null || niveau.isBlank() || f.getNiveau().equalsIgnoreCase(niveau))
                .filter(f -> departement == null || departement.isBlank() || f.getDepartement().getNom().equalsIgnoreCase(departement) || f.getDepartement().getCode().equalsIgnoreCase(departement))
                .sorted(Comparator.comparing(Filiere::getNom))
                .map(this::toFiliere)
                .toList();
    }

    public PublicApiDtos.FilierePublic filiere(UUID id) {
        Filiere f = filieres.findById(id).orElseThrow(() -> new cm.isaat.plateforme.common.ResourceNotFoundException("Filière introuvable"));
        return toFiliere(f);
    }

    private PublicApiDtos.FilierePublic toFiliere(Filiere f) {
        return new PublicApiDtos.FilierePublic(f.getId(), f.getCode(), f.getNom(), f.getNiveau(), f.getDepartement().getNom(),
                f.getDescription(), f.getObjectifs(), f.getDebouches(), f.getDuree());
    }

    public List<PublicApiDtos.AnnoncePublic> annonces() {
        return annonces.findByStatutOrderByPublieLeDesc(Annonce.Statut.PUBLIE).stream()
                .filter(a -> "PUBLIC".equalsIgnoreCase(a.getAudience()))
                .map(a -> new PublicApiDtos.AnnoncePublic(a.getId(), a.getTitreFr(), a.getTitreEn(), a.getContenuFr(), a.getContenuEn(), a.isUrgent(), a.getPublieLe()))
                .toList();
    }

    public List<PublicApiDtos.FaqPublic> faqs() {
        return faqs.findByPublieTrueOrderByOrdreAffichageAsc().stream()
                .map(f -> new PublicApiDtos.FaqPublic(f.getId(), f.getQuestionFr(), f.getQuestionEn(), f.getReponseFr(), f.getReponseEn(), f.getCategorie()))
                .toList();
    }

    public List<PublicApiDtos.ConcoursPublic> concours() {
        return concoursRepo.findByStatutOrderByAnneeDesc(Concours.Statut.PUBLIE).stream()
                .map(c -> new PublicApiDtos.ConcoursPublic(c.getId(), c.getAnnee(), c.getFiliere() == null ? null : c.getFiliere().getNom(),
                        c.getTitreFr(), c.getTitreEn(), c.getDescriptionFr(), c.getDescriptionEn(), c.getDateLimite(), c.getDateConcours(),
                        c.getCentres(), c.getFraisInscription(), c.getDossierRequis()))
                .toList();
    }

    public List<PublicApiDtos.ResultatPublic> resultats(UUID concoursId, String q) {
        List<ResultatConcours> list = resultats.findByConcoursId(concoursId);
        return list.stream()
                .filter(r -> q == null || q.isBlank() || (r.getNom() + " " + r.getPrenom()).toLowerCase().contains(q.toLowerCase()))
                .sorted(Comparator.comparing((ResultatConcours r) -> r.getStatut().name()).thenComparing(ResultatConcours::getNom).thenComparing(ResultatConcours::getPrenom))
                .map(r -> new PublicApiDtos.ResultatPublic(r.getId(), r.getNom(), r.getPrenom(), r.getFiliere() == null ? null : r.getFiliere().getNom(), r.getStatut().name()))
                .toList();
    }

    public List<PublicApiDtos.OpportunitePublic> opportunites(String type) {
        return opportunites.findAll().stream()
                .filter(o -> "PUBLIE".equalsIgnoreCase(o.getStatut()))
                .filter(o -> type == null || type.isBlank() || o.getType().name().equalsIgnoreCase(type))
                .sorted(Comparator.comparing((Opportunite o) -> o.getDateLimite() == null ? java.time.LocalDate.MAX : o.getDateLimite()))
                .map(o -> new PublicApiDtos.OpportunitePublic(o.getId(), o.getType().name(), o.getTitreFr(), o.getTitreEn(),
                        o.getDescriptionFr(), o.getDescriptionEn(), o.getEntreprise(), o.getLieu(), o.getDateDebut(), o.getDateFin(), o.getDateLimite()))
                .toList();
    }

    public List<PublicApiDtos.SearchResult> search(String q) {
        if (q == null || q.isBlank()) return List.of();
        String needle = q.toLowerCase(Locale.ROOT).trim();
        List<PublicApiDtos.SearchResult> results = new ArrayList<>();
        annonces().forEach(a -> {
            if (matches(a.titreFr(), needle) || matches(a.contenuFr(), needle) || matches(a.titreEn(), needle) || matches(a.contenuEn(), needle)) {
                results.add(new PublicApiDtos.SearchResult("Annonce", a.titreFr(), shortText(a.contenuFr()), "/actualites"));
            }
        });
        filieres(null, null).forEach(f -> {
            if (matches(f.nom(), needle) || matches(f.description(), needle) || matches(f.code(), needle)) {
                results.add(new PublicApiDtos.SearchResult("Filière", f.nom(), shortText(f.description()), "/filieres/" + f.id()));
            }
        });
        faqs().forEach(f -> {
            if (matches(f.questionFr(), needle) || matches(f.reponseFr(), needle) || matches(f.questionEn(), needle)) {
                results.add(new PublicApiDtos.SearchResult("FAQ", f.questionFr(), shortText(f.reponseFr()), "/faq"));
            }
        });
        concours().forEach(c -> {
            if (matches(c.titreFr(), needle) || matches(c.descriptionFr(), needle) || matches(c.titreEn(), needle)) {
                results.add(new PublicApiDtos.SearchResult("Concours", c.titreFr(), shortText(c.descriptionFr()), "/admission"));
            }
        });
        opportunites(null).forEach(o -> {
            if (matches(o.titreFr(), needle) || matches(o.descriptionFr(), needle) || matches(o.entreprise(), needle)) {
                results.add(new PublicApiDtos.SearchResult("Opportunité", o.titreFr(), shortText(o.descriptionFr()), "/opportunites"));
            }
        });
        pages.findAll().stream().filter(p -> p.getStatut() == PageContenu.Statut.PUBLIE).forEach(p -> {
            if (matches(p.getTitreFr(), needle) || matches(p.getContenuFr(), needle) || matches(p.getTitreEn(), needle) || matches(p.getContenuEn(), needle)) {
                String href = switch (p.getSlug()) {
                    case "ecole" -> "/ecole";
                    case "contact" -> "/contact";
                    case "faq" -> "/faq";
                    default -> "/";
                };
                results.add(new PublicApiDtos.SearchResult("Page", p.getTitreFr(), shortText(p.getContenuFr()), href));
            }
        });
        documents.findByStatutOrderByCreeLeDesc(DocumentTelechargeable.Statut.PUBLIE).forEach(d -> {
            if (matches(d.getTitreFr(), needle) || matches(d.getTitreEn(), needle) || matches(d.getNomFichier(), needle)) {
                results.add(new PublicApiDtos.SearchResult("Document", d.getTitreFr(), d.getCategorie(), "/telechargements"));
            }
        });
        return results.stream().limit(20).toList();
    }

    private boolean matches(String value, String needle) {
        return value != null && value.toLowerCase(Locale.ROOT).contains(needle);
    }

    private String shortText(String value) {
        if (value == null) return "";
        return value.length() <= 160 ? value : value.substring(0, 157) + "...";
    }

    @Transactional
    public void submitContact(PublicApiDtos.ContactRequest req) {
        if (req.message().toLowerCase().contains("http://") || req.message().toLowerCase().contains("https://")) {
            throw new BadRequestException("Le message ne doit pas contenir de lien.");
        }
        contacts.save(new ContactMessage(UUID.randomUUID(), req.nom().trim(), req.email().trim(), req.sujet().trim(), req.message().trim()));
    }
}
