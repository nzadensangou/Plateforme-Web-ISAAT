package com.isaat.site.repo;

import com.isaat.site.domain.*;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public final class Depots {
    private Depots() {}

    public interface DepartementRepo extends JpaRepository<Departement, Long> {
        List<Departement> findAllByOrderByNomAsc();
    }

    public interface FormationRepo extends JpaRepository<Formation, Long> {
        List<Formation> findAllByOrderByNomAsc();
        boolean existsByDepartementId(Long departementId);

        @Query(value = """
            SELECT * FROM formation
            WHERE to_tsvector('french', nom || ' ' || coalesce(niveau,'') || ' ' || coalesce(programme,'') || ' ' || coalesce(conditions_admission,''))
                  @@ plainto_tsquery('french', :q)
            ORDER BY nom""", nativeQuery = true)
        List<Formation> rechercher(@Param("q") String q);
    }

    public interface EmploiRepo extends JpaRepository<EmploiDuTemps, Long> {
        Optional<EmploiDuTemps> findByFormationId(Long formationId);
    }

    public interface PublicationRepo extends JpaRepository<Publication, Long> {
        Page<Publication> findByEtatOrderByDatePublicationDesc(Publication.Etat etat, Pageable p);
        Page<Publication> findByEtatAndTypeOrderByDatePublicationDesc(Publication.Etat etat, Publication.Type type, Pageable p);
        Optional<Publication> findByIdAndEtat(Long id, Publication.Etat etat);
        List<Publication> findAllByOrderByIdDesc();

        @Query(value = """
            SELECT * FROM publication
            WHERE etat = 'PUBLIE'
              AND to_tsvector('french', titre || ' ' || contenu) @@ plainto_tsquery('french', :q)
            ORDER BY date_publication DESC""", nativeQuery = true)
        List<Publication> rechercher(@Param("q") String q);
    }

    public interface FaqRepo extends JpaRepository<Faq, Long> {
        List<Faq> findAllByOrderByThemeAscIdAsc();
    }

    public interface UtilisateurRepo extends JpaRepository<Utilisateur, Long> {
        Optional<Utilisateur> findByEmailIgnoreCase(String email);
        boolean existsByEmailIgnoreCase(String email);
    }

    public interface EtudiantRepo extends JpaRepository<Etudiant, Long> {
        List<Etudiant> findAllByOrderByNomAscPrenomAsc();
        boolean existsByMatriculeIgnoreCase(String matricule);
        boolean existsByFormationId(Long formationId);
    }

    public interface JetonReinitialisationRepo extends JpaRepository<JetonReinitialisation, Long> {
        @EntityGraph(attributePaths = "utilisateur")
        Optional<JetonReinitialisation> findByEmpreinteAndExpireAAfter(String empreinte, java.time.LocalDateTime maintenant);
        void deleteAllByUtilisateurId(Long utilisateurId);
        void deleteAllByExpireABefore(java.time.LocalDateTime maintenant);
    }
}
