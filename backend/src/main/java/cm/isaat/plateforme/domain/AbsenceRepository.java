package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface AbsenceRepository extends JpaRepository<Absence, UUID> {
    List<Absence> findByEtudiantIdAndStatutOrderByDateSaisieDesc(UUID etudiantId, Absence.Statut statut);
    List<Absence> findBySeanceId(UUID seanceId);
    Optional<Absence> findByEtudiantIdAndSeanceId(UUID etudiantId, UUID seanceId);
}
