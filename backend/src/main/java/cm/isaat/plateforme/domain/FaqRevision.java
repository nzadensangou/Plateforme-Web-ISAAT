package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "faq_revision")
public class FaqRevision {
    @Id private UUID id;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "faq_item_id", nullable = false) private FaqItem faqItem;
    @Column(name="question_fr", nullable=false,length=300) private String questionFr;
    @Column(name="question_en", length=300) private String questionEn;
    @Column(name="reponse_fr", nullable=false,columnDefinition="TEXT") private String reponseFr;
    @Column(name="reponse_en", columnDefinition="TEXT") private String reponseEn;
    @Column(length=80) private String categorie;
    @Column(nullable=false) private boolean publie;
    @Column(length=120) private String note;
    @Column(name="cree_le", nullable=false) private Instant creeLe = Instant.now();
    @Column(name="cree_par", length=120) private String creePar;
    protected FaqRevision() {}
    public FaqRevision(UUID id, FaqItem faqItem, String questionFr, String questionEn, String reponseFr, String reponseEn, String categorie, boolean publie, String note, String creePar) {
        this.id=id; this.faqItem=faqItem; this.questionFr=questionFr; this.questionEn=questionEn; this.reponseFr=reponseFr; this.reponseEn=reponseEn; this.categorie=categorie; this.publie=publie; this.note=note; this.creePar=creePar;
    }
    public UUID getId(){return id;} public FaqItem getFaqItem(){return faqItem;} public String getQuestionFr(){return questionFr;} public String getQuestionEn(){return questionEn;}
    public String getReponseFr(){return reponseFr;} public String getReponseEn(){return reponseEn;} public String getCategorie(){return categorie;} public boolean isPublie(){return publie;}
    public String getNote(){return note;} public Instant getCreeLe(){return creeLe;} public String getCreePar(){return creePar;}
}
