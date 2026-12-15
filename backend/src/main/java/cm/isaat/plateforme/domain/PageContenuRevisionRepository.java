package cm.isaat.plateforme.domain;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;
public interface PageContenuRevisionRepository extends JpaRepository<PageContenuRevision, UUID> {
    List<PageContenuRevision> findByPageIdOrderByCreeLeDesc(UUID pageId);
}
