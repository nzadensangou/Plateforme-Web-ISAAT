package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface EtudiantRepository extends JpaRepository<Etudiant, UUID> {
    java.util.Optional<Etudiant> findByMatricule(String matricule);
    java.util.Optional<Etudiant> findByUserAccountId(UUID userAccountId);
    java.util.Optional<Etudiant> findByUserAccountUsername(String username);
    boolean existsByMatricule(String matricule);
    java.util.List<Etudiant> findByFiliereIdAndNiveau(UUID filiereId, String niveau);
}
