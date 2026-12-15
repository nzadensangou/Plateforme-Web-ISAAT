package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface FaqItemRepository extends JpaRepository<FaqItem, UUID> {
    java.util.List<FaqItem> findByPublieTrueOrderByOrdreAffichageAsc();
}
