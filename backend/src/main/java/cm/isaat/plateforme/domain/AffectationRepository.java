package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface AffectationRepository extends JpaRepository<Affectation, UUID> {
    java.util.List<Affectation> findByEnseignantId(UUID enseignantId);
    java.util.Optional<Affectation> findFirstByMatiereIdAndFiliereIdAndNiveau(UUID matiereId, UUID filiereId, String niveau);
}
