package cm.isaat.plateforme.admin;

import cm.isaat.plateforme.audit.AuditLog;
import cm.isaat.plateforme.audit.AuditService;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1")
public class AuditAdminController {
    private final AuditService audit;

    public AuditAdminController(AuditService audit) {
        this.audit = audit;
    }

    @GetMapping("/admin/audit/notes")
    public Page<AuditLog> notes(@RequestParam(required = false) String actor,
                                @RequestParam(defaultValue = "0") int page,
                                @RequestParam(defaultValue = "20") int size) {
        return audit.searchNotes(actor, page, size);
    }

    @GetMapping("/system/audit/comptes")
    public Page<AuditLog> comptes(@RequestParam(required = false) String action,
                                  @RequestParam(required = false) String actor,
                                  @RequestParam(defaultValue = "0") int page,
                                  @RequestParam(defaultValue = "20") int size) {
        String effectiveAction = action == null || action.isBlank() ? null : action;
        return audit.search(effectiveAction, actor, page, size);
    }

    @GetMapping("/system/audit/connexions")
    public Page<AuditLog> connexions(@RequestParam(required = false) String actor,
                                     @RequestParam(defaultValue = "0") int page,
                                     @RequestParam(defaultValue = "20") int size) {
        return audit.search("AUTH_LOGIN", actor, page, size);
    }
}
