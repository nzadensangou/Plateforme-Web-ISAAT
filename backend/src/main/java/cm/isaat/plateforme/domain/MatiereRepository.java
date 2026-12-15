package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface MatiereRepository extends JpaRepository<Matiere, UUID> {
    java.util.List<Matiere> findByFiliereId(UUID filiereId);
}
