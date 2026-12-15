package cm.isaat.plateforme.academic;

import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertTrue;

class RelevePdfServiceTest {
    @Test
    void buildsValidPdfShell() {
        AcademicDtos.NoteDto note = new AcademicDtos.NoteDto(
                UUID.randomUUID(), UUID.randomUUID(), "Algorithmique", "DS1",
                new BigDecimal("14.5"), new BigDecimal("2"), Instant.parse("2026-01-10T10:00:00Z"));
        AcademicDtos.ReleveDto releve = new AcademicDtos.ReleveDto(
                UUID.randomUUID(), "24GI0001", "MBONGO", "Sandra", "Génie Informatique", "L1",
                "2025-2026", new BigDecimal("14.50"), 2, 28, "PUBLIE",
                Instant.parse("2026-01-20T10:00:00Z"), List.of(note));

        byte[] pdf = RelevePdfService.build(releve);
        String text = new String(pdf, StandardCharsets.ISO_8859_1);

        assertTrue(text.startsWith("%PDF-1.4"));
        assertTrue(text.contains("ISAAT - Releve annuel"));
        assertTrue(text.contains("trailer"));
        assertTrue(text.endsWith("%%EOF\n"));
        int marker = text.lastIndexOf("startxref\n");
        int offset = Integer.parseInt(text.substring(marker + 10, text.indexOf('\n', marker + 10)).trim());
        assertTrue(text.substring(offset).startsWith("xref"));
    }
}
