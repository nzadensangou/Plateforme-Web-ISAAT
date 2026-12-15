package com.isaat.site.domain;

import jakarta.persistence.*;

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

    public abstract String role();
}
