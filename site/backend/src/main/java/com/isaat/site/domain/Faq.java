package com.isaat.site.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "faq")
public class Faq {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    public String question;
    @Column(columnDefinition = "text")
    public String reponse;
    public String theme;
}
