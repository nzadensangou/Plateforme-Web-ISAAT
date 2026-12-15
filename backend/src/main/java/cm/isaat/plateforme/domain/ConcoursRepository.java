package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface ConcoursRepository extends JpaRepository<Concours, UUID> {
    java.util.List<Concours> findByStatutOrderByAnneeDesc(cm.isaat.plateforme.domain.Concours.Statut statut);
}
