package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface DemandeAlumniRepository extends JpaRepository<DemandeAlumni, UUID> {
    List<DemandeAlumni> findByStatutOrderByCreeLeDesc(DemandeAlumni.Statut statut);
}
