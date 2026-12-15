package cm.isaat.plateforme.importing;

import cm.isaat.plateforme.common.BadRequestException;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class CsvImportService {
    public static final char SEMICOLON = ';';

    public CsvPreview preview(MultipartFile file, List<String> requiredHeaders) {
        ParsedCsv parsed = parse(file, requiredHeaders);
        return new CsvPreview(parsed.headers(), parsed.rows().size(), parsed.rows().stream().limit(20).toList(), parsed.errors());
    }

    public ParsedCsv parse(MultipartFile file, List<String> requiredHeaders) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Fichier CSV manquant");
        }
        String name = file.getOriginalFilename() == null ? "" : file.getOriginalFilename().toLowerCase();
        if (!name.endsWith(".csv")) {
            throw new BadRequestException("Le fichier doit être au format CSV");
        }
        try (BufferedReader reader = new BufferedReader(new InputStreamReader(file.getInputStream(), StandardCharsets.UTF_8))) {
            String headerLine = reader.readLine();
            if (headerLine == null) {
                throw new BadRequestException("Le fichier CSV est vide");
            }
            headerLine = stripBom(headerLine);
            List<String> headers = parseLine(headerLine);
            List<String> errors = new ArrayList<>();
            for (String required : requiredHeaders) {
                if (headers.stream().noneMatch(h -> h.equalsIgnoreCase(required))) {
                    errors.add("Colonne manquante: " + required);
                }
            }

            List<Map<String, String>> rows = new ArrayList<>();
            String line;
            int lineNo = 1;
            while ((line = reader.readLine()) != null) {
                lineNo++;
                if (line.isBlank()) continue;
                List<String> values = parseLine(line);
                Map<String, String> row = new LinkedHashMap<>();
                for (int i = 0; i < headers.size(); i++) {
                    String key = headers.get(i);
                    String value = i < values.size() ? values.get(i).trim() : "";
                    row.put(key, value);
                }
                boolean allEmpty = row.values().stream().allMatch(String::isBlank);
                if (allEmpty) continue;
                for (String required : requiredHeaders) {
                    String v = row.entrySet().stream()
                            .filter(e -> e.getKey().equalsIgnoreCase(required))
                            .map(Map.Entry::getValue)
                            .findFirst().orElse("");
                    if (v.isBlank()) {
                        errors.add("Ligne " + lineNo + ": champ obligatoire manquant (" + required + ")");
                    }
                }
                row.put("__lineNo", String.valueOf(lineNo));
                rows.add(row);
            }
            return new ParsedCsv(headers, rows, errors);
        } catch (IOException e) {
            throw new BadRequestException("Impossible de lire le fichier CSV");
        }
    }

    List<String> parseLine(String line) {
        List<String> out = new ArrayList<>();
        if (line == null) return out;
        StringBuilder current = new StringBuilder();
        boolean inQuotes = false;
        for (int i = 0; i < line.length(); i++) {
            char c = line.charAt(i);
            if (inQuotes) {
                if (c == '"') {
                    if (i + 1 < line.length() && line.charAt(i + 1) == '"') {
                        current.append('"');
                        i++;
                    } else {
                        inQuotes = false;
                    }
                } else {
                    current.append(c);
                }
            } else {
                if (c == '"') {
                    inQuotes = true;
                } else if (c == SEMICOLON) {
                    out.add(current.toString().trim());
                    current.setLength(0);
                } else {
                    current.append(c);
                }
            }
        }
        out.add(current.toString().trim());
        return out;
    }

    private static String stripBom(String s) {
        if (s != null && !s.isEmpty() && s.charAt(0) == '\uFEFF') return s.substring(1);
        return s;
    }

    public record CsvPreview(List<String> headers, int rowCount, List<Map<String, String>> sampleRows, List<String> errors) {
        public boolean valid() { return errors.isEmpty(); }
    }

    public record ParsedCsv(List<String> headers, List<Map<String, String>> rows, List<String> errors) {
        public boolean valid() { return errors.isEmpty(); }
    }
}
