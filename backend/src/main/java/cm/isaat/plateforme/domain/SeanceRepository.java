package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface SeanceRepository extends JpaRepository<Seance, UUID> {
    List<Seance> findByFiliereIdAndNiveauAndDateSeanceBetweenOrderByDateSeanceAscHeureDebutAsc(
            UUID filiereId, String niveau, LocalDate from, LocalDate to);
    Optional<Seance> findFirstByFiliereIdAndNiveauAndDateSeanceGreaterThanEqualAndStatutOrderByDateSeanceAscHeureDebutAsc(
            UUID filiereId, String niveau, LocalDate from, Seance.Statut statut);
}
