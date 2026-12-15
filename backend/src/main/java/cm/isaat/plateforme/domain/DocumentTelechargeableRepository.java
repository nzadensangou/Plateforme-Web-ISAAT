package cm.isaat.plateforme.domain;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;
public interface DocumentTelechargeableRepository extends JpaRepository<DocumentTelechargeable, UUID> {
    List<DocumentTelechargeable> findByStatutOrderByCreeLeDesc(DocumentTelechargeable.Statut statut);
    List<DocumentTelechargeable> findAllByOrderByCreeLeDesc();
}
