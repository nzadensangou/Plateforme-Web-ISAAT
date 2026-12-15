package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface FaqRevisionRepository extends JpaRepository<FaqRevision, UUID> {
    List<FaqRevision> findByFaqItemIdOrderByCreeLeDesc(UUID faqItemId);
}
