package com.isaat.site.domain;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "jeton_reinitialisation")
public class JetonReinitialisation {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    @ManyToOne(optional = false, fetch = FetchType.LAZY)
    @JoinColumn(name = "utilisateur_id")
    public Utilisateur utilisateur;
    @Column(nullable = false, unique = true, length = 64)
    public String empreinte;
    @Column(name = "expire_a", nullable = false)
    public LocalDateTime expireA;
    @Column(name = "cree_a", nullable = false)
    public LocalDateTime creeA;
}
