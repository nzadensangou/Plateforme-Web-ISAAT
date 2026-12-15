package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface FiliereRepository extends JpaRepository<Filiere, UUID> {
    java.util.List<Filiere> findByDepartementId(UUID departementId);
}
