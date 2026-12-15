package com.isaat.site.service;

import com.isaat.site.api.ApiException;
import com.isaat.site.domain.Etudiant;
import com.isaat.site.domain.JetonReinitialisation;
import com.isaat.site.domain.Utilisateur;
import com.isaat.site.repo.Depots.JetonReinitialisationRepo;
import com.isaat.site.repo.Depots.UtilisateurRepo;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.HexFormat;
import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.util.UriComponentsBuilder;

@Service
public class JetonMotDePasseService {
    private static final Logger LOG = LoggerFactory.getLogger(JetonMotDePasseService.class);
    private static final Duration DUREE_VALIDITE = Duration.ofMinutes(30);
    private static final SecureRandom ALEA = new SecureRandom();

    private final UtilisateurRepo utilisateurs;
    private final JetonReinitialisationRepo jetons;
    private final PasswordEncoder encodeur;
    private final JavaMailSender courriels;
    private final String urlBase;
    private final String expediteur;

    public JetonMotDePasseService(
            UtilisateurRepo utilisateurs,
            JetonReinitialisationRepo jetons,
            PasswordEncoder encodeur,
            JavaMailSender courriels,
            @Value("${isaat.mail.base-url}") String urlBase,
            @Value("${isaat.mail.expediteur}") String expediteur) {
        this.utilisateurs = utilisateurs;
        this.jetons = jetons;
        this.encodeur = encodeur;
        this.courriels = courriels;
        this.urlBase = urlBase;
        this.expediteur = expediteur;
    }

    @Transactional
    public void demanderReinitialisation(String email) {
        Optional<Utilisateur> cible = utilisateurs.findByEmailIgnoreCase(email.trim()).filter(u -> u.actif);
        if (cible.isEmpty()) return;

        Utilisateur utilisateur = cible.get();
        try {
            envoyerLien(utilisateur, "Réinitialiser votre mot de passe",
                    "Pour choisir un nouveau mot de passe, ouvrez ce lien :");
        } catch (MailException e) {
            LOG.error("Échec d'envoi d'un lien de réinitialisation pour le compte {}", utilisateur.id, e);
            jetons.deleteAllByUtilisateurId(utilisateur.id);
        }
    }

    @Transactional
    public void envoyerLienInitial(Etudiant etudiant) {
        try {
            envoyerLien(etudiant, "Créer votre mot de passe ISAAT",
                    "Votre compte étudiant est prêt. Choisissez votre mot de passe avec ce lien :");
        } catch (MailException e) {
            LOG.error("Échec d'envoi du lien initial pour le compte {}", etudiant.id, e);
            throw new ApiException(HttpStatus.SERVICE_UNAVAILABLE, "COURRIEL_INDISPONIBLE",
                    "Le courriel d'invitation n'a pas pu être envoyé. Réessayez plus tard.");
        }
    }

    @Transactional
    public void definirNouveauMotDePasse(String valeur, String nouveauMotDePasse) {
        String empreinte = empreinte(valeur);
        JetonReinitialisation jeton = jetons.findByEmpreinteAndExpireAAfter(empreinte, LocalDateTime.now())
                .orElseThrow(JetonMotDePasseService::lienInvalide);
        if (!jeton.utilisateur.actif) {
            jetons.delete(jeton);
            throw lienInvalide();
        }
        jeton.utilisateur.motDePasseHache = encodeur.encode(nouveauMotDePasse);
        utilisateurs.save(jeton.utilisateur);
        jetons.delete(jeton);
    }

    private void envoyerLien(Utilisateur utilisateur, String sujet, String introduction) {
        jetons.deleteAllByUtilisateurId(utilisateur.id);
        LocalDateTime maintenant = LocalDateTime.now();
        jetons.deleteAllByExpireABefore(maintenant);

        String valeur = nouvelleValeur();
        JetonReinitialisation jeton = new JetonReinitialisation();
        jeton.utilisateur = utilisateur;
        jeton.empreinte = empreinte(valeur);
        jeton.creeA = maintenant;
        jeton.expireA = maintenant.plus(DUREE_VALIDITE);
        jetons.save(jeton);

        String lien = UriComponentsBuilder.fromUriString(urlBase)
                .path("/reinitialiser-mot-de-passe")
                .queryParam("token", valeur)
                .build().toUriString();
        SimpleMailMessage courriel = new SimpleMailMessage();
        courriel.setFrom(expediteur);
        courriel.setTo(utilisateur.email);
        courriel.setSubject(sujet);
        courriel.setText("Bonjour " + utilisateur.prenom + ",\n\n" + introduction + "\n" + lien
                + "\n\nCe lien est valable 30 minutes et ne peut être utilisé qu'une fois.");
        courriels.send(courriel);
    }

    private static String nouvelleValeur() {
        byte[] aleatoire = new byte[32];
        ALEA.nextBytes(aleatoire);
        return java.util.Base64.getUrlEncoder().withoutPadding().encodeToString(aleatoire);
    }

    private static String empreinte(String valeur) {
        try {
            return HexFormat.of().formatHex(
                    MessageDigest.getInstance("SHA-256").digest(valeur.getBytes(StandardCharsets.UTF_8)));
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException("SHA-256 n'est pas disponible.", e);
        }
    }

    private static ApiException lienInvalide() {
        return new ApiException(HttpStatus.BAD_REQUEST, "LIEN_REINITIALISATION_INVALIDE",
                "Ce lien a expiré ou a déjà été utilisé. Demandez-en un nouveau.");
    }
}
