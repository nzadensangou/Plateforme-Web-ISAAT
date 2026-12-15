package cm.isaat.plateforme.security;

import cm.isaat.plateforme.audit.AuditService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.stereotype.Component;

@Component
public class SecurityAuditEvents {
    private final AuditService audit;

    public SecurityAuditEvents(AuditService audit) {
        this.audit = audit;
    }

    public void loginSuccess(String username, String role, HttpServletRequest request) {
        audit.record(username, role, "AUTH_LOGIN", "USER", username, "SUCCESS", null, ip(request));
    }

    public void loginFailure(String username, HttpServletRequest request, String reason) {
        audit.record(username, null, "AUTH_LOGIN", "USER", username, "FAILURE", reason, ip(request));
    }

    public void logout(String username, HttpServletRequest request) {
        audit.record(username, null, "AUTH_LOGOUT", "USER", username, "SUCCESS", null, ip(request));
    }

    public void passwordChanged(String username, HttpServletRequest request) {
        audit.record(username, null, "AUTH_PASSWORD_CHANGED", "USER", username, "SUCCESS", null, ip(request));
    }

    private String ip(HttpServletRequest request) {
        if (request == null) return null;
        String forwarded = request.getHeader("X-Forwarded-For");
        if (forwarded != null && !forwarded.isBlank()) return forwarded.split(",")[0].trim();
        return request.getRemoteAddr();
    }
}
