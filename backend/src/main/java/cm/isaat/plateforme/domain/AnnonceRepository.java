package cm.isaat.plateforme.domain;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface AnnonceRepository extends JpaRepository<Annonce, UUID> {
    java.util.List<Annonce> findByStatutOrderByPublieLeDesc(cm.isaat.plateforme.domain.Annonce.Statut statut);
}
