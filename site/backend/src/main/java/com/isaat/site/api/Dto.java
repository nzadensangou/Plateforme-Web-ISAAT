package com.isaat.site.api;

import com.isaat.site.domain.*;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.data.domain.Page;

/** Formes JSON renvoyées par l'API. */
public final class Dto {
    private Dto() {}

    public record Ecole(String nom, String presentation, String adresse, String email, String telephone) {}

    public record FormationResume(Long id, String nom, String niveau, String duree, String langue) {
        static FormationResume de(Formation f) { return new FormationResume(f.id, f.nom, f.niveau, f.duree, f.langue); }
    }
    public record DepartementDto(Long id, String nom, String description, List<FormationResume> formations) {}
    public record FormationDto(Long id, String nom, String niveau, String duree, String langue, String programme,
                               String conditionsAdmission, String fraisScolarite, String departement) {
        static FormationDto de(Formation f) {
            return new FormationDto(f.id, f.nom, f.niveau, f.duree, f.langue, f.programme,
                    f.conditionsAdmission, f.fraisScolarite, f.departement.nom);
        }
    }

    public record PublicationResume(Long id, String titre, String type, String etat, LocalDateTime datePublication, String extrait) {
        static PublicationResume de(Publication p) {
            String c = p.contenu == null ? "" : p.contenu;
            return new PublicationResume(p.id, p.titre, p.type.name(), p.etat.name(), p.datePublication,
                    c.length() > 160 ? c.substring(0, 160) + "…" : c);
        }
    }
    public record PublicationDto(Long id, String titre, String contenu, String type, String etat, LocalDateTime datePublication) {
        static PublicationDto de(Publication p) {
            return new PublicationDto(p.id, p.titre, p.contenu, p.type.name(), p.etat.name(), p.datePublication);
        }
    }
    public record Pagee<T>(List<T> elements, int page, int totalPages, long total) {
        static <T> Pagee<T> de(Page<T> p) { return new Pagee<>(p.getContent(), p.getNumber(), p.getTotalPages(), p.getTotalElements()); }
    }

    public record FaqDto(Long id, String question, String reponse, String theme) {
        static FaqDto de(Faq f) { return new FaqDto(f.id, f.question, f.reponse, f.theme); }
    }
    public record Recherche(List<FormationResume> formations, List<PublicationResume> publications) {}

    public record Profil(Long id, String nom, String prenom, String email, String role, String langue,
                         String matricule, String formation) {
        static Profil de(Utilisateur u) {
            if (u instanceof Etudiant e)
                return new Profil(e.id, e.nom, e.prenom, e.email, e.role(), e.languePreferee, e.matricule,
                        e.formation == null ? null : e.formation.nom);
            return new Profil(u.id, u.nom, u.prenom, u.email, u.role(), u.languePreferee, null, null);
        }
    }

    public record EmploiInfo(String formation, LocalDateTime dateMiseAJour) {}
    public record FormationAdmin(Long id, String nom, LocalDateTime emploiMisAJour) {}
    public record FormationGestion(Long id, String nom, String niveau, String duree, String langue, String programme,
                                   String conditionsAdmission, String fraisScolarite, Long departementId,
                                   String departement) {
        static FormationGestion de(Formation f) {
            return new FormationGestion(f.id, f.nom, f.niveau, f.duree, f.langue, f.programme,
                    f.conditionsAdmission, f.fraisScolarite, f.departement.id, f.departement.nom);
        }
    }
    public record EtudiantGestion(Long id, String nom, String prenom, String email, String matricule,
                                  Long formationId, String formation, boolean actif) {
        static EtudiantGestion de(Etudiant e) {
            return new EtudiantGestion(e.id, e.nom, e.prenom, e.email, e.matricule,
                    e.formation == null ? null : e.formation.id,
                    e.formation == null ? null : e.formation.nom, e.actif);
        }
    }
}
