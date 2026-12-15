package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface OffreHistoriqueRepository extends JpaRepository<OffreHistorique, UUID> {
    List<OffreHistorique> findByOffreIdOrderByDateActionDesc(UUID offreId);
}
