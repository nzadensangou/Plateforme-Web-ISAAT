package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface NoteRepository extends JpaRepository<Note, UUID> {
    List<Note> findByEtudiantId(UUID etudiantId);
    List<Note> findByEvaluationId(UUID evaluationId);
    Optional<Note> findByEtudiantIdAndEvaluationId(UUID etudiantId, UUID evaluationId);
}
