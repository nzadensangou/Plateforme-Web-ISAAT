package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface DepartementRepository extends JpaRepository<Departement, UUID> {}
