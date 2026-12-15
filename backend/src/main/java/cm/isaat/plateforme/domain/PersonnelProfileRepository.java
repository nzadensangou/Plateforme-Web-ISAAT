package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface PersonnelProfileRepository extends JpaRepository<PersonnelProfile, UUID> {
    java.util.Optional<PersonnelProfile> findByUserAccountId(UUID userAccountId);
    java.util.Optional<PersonnelProfile> findByUserAccountUsername(String username);
}
