package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface PartenariatRepository extends JpaRepository<Partenariat, UUID> {
    List<Partenariat> findByAuteurIdAndAuteurType(UUID auteurId, Partenariat.AuteurType type);
    List<Partenariat> findByStatutOrderByCreeLeDesc(Partenariat.Statut statut);
}
