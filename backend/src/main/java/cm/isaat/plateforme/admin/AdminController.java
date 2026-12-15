package cm.isaat.plateforme.admin;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/admin")
public class AdminController {
    private final AdminService service;

    public AdminController(AdminService service) {
        this.service = service;
    }

    @GetMapping("/departements")
    public List<AdminDtos.DepartementResponse> listDepartements() { return service.listDepartements(); }
    @PostMapping("/departements")
    @ResponseStatus(HttpStatus.CREATED)
    public AdminDtos.DepartementResponse createDepartement(@Valid @RequestBody AdminDtos.DepartementRequest request) { return service.createDepartement(request); }
    @PutMapping("/departements/{id}")
    public AdminDtos.DepartementResponse updateDepartement(@PathVariable UUID id, @Valid @RequestBody AdminDtos.DepartementRequest request) { return service.updateDepartement(id, request); }

    @GetMapping("/filieres")
    public List<AdminDtos.FiliereResponse> listFilieres() { return service.listFilieres(); }
    @PostMapping("/filieres")
    @ResponseStatus(HttpStatus.CREATED)
    public AdminDtos.FiliereResponse createFiliere(@Valid @RequestBody AdminDtos.FiliereRequest request) { return service.createFiliere(request); }
    @PutMapping("/filieres/{id}")
    public AdminDtos.FiliereResponse updateFiliere(@PathVariable UUID id, @Valid @RequestBody AdminDtos.FiliereRequest request) { return service.updateFiliere(id, request); }

    @GetMapping("/matieres")
    public List<AdminDtos.MatiereResponse> listMatieres() { return service.listMatieres(); }
    @PostMapping("/matieres")
    @ResponseStatus(HttpStatus.CREATED)
    public AdminDtos.MatiereResponse createMatiere(@Valid @RequestBody AdminDtos.MatiereRequest request) { return service.createMatiere(request); }
    @PutMapping("/matieres/{id}")
    public AdminDtos.MatiereResponse updateMatiere(@PathVariable UUID id, @Valid @RequestBody AdminDtos.MatiereRequest request) { return service.updateMatiere(id, request); }

    @GetMapping("/salles")
    public List<AdminDtos.SalleResponse> listSalles() { return service.listSalles(); }
    @PostMapping("/salles")
    @ResponseStatus(HttpStatus.CREATED)
    public AdminDtos.SalleResponse createSalle(@Valid @RequestBody AdminDtos.SalleRequest request) { return service.createSalle(request); }
    @PutMapping("/salles/{id}")
    public AdminDtos.SalleResponse updateSalle(@PathVariable UUID id, @Valid @RequestBody AdminDtos.SalleRequest request) { return service.updateSalle(id, request); }

    @GetMapping("/etudiants")
    public List<AdminDtos.StudentResponse> listStudents() { return service.listStudents(); }
    @PostMapping("/etudiants")
    @ResponseStatus(HttpStatus.CREATED)
    public AdminDtos.StudentResponse createStudent(@AuthenticationPrincipal Jwt jwt, @Valid @RequestBody AdminDtos.StudentCreateRequest request) {
        return service.createStudent(request, jwt.getSubject());
    }
    @PostMapping("/etudiants/{id}/reset-password")
    public Map<String, String> resetStudentPassword(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id, @RequestBody Map<String, String> body) {
        String temp = body.getOrDefault("temporaryPassword", "");
        service.resetStudentPassword(id, temp, jwt.getSubject());
        return Map.of("status", "ok");
    }
    @PostMapping("/etudiants/import/preview")
    public cm.isaat.plateforme.importing.CsvImportService.CsvPreview previewStudentsImport(@RequestParam("file") MultipartFile file) { return service.previewStudentsCsv(file); }
    @PostMapping("/etudiants/import")
    public Map<String, Object> importStudents(@AuthenticationPrincipal Jwt jwt, @RequestParam("file") MultipartFile file,
                                              @RequestParam("defaultPassword") String defaultPassword) {
        return service.importStudentsCsv(file, defaultPassword, jwt.getSubject());
    }

    @GetMapping("/affectations")
    public List<AdminDtos.AffectationResponse> listAffectations() { return service.listAffectations(); }
    @PostMapping("/affectations")
    @ResponseStatus(HttpStatus.CREATED)
    public AdminDtos.AffectationResponse createAffectation(@Valid @RequestBody AdminDtos.AffectationRequest request) { return service.createAffectation(request); }

    @GetMapping("/personnel")
    public List<AdminDtos.PersonnelAccountResponse> listPersonnel() { return service.listPersonnelAccounts(); }
}
