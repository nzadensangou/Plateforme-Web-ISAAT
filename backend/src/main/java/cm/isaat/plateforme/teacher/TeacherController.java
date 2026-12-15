package cm.isaat.plateforme.teacher;

import cm.isaat.plateforme.academic.AcademicDtos;
import cm.isaat.plateforme.academic.AcademicService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/teacher")
public class TeacherController {
    private final AcademicService service;

    public TeacherController(AcademicService service) {
        this.service = service;
    }

    @GetMapping("/matieres")
    public List<AcademicDtos.EnseignantMatiereDto> mesMatieres(@AuthenticationPrincipal Jwt jwt) {
        return service.mesMatieres(jwt.getSubject());
    }

    @GetMapping("/matieres/{id}/etudiants")
    public List<AcademicDtos.EtudiantCoursDto> etudiants(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id) {
        return service.etudiantsMatiere(jwt.getSubject(), id);
    }

    @GetMapping("/matieres/{id}/evaluations")
    public List<AcademicDtos.EvaluationDto> evaluations(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id) {
        return service.evaluations(jwt.getSubject(), id);
    }

    @PostMapping("/matieres/{id}/evaluations")
    @ResponseStatus(HttpStatus.CREATED)
    public AcademicDtos.EvaluationDto createEvaluation(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id,
                                                       @Valid @RequestBody AcademicDtos.EvaluationSaveRequest request) {
        return service.createEvaluation(jwt.getSubject(), id, request.intitule(), request.poids());
    }

    @PutMapping("/evaluations/{id}")
    public AcademicDtos.EvaluationDto updateEvaluation(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id,
                                                       @Valid @RequestBody AcademicDtos.EvaluationSaveRequest request) {
        return service.updateEvaluation(jwt.getSubject(), id, request.intitule(), request.poids());
    }

    @GetMapping("/notes")
    public List<AcademicDtos.EnseignantNoteDto> notes(@AuthenticationPrincipal Jwt jwt,
                                                      @RequestParam UUID evaluationId) {
        return service.teacherNotes(jwt.getSubject(), evaluationId);
    }

    @PostMapping("/notes")
    public AcademicDtos.EnseignantNoteDto saveNote(@AuthenticationPrincipal Jwt jwt,
                                                   @Valid @RequestBody AcademicDtos.NoteSaveRequest request) {
        return service.saveNote(jwt.getSubject(), request.etudiantId(), request.evaluationId(), request.valeur());
    }

    @PostMapping("/notes/soumettre")
    public Map<String, Object> submitNotes(@AuthenticationPrincipal Jwt jwt,
                                           @Valid @RequestBody AcademicDtos.MatiereRequest request) {
        return Map.of("submitted", service.submitNotes(jwt.getSubject(), request.matiereId()));
    }

    @GetMapping("/planning")
    public List<AcademicDtos.SeanceDto> planning(@AuthenticationPrincipal Jwt jwt,
                                                 @RequestParam(required = false) LocalDate from,
                                                 @RequestParam(required = false) LocalDate to) {
        LocalDate start = from == null ? LocalDate.now() : from;
        LocalDate end = to == null ? start.plusDays(30) : to;
        return service.teacherPlanning(jwt.getSubject(), start, end);
    }

    @PostMapping("/seances/{id}/absences")
    @ResponseStatus(HttpStatus.CREATED)
    public AcademicDtos.AbsenceDto absence(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id,
                                           @Valid @RequestBody AcademicDtos.AbsenceSaveRequest request) {
        return service.recordAbsence(jwt.getSubject(), id, request.etudiantId(), request.retard());
    }
}
