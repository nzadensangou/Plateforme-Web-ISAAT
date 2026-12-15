package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface OffreRepository extends JpaRepository<Offre, UUID> {
    List<Offre> findByStatutOrderByDateLimiteAsc(Offre.Statut statut);
    List<Offre> findByAuteurIdAndAuteurType(UUID auteurId, Offre.AuteurType type);
    List<Offre> findByEntrepriseId(UUID entrepriseId);
}
