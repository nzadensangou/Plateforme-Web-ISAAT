package cm.isaat.plateforme.admin;

import cm.isaat.plateforme.academic.AcademicDtos;
import cm.isaat.plateforme.academic.AcademicService;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/admin")
public class AcademicAdminController {
    private final AcademicService service;

    public AcademicAdminController(AcademicService service) {
        this.service = service;
    }

    @GetMapping("/notes/en-attente")
    public List<AcademicDtos.EnseignantNoteDto> notesEnAttente(@AuthenticationPrincipal Jwt jwt) {
        return service.notesEnAttente();
    }

    @PostMapping("/notes/valider")
    public Map<String, Object> validateNotes(@AuthenticationPrincipal Jwt jwt,
                                             @Valid @RequestBody AcademicDtos.MatiereRequest request) {
        return Map.of("validated", service.validateNotes(jwt.getSubject(), request.matiereId()));
    }

    @GetMapping("/absences")
    public List<AcademicDtos.AbsenceDto> absences(@AuthenticationPrincipal Jwt jwt) {
        return service.absences();
    }

    @PatchMapping("/absences/{id}/annuler")
    public Map<String, String> cancelAbsence(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id) {
        service.cancelAbsence(jwt.getSubject(), id);
        return Map.of("status", "ok");
    }

    @PostMapping("/releves/calculer")
    public AcademicDtos.ReleveDto calculateReleve(@AuthenticationPrincipal Jwt jwt,
                                                  @Valid @RequestBody AcademicDtos.ReleveRequest request) {
        return service.calculateReleve(jwt.getSubject(), request.etudiantId(), request.anneeAcademique());
    }

    @PostMapping("/releves/publier")
    public AcademicDtos.ReleveDto publishReleve(@AuthenticationPrincipal Jwt jwt,
                                                @Valid @RequestBody AcademicDtos.ReleveRequest request) {
        return service.publishReleve(jwt.getSubject(), request.etudiantId(), request.anneeAcademique());
    }

    @PatchMapping("/seances/{id}/salle")
    public Map<String, String> changeSalle(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id,
                                           @Valid @RequestBody AcademicDtos.SalleChangeRequest request) {
        service.changeSalle(jwt.getSubject(), id, request.salleId());
        return Map.of("status", "ok");
    }
}
