package cm.isaat.plateforme.audit;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.UUID;

@Service
public class AuditService {
    private final AuditLogRepository repository;

    public AuditService(AuditLogRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public void record(String actorUsername, String actorRole, String action, String targetType, String targetId,
                       String outcome, String details, String ipAddress) {
        AuditLog entry = new AuditLog(
                UUID.randomUUID(),
                Instant.now(),
                actorUsername,
                actorRole,
                action,
                targetType,
                targetId,
                outcome,
                details,
                ipAddress
        );
        repository.save(entry);
    }

    @Transactional(readOnly = true)
    public Page<AuditLog> search(String action, String actor, int page, int size) {
        return repository.search(blankToNull(action), blankToNull(actor), PageRequest.of(Math.max(page, 0), clamp(size)));
    }

    @Transactional(readOnly = true)
    public Page<AuditLog> searchNotes(String actor, int page, int size) {
        return repository.searchNotes(blankToNull(actor), PageRequest.of(Math.max(page, 0), clamp(size)));
    }

    private static String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }

    private static int clamp(int size) {
        return Math.max(1, Math.min(size <= 0 ? 20 : size, 100));
    }
}
