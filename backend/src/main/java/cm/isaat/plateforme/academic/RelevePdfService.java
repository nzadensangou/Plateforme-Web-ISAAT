package cm.isaat.plateforme.academic;

import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Locale;

@Service
public class RelevePdfService {
    private final AcademicService academicService;

    public RelevePdfService(AcademicService academicService) {
        this.academicService = academicService;
    }

    public byte[] generate(String username, String annee) {
        return build(academicService.releve(username, annee));
    }

    public static byte[] build(AcademicDtos.ReleveDto releve) {
        StringBuilder content = new StringBuilder();
        text(content, 50, 790, 16, "F2", "ISAAT - Releve annuel");
        text(content, 50, 768, 10, "F1", "Document informatif, non officiel");
        text(content, 50, 738, 12, "F2", releve.prenom() + " " + releve.nom());
        text(content, 50, 720, 10, "F1", "Matricule : " + releve.matricule());
        text(content, 50, 705, 10, "F1", "Filiere : " + releve.filiere() + " - Niveau : " + releve.niveau());
        text(content, 50, 690, 10, "F1", "Annee academique : " + releve.anneeAcademique());
        text(content, 50, 672, 11, "F2", "Moyenne : " + format(releve.moyenne()) + "/20");
        text(content, 250, 672, 11, "F2", "Rang : " + (releve.rang() == null ? "-" : releve.rang()) + (releve.effectifClasse() == null ? "" : " / " + releve.effectifClasse()));
        if (releve.datePublication() != null) {
            text(content, 50, 656, 9, "F1", "Publie le " + releve.datePublication().toString());
        }
        text(content, 50, 632, 10, "F2", "Notes");
        int y = 612;
        for (AcademicDtos.NoteDto note : releve.notes()) {
            if (y < 70) break;
            text(content, 50, y, 9, "F1", note.matiere() + " - " + note.evaluation());
            text(content, 500, y, 9, "F2", format(note.valeur()) + "/20");
            y -= 18;
        }
        text(content, 50, 40, 8, "F1", "ISAAT - Plateforme academique");

        byte[] stream = content.toString().getBytes(StandardCharsets.ISO_8859_1);
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        int[] offsets = new int[7];
        write(out, "%PDF-1.4\n");
        offsets[1] = out.size();
        write(out, "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
        offsets[2] = out.size();
        write(out, "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");
        offsets[3] = out.size();
        write(out, "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n");
        offsets[4] = out.size();
        write(out, "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n");
        offsets[5] = out.size();
        write(out, "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n");
        offsets[6] = out.size();
        write(out, "6 0 obj\n<< /Length " + stream.length + " >>\nstream\n");
        out.writeBytes(stream);
        write(out, "\nendstream\nendobj\n");
        int xref = out.size();
        write(out, "xref\n0 7\n0000000000 65535 f \n");
        for (int i = 1; i < offsets.length; i++) {
            write(out, String.format(Locale.ROOT, "%010d 00000 n \n", offsets[i]));
        }
        write(out, "trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF\n");
        return out.toByteArray();
    }

    private static void text(StringBuilder sb, int x, int y, int size, String font, String value) {
        sb.append('/').append(font).append(' ').append(size).append(" Tf\n")
                .append("1 0 0 1 ").append(x).append(' ').append(y).append(" Tm\n(")
                .append(escape(value == null ? "" : value)).append(") Tj\n");
    }

    private static String escape(String value) {
        return value.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)");
    }

    private static String format(java.math.BigDecimal value) {
        return value == null ? "-" : value.toPlainString();
    }

    private static void write(ByteArrayOutputStream out, String value) {
        out.writeBytes(value.getBytes(StandardCharsets.ISO_8859_1));
    }
}
