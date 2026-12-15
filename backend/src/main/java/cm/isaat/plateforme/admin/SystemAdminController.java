package cm.isaat.plateforme.admin;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/system")
public class SystemAdminController {
    private final AdminService service;

    public SystemAdminController(AdminService service) {
        this.service = service;
    }

    @GetMapping("/personnel")
    public List<AdminDtos.PersonnelAccountResponse> listPersonnel() { return service.listPersonnelAccounts(); }

    @PostMapping("/personnel")
    @ResponseStatus(HttpStatus.CREATED)
    public AdminDtos.PersonnelAccountResponse createPersonnel(@AuthenticationPrincipal Jwt jwt, @Valid @RequestBody AdminDtos.PersonnelAccountRequest request) {
        return service.createPersonnelAccount(request, jwt.getSubject());
    }
}
