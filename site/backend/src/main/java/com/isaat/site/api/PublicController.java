package com.isaat.site.api;

import com.isaat.site.Proprietes;
import com.isaat.site.api.Dto.*;
import com.isaat.site.domain.Publication;
import com.isaat.site.repo.Depots.*;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

/** Pages publiques : aucune connexion requise. */
@RestController
@RequestMapping("/api")
public class PublicController {
    private final Proprietes props;
    private final DepartementRepo departements;
    private final FormationRepo formations;
    private final PublicationRepo publications;
    private final FaqRepo faq;

    public PublicController(Proprietes props, DepartementRepo d, FormationRepo f, PublicationRepo p, FaqRepo faq) {
        this.props = props; this.departements = d; this.formations = f; this.publications = p; this.faq = faq;
    }

    @GetMapping("/ecole")
    Ecole ecole() {
        var e = props.ecole();
        return new Ecole(e.nom(), e.presentation(), e.adresse(), e.email(), e.telephone());
    }

    @GetMapping("/offre")
    List<DepartementDto> offre() {
        Map<Long, List<FormationResume>> parDept = formations.findAllByOrderByNomAsc().stream()
                .collect(Collectors.groupingBy(f -> f.departement.id,
                        Collectors.mapping(FormationResume::de, Collectors.toList())));
        return departements.findAll().stream()
                .sorted((a, b) -> a.nom.compareToIgnoreCase(b.nom))
                .map(d -> new DepartementDto(d.id, d.nom, d.description, parDept.getOrDefault(d.id, List.of())))
                .toList();
    }

    @GetMapping("/formations/{id}")
    FormationDto formation(@PathVariable Long id) {
        return formations.findById(id).map(FormationDto::de)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "INTROUVABLE", "Cette formation n'existe pas ou n'existe plus."));
    }

    @GetMapping("/publications")
    Pagee<PublicationResume> publications(@RequestParam(required = false) Publication.Type type,
                                          @RequestParam(defaultValue = "0") int page,
                                          @RequestParam(defaultValue = "10") int size) {
        var pr = PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), 50));
        var res = type == null
                ? publications.findByEtatOrderByDatePublicationDesc(Publication.Etat.PUBLIE, pr)
                : publications.findByEtatAndTypeOrderByDatePublicationDesc(Publication.Etat.PUBLIE, type, pr);
        return Pagee.de(res.map(PublicationResume::de));
    }

    @GetMapping("/publications/{id}")
    PublicationDto publication(@PathVariable Long id) {
        return publications.findByIdAndEtat(id, Publication.Etat.PUBLIE).map(PublicationDto::de)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "INTROUVABLE", "Cette publication n'existe plus ou n'est plus publiée."));
    }

    @GetMapping("/faq")
    List<FaqDto> faq() {
        return faq.findAllByOrderByThemeAscIdAsc().stream().map(FaqDto::de).toList();
    }

    @GetMapping("/recherche")
    Recherche recherche(@RequestParam(defaultValue = "") String q) {
        String terme = q.trim();
        if (terme.isEmpty()) return new Recherche(List.of(), List.of());
        return new Recherche(
                formations.rechercher(terme).stream().map(FormationResume::de).toList(),
                publications.rechercher(terme).stream().map(PublicationResume::de).toList());
    }
}
