package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.UUID;

public interface EntrepriseRepository extends JpaRepository<Entreprise, UUID> {
    Optional<Entreprise> findByUserAccountUsername(String username);
    Optional<Entreprise> findByRaisonSocialeIgnoreCase(String raisonSociale);
}
