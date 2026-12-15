package cm.isaat.plateforme.student;

import cm.isaat.plateforme.academic.AcademicDtos;
import cm.isaat.plateforme.academic.AcademicService;
import cm.isaat.plateforme.academic.RelevePdfService;
import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/student")
public class StudentController {
    private final AcademicService service;
    private final RelevePdfService pdfService;

    public StudentController(AcademicService service, RelevePdfService pdfService) {
        this.service = service;
        this.pdfService = pdfService;
    }

    @GetMapping("/me")
    public AcademicDtos.StudentMe me(@AuthenticationPrincipal Jwt jwt) {
        return service.me(jwt.getSubject());
    }

    @GetMapping("/planning")
    public List<AcademicDtos.SeanceDto> planning(@AuthenticationPrincipal Jwt jwt,
                                                 @RequestParam(required = false) LocalDate from,
                                                 @RequestParam(required = false) LocalDate to) {
        LocalDate start = from == null ? LocalDate.now() : from;
        LocalDate end = to == null ? start.plusDays(30) : to;
        return service.planning(jwt.getSubject(), start, end);
    }

    @GetMapping("/changements")
    public List<AcademicDtos.ChangementDto> changements(@AuthenticationPrincipal Jwt jwt) {
        return service.changements(jwt.getSubject());
    }

    @GetMapping("/notes")
    public List<AcademicDtos.NoteDto> notes(@AuthenticationPrincipal Jwt jwt) {
        return service.notes(jwt.getSubject());
    }

    @GetMapping("/releve")
    public AcademicDtos.ReleveDto releve(@AuthenticationPrincipal Jwt jwt,
                                         @RequestParam(required = false) String annee) {
        return service.releve(jwt.getSubject(), annee);
    }

    @GetMapping("/absences")
    public List<AcademicDtos.AbsenceDto> absences(@AuthenticationPrincipal Jwt jwt) {
        return service.absences(jwt.getSubject());
    }

    @GetMapping(value = "/releve.pdf", produces = MediaType.APPLICATION_PDF_VALUE)
    public ResponseEntity<byte[]> relevePdf(@AuthenticationPrincipal Jwt jwt,
                                            @RequestParam(required = false) String annee) {
        AcademicDtos.ReleveDto releve = service.releve(jwt.getSubject(), annee);
        String filename = releve.matricule().replaceAll("[^A-Za-z0-9_-]", "_");
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"releve-" + filename + ".pdf\"")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdfService.build(releve));
    }

    @PutMapping("/notifications")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void notifications(@AuthenticationPrincipal Jwt jwt, @Valid @RequestBody AcademicDtos.NotificationRequest request) {
        service.updateNotifications(jwt.getSubject(), request.annoncesUrgentesParEmail());
    }
}
