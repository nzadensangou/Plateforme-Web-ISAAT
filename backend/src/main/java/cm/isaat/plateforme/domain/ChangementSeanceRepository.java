package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public interface ChangementSeanceRepository extends JpaRepository<ChangementSeance, UUID> {
    List<ChangementSeance> findByDateChangementAfterOrderByDateChangementDesc(Instant since);
}
