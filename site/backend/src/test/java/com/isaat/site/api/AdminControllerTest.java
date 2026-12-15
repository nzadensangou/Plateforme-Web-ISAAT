package com.isaat.site.api;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;

import com.isaat.site.domain.Etudiant;
import com.isaat.site.domain.Formation;
import com.isaat.site.repo.Depots.DepartementRepo;
import com.isaat.site.repo.Depots.EmploiRepo;
import com.isaat.site.repo.Depots.EtudiantRepo;
import com.isaat.site.repo.Depots.FaqRepo;
import com.isaat.site.repo.Depots.FormationRepo;
import com.isaat.site.repo.Depots.PublicationRepo;
import com.isaat.site.repo.Depots.UtilisateurRepo;
import com.isaat.site.service.JetonMotDePasseService;
import com.isaat.site.service.Stockage;
import java.util.Optional;
import org.hibernate.exception.ConstraintViolationException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;

@ExtendWith(MockitoExtension.class)
class AdminControllerTest {
    @Mock PublicationRepo publications;
    @Mock FaqRepo faq;
    @Mock FormationRepo formations;
    @Mock EmploiRepo emplois;
    @Mock DepartementRepo departements;
    @Mock EtudiantRepo etudiants;
    @Mock UtilisateurRepo utilisateurs;
    @Mock Stockage stockage;
    @Mock PasswordEncoder encodeur;
    @Mock JetonMotDePasseService jetons;

    AdminController controller;

    @BeforeEach
    void preparer() {
        controller = new AdminController(publications, faq, formations, emplois, departements,
                etudiants, utilisateurs, stockage, encodeur, jetons);
    }

    @ParameterizedTest
    @CsvSource({
        "uq_utilisateur_email_insensible, EMAIL_DEJA_UTILISE",
        "uq_etudiant_matricule_insensible, MATRICULE_DEJA_UTILISE"
    })
    void uneCollisionConcurrenteDeCompteRetourneUnConflit(String contrainte, String code) {
        Formation formation = new Formation();
        formation.id = 1L;
        when(formations.findById(1L)).thenReturn(Optional.of(formation));
        when(utilisateurs.existsByEmailIgnoreCase("qa@isaat.test")).thenReturn(false);
        when(etudiants.existsByMatriculeIgnoreCase("QA001")).thenReturn(false);
        when(encodeur.encode(anyString())).thenReturn("hachage");
        ConstraintViolationException cause = new ConstraintViolationException("doublon", null, contrainte);
        when(etudiants.saveAndFlush(any(Etudiant.class)))
                .thenThrow(new DataIntegrityViolationException("doublon", cause));

        ApiException erreur = assertThrows(ApiException.class, () -> controller.creerEtudiant(
                new AdminController.EtudiantEntree("Test", "QA", "qa@isaat.test", "QA001", 1L)));

        assertEquals(HttpStatus.CONFLICT, erreur.statut);
        assertEquals(code, erreur.code);
    }
}
