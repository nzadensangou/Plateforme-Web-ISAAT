package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ReleveAnnuelRepository extends JpaRepository<ReleveAnnuel, UUID> {
    Optional<ReleveAnnuel> findByEtudiantIdAndAnneeAcademiqueAndStatut(UUID etudiantId, String anneeAcademique, ReleveAnnuel.Statut statut);
    Optional<ReleveAnnuel> findByEtudiantIdAndAnneeAcademique(UUID etudiantId, String anneeAcademique);
    List<ReleveAnnuel> findByEtudiantIdAndStatut(UUID etudiantId, ReleveAnnuel.Statut statut);
}
