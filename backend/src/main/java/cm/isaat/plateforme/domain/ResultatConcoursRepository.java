package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface ResultatConcoursRepository extends JpaRepository<ResultatConcours, UUID> {
    java.util.List<ResultatConcours> findByConcoursIdAndStatut(UUID concoursId, cm.isaat.plateforme.domain.ResultatConcours.Statut statut);
    java.util.List<ResultatConcours> findByConcoursId(UUID concoursId);
}
