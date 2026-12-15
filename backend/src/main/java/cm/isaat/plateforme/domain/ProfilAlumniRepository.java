package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ProfilAlumniRepository extends JpaRepository<ProfilAlumni, UUID> {
    Optional<ProfilAlumni> findByUserAccountUsername(String username);
    Optional<ProfilAlumni> findByAncienEtudiantId(UUID ancienEtudiantId);
    List<ProfilAlumni> findByVisibleAnnuaireTrueOrderByPromotionDesc();
}
