package com.isaat.site;

import org.springframework.boot.context.properties.ConfigurationProperties;

/** Réglages du site lus dans application.yml (préfixe isaat). */
@ConfigurationProperties(prefix = "isaat")
public record Proprietes(Ecole ecole, Jwt jwt, Notes notes, Stockage stockage, Seed seed) {
    public record Ecole(String nom, String presentation, String adresse, String email, String telephone) {}
    public record Jwt(String secret, int dureeMinutes, boolean cookieSecure) {}
    public record Notes(String url, boolean simulateur, int delaiMs) {}
    public record Stockage(String dossier) {}
    public record Seed(boolean demo) {}
}
