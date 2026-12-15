package cm.isaat.plateforme.audit;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.UUID;

public interface AuditLogRepository extends JpaRepository<AuditLog, UUID> {

    @Query("""
            select a from AuditLog a
            where (:action is null or a.action = :action)
              and (:actor is null or a.actorUsername = :actor)
            order by a.occurredAt desc
            """)
    Page<AuditLog> search(@Param("action") String action, @Param("actor") String actor, Pageable pageable);

    @Query("""
            select a from AuditLog a
            where a.action like 'NOTE_%'
              and (:actor is null or a.actorUsername = :actor)
            order by a.occurredAt desc
            """)
    Page<AuditLog> searchNotes(@Param("actor") String actor, Pageable pageable);
}
