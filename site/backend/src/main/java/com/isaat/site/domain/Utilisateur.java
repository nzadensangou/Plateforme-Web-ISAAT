package com.isaat.site.domain;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/** Compte du site. Les classes Etudiant et Administrateur en héritent. */
@Entity
@Table(name = "utilisateur")
@Inheritance(strategy = InheritanceType.JOINED)
public abstract class Utilisateur {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    public String nom;
    public String prenom;
    public String email;
    @Column(name = "mot_de_passe_hache")
    public String motDePasseHache;
    @Column(name = "langue_preferee")
    public String languePreferee = "fr";
    public boolean actif = true;
    @Column(name = "echecs_connexion")
    public int echecsConnexion;
    @Column(name = "bloque_jusqua")
    public LocalDateTime bloqueJusqua;

    public abstract String role();
}
