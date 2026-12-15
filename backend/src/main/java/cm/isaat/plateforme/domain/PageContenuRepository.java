package cm.isaat.plateforme.domain;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.UUID;
public interface PageContenuRepository extends JpaRepository<PageContenu, UUID> {
    Optional<PageContenu> findBySlug(String slug);
    Optional<PageContenu> findBySlugAndStatut(String slug, PageContenu.Statut statut);
}
