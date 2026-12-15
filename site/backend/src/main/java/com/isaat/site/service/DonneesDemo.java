package com.isaat.site.service;

import com.isaat.site.domain.*;
import com.isaat.site.repo.Depots.*;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * Comptes et emploi du temps de démonstration, créés au premier démarrage si absents.
 * Les mots de passe sont des valeurs d'essai : désactiver avec isaat.seed.demo=false.
 */
@Component
@ConditionalOnProperty(prefix = "isaat.seed", name = "demo", havingValue = "true")
public class DonneesDemo implements CommandLineRunner {
    private final UtilisateurRepo utilisateurs;
    private final FormationRepo formations;
    private final EmploiRepo emplois;
    private final PasswordEncoder encoder;
    private final Stockage stockage;

    public DonneesDemo(UtilisateurRepo u, FormationRepo f, EmploiRepo e, PasswordEncoder enc, Stockage s) {
        this.utilisateurs = u; this.formations = f; this.emplois = e; this.encoder = enc; this.stockage = s;
    }

    @Override
    @Transactional
    public void run(String... args) {
        var formation = formations.findAllByOrderByNomAsc().stream()
                .filter(f -> f.nom.contains("logiciel")).findFirst()
                .or(() -> formations.findAllByOrderByNomAsc().stream().findFirst()).orElse(null);
        if (utilisateurs.findByEmailIgnoreCase("etudiant@isaat.test").isEmpty()) {
            Etudiant e = new Etudiant();
            e.nom = "Demo"; e.prenom = "Étudiant"; e.email = "etudiant@isaat.test";
            e.motDePasseHache = encoder.encode("etudiant123");
            e.matricule = "24A001"; e.formation = formation;
            utilisateurs.save(e);
        }
        if (utilisateurs.findByEmailIgnoreCase("admin@isaat.test").isEmpty()) {
            Administrateur a = new Administrateur();
            a.nom = "Demo"; a.prenom = "Administrateur"; a.email = "admin@isaat.test";
            a.motDePasseHache = encoder.encode("admin123");
            a.fonction = "Administration";
            utilisateurs.save(a);
        }
        if (formation != null && emplois.findByFormationId(formation.id).isEmpty()) {
            String nom = "emploi-du-temps-formation-" + formation.id + ".pdf";
            stockage.ecrire(nom, pdfExemple("Emploi du temps (demonstration) - " + formation.nom.replaceAll("[^\\x20-\\x7E]", "")));
            EmploiDuTemps edt = new EmploiDuTemps();
            edt.formation = formation; edt.fichierPdf = nom; edt.dateMiseAJour = LocalDateTime.now();
            emplois.save(edt);
        }
    }

    /** Petit PDF d'une page, écrit à la main pour ne pas ajouter de dépendance. */
    static byte[] pdfExemple(String texte) {
        String flux = "BT /F1 18 Tf 60 760 Td (" + texte.replace("(", "").replace(")", "").replace("\\", "") + ") Tj ET";
        String[] objets = {
            "<< /Type /Catalog /Pages 2 0 R >>",
            "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
            "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
            "<< /Length " + flux.length() + " >>\nstream\n" + flux + "\nendstream",
            "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"};
        StringBuilder sb = new StringBuilder("%PDF-1.4\n");
        int[] pos = new int[objets.length];
        for (int i = 0; i < objets.length; i++) {
            pos[i] = sb.length();
            sb.append(i + 1).append(" 0 obj\n").append(objets[i]).append("\nendobj\n");
        }
        int xref = sb.length();
        sb.append("xref\n0 ").append(objets.length + 1).append("\n0000000000 65535 f \n");
        for (int p : pos) sb.append(String.format("%010d 00000 n \n", p));
        sb.append("trailer\n<< /Size ").append(objets.length + 1).append(" /Root 1 0 R >>\nstartxref\n").append(xref).append("\n%%EOF\n");
        return sb.toString().getBytes(StandardCharsets.ISO_8859_1);
    }
}
