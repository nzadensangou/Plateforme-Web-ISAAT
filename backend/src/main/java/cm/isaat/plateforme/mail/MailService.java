package cm.isaat.plateforme.mail;

public interface MailService {
    void sendPlainText(String to, String subject, String body);
}
