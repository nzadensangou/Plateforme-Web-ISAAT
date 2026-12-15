package com.isaat.site.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

import com.isaat.site.api.ApiException;
import com.isaat.site.domain.Etudiant;
import com.isaat.site.domain.JetonReinitialisation;
import com.isaat.site.repo.Depots.JetonReinitialisationRepo;
import com.isaat.site.repo.Depots.UtilisateurRepo;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.LocalDateTime;
import java.util.HexFormat;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.mail.MailSendException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.crypto.password.PasswordEncoder;

@ExtendWith(MockitoExtension.class)
class JetonMotDePasseServiceTest {
    @Mock UtilisateurRepo utilisateurs;
    @Mock JetonReinitialisationRepo jetons;
    @Mock PasswordEncoder encodeur;
    @Mock JavaMailSender courriels;

    JetonMotDePasseService service;

    @BeforeEach
    void preparer() {
        service = new JetonMotDePasseService(
                utilisateurs, jetons, encodeur, courriels, "http://localhost:5173", "no-reply@isaat.test");
    }

    @Test
    void demandeInconnueNeRevelePasLeCompteEtNenvoiePasDeCourriel() {
        when(utilisateurs.findByEmailIgnoreCase("inconnu@isaat.test")).thenReturn(Optional.empty());

        assertDoesNotThrow(() -> service.demanderReinitialisation(" inconnu@isaat.test "));

        verifyNoInteractions(jetons, courriels);
    }

    @Test
    void lienEstEnvoyeEtSeuleSonEmpreinteEstStockee() throws Exception {
        Etudiant etudiant = new Etudiant();
        etudiant.id = 42L;
        etudiant.email = "etudiant@isaat.test";
        etudiant.prenom = "Demo";
        when(utilisateurs.findByEmailIgnoreCase(etudiant.email)).thenReturn(Optional.of(etudiant));

        service.demanderReinitialisation(etudiant.email);

        ArgumentCaptor<JetonReinitialisation> jetonCapture = ArgumentCaptor.forClass(JetonReinitialisation.class);
        verify(jetons).save(jetonCapture.capture());
        ArgumentCaptor<SimpleMailMessage> courrielCapture = ArgumentCaptor.forClass(SimpleMailMessage.class);
        verify(courriels).send(courrielCapture.capture());
        String corps = courrielCapture.getValue().getText();
        String valeur = corps.substring(corps.indexOf("?token=") + 7).split("\\s")[0];
        String empreinte = HexFormat.of().formatHex(
                MessageDigest.getInstance("SHA-256").digest(valeur.getBytes(StandardCharsets.UTF_8)));

        assertEquals(empreinte, jetonCapture.getValue().empreinte);
        assertTrue(jetonCapture.getValue().expireA.isAfter(LocalDateTime.now()));
        assertTrue(jetonCapture.getValue().expireA.isBefore(LocalDateTime.now().plusMinutes(31)));
        assertTrue(corps.contains("30 minutes"));
        verify(jetons).deleteAllByUtilisateurId(etudiant.id);
    }

    @Test
    void lienValideChangeLeMotDePasseEtEstConsommeUneSeuleFois() throws Exception {
        String valeur = "un-jeton-de-test";
        String empreinte = HexFormat.of().formatHex(
                MessageDigest.getInstance("SHA-256").digest(valeur.getBytes(StandardCharsets.UTF_8)));
        Etudiant etudiant = new Etudiant();
        etudiant.id = 42L;
        etudiant.actif = true;
        JetonReinitialisation jeton = new JetonReinitialisation();
        jeton.utilisateur = etudiant;
        jeton.empreinte = empreinte;
        when(jetons.findByEmpreinteAndExpireAAfter(eq(empreinte), any(LocalDateTime.class)))
                .thenReturn(Optional.of(jeton));
        when(encodeur.encode("nouveau-secret")).thenReturn("hachage");

        service.definirNouveauMotDePasse(valeur, "nouveau-secret");

        assertEquals("hachage", etudiant.motDePasseHache);
        verify(utilisateurs).save(etudiant);
        verify(jetons).delete(jeton);
    }

    @Test
    void lienExpireOuDejaUtiliseEstRefuse() {
        when(jetons.findByEmpreinteAndExpireAAfter(anyString(), any(LocalDateTime.class)))
                .thenReturn(Optional.empty());

        ApiException erreur = assertThrows(ApiException.class,
                () -> service.definirNouveauMotDePasse("invalide", "nouveau-secret"));

        assertEquals("LIEN_REINITIALISATION_INVALIDE", erreur.code);
        verifyNoInteractions(encodeur);
    }

    @Test
    void indisponibiliteCourrielEstJournaliseeSansRevelerSiLeCompteExiste() {
        Etudiant etudiant = new Etudiant();
        etudiant.id = 42L;
        etudiant.email = "etudiant@isaat.test";
        when(utilisateurs.findByEmailIgnoreCase(etudiant.email)).thenReturn(Optional.of(etudiant));
        doThrow(new MailSendException("SMTP indisponible"))
                .when(courriels).send(any(SimpleMailMessage.class));

        assertDoesNotThrow(() -> service.demanderReinitialisation(etudiant.email));

        verify(jetons, times(2)).deleteAllByUtilisateurId(etudiant.id);
    }
}
