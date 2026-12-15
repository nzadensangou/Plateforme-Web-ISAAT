package cm.isaat.plateforme.domain;

import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "faq_item")
public class FaqItem {
    @Id private UUID id;
    @Column(name="question_fr", nullable=false,length=300) private String questionFr;
    @Column(name="question_en", length=300) private String questionEn;
    @Column(name="reponse_fr", nullable=false,columnDefinition="TEXT") private String reponseFr;
    @Column(name="reponse_en", columnDefinition="TEXT") private String reponseEn;
    @Column(length=80) private String categorie;
    @Column(name="ordre_affichage", nullable=false) private int ordreAffichage = 0;
    @Column(nullable=false) private boolean publie = true;
    @Column(name="maj_le", nullable=false) private java.time.Instant majLe = java.time.Instant.now();
    @Column(name="maj_par", length=120) private String majPar;
    protected FaqItem() {}
    public FaqItem(UUID id,String questionFr,String questionEn,String reponseFr,String reponseEn,String categorie,int ordreAffichage,boolean publie){
        this.id=id; this.questionFr=questionFr; this.questionEn=questionEn; this.reponseFr=reponseFr; this.reponseEn=reponseEn; this.categorie=categorie; this.ordreAffichage=ordreAffichage; this.publie=publie;
    }
    public UUID getId(){return id;} public String getQuestionFr(){return questionFr;} public String getQuestionEn(){return questionEn;}
    public String getReponseFr(){return reponseFr;} public String getReponseEn(){return reponseEn;} public String getCategorie(){return categorie;}
    public int getOrdreAffichage(){return ordreAffichage;} public boolean isPublie(){return publie;}
    public java.time.Instant getMajLe(){return majLe;} public String getMajPar(){return majPar;}
    public void update(String questionFr,String questionEn,String reponseFr,String reponseEn,String categorie,int ordreAffichage,boolean publie,String actor){
        this.questionFr=questionFr; this.questionEn=questionEn; this.reponseFr=reponseFr; this.reponseEn=reponseEn; this.categorie=categorie; this.ordreAffichage=ordreAffichage; this.publie=publie; this.majLe=java.time.Instant.now(); this.majPar=actor;
    }
    public void publish(String actor){ this.publie=true; this.majLe=java.time.Instant.now(); this.majPar=actor; }
    public void draft(String actor){ this.publie=false; this.majLe=java.time.Instant.now(); this.majPar=actor; }
    public void restore(String questionFr,String questionEn,String reponseFr,String reponseEn,String categorie,boolean publie,String actor){
        this.questionFr=questionFr; this.questionEn=questionEn; this.reponseFr=reponseFr; this.reponseEn=reponseEn; this.categorie=categorie; this.publie=publie; this.majLe=java.time.Instant.now(); this.majPar=actor;
    }
}
