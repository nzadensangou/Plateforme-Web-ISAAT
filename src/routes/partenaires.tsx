import { createFileRoute } from "@tanstack/react-router";
import { Calendar, MapPin, Mail, Tag, ExternalLink, Clock } from "lucide-react";
import { Container, PageHero, SectionHeading, DemoNotice } from "@/components/site/primitives";
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/partenaires")({
  head: () => ({
    meta: pageMeta(
      "Offres de stage et partenaires",
      "Internship offers and partners showcase page for ISSAT. Demonstration content with fictional examples.",
    ),
  }),
  component: PartenairesPage,
});

interface InternshipOffer {
  id: string;
  company: string;
  companyEn: string;
  logo: string; // placeholder - using emoji or initial
  title: string;
  titleEn: string;
  field: string;
  fieldEn: string;
  level: "licence" | "master-1" | "master-2";
  location: string;
  locationEn: string;
  duration: string;
  durationEn: string;
  period: string; // e.g., "Janvier - Juin 2027"
  periodEn: string;
  description: string[];
  descriptionEn: string[];
  contactEmail: string;
  postedDate: string; // ISO
}

interface Partner {
  id: string;
  name: string;
  nameEn: string;
  sector: string;
  sectorEn: string;
  logo: string; // placeholder
  description: string;
  descriptionEn: string;
  website: string;
  partnershipType: string;
  partnershipTypeEn: string;
}

// Fictional demo data - clearly marked as examples
const DEMO_INTERNSHIP_OFFERS: InternshipOffer[] = [
  {
    id: "stage-1",
    company: "TechNova Cameroun",
    companyEn: "TechNova Cameroon",
    logo: "TN",
    title: "Développeur Full Stack Junior - Stage Licence 3",
    titleEn: "Junior Full Stack Developer - Bachelor's 3 Internship",
    field: "Développement logiciel",
    fieldEn: "Software Development",
    level: "licence",
    location: "Yaoundé, Cameroun",
    locationEn: "Yaoundé, Cameroon",
    duration: "10 semaines",
    durationEn: "10 weeks",
    period: "Juillet - Septembre 2027",
    periodEn: "July - September 2027",
    description: [
      "Participation au développement d'applications web internes (React/Node.js).",
      "Collaboration avec l'équipe technique sur les revues de code et les tests.",
      "Documentation technique et rédaction de guides utilisateur.",
    ],
    descriptionEn: [
      "Participate in internal web application development (React/Node.js).",
      "Collaborate with the technical team on code reviews and testing.",
      "Technical documentation and user guide writing.",
    ],
    contactEmail: "stages@technova.example",
    postedDate: "2027-01-15",
  },
  {
    id: "stage-2",
    company: "DataSense Africa",
    companyEn: "DataSense Africa",
    logo: "DS",
    title: "Data Analyst Stagiaire - Master 1 Data Science",
    titleEn: "Data Analyst Intern - Master 1 Data Science",
    field: "Analyse de données",
    fieldEn: "Data Analysis",
    level: "master-1",
    location: "Douala, Cameroun (hybride)",
    locationEn: "Douala, Cameroon (hybrid)",
    duration: "4 à 6 mois",
    durationEn: "4 to 6 months",
    period: "Mars - Août 2027",
    periodEn: "March - August 2027",
    description: [
      "Nettoyage, exploration et visualisation de jeux de données clients.",
      "Construction de tableaux de bord interactifs (Power BI / Tableau).",
      "Appui à l'équipe Data Science sur la préparation des features.",
    ],
    descriptionEn: [
      "Cleaning, exploration and visualization of client datasets.",
      "Building interactive dashboards (Power BI / Tableau).",
      "Support the Data Science team on feature engineering.",
    ],
    contactEmail: "recrutement@datasense.example",
    postedDate: "2027-01-20",
  },
  {
    id: "stage-3",
    company: "CyberSec Services",
    companyEn: "CyberSec Services",
    logo: "CS",
    title: "Analyste SOC Junior - Stage Master 2 Sécurité",
    titleEn: "Junior SOC Analyst - Master 2 Security Internship",
    field: "Cybersécurité / SOC",
    fieldEn: "Cybersecurity / SOC",
    level: "master-2",
    location: "Yaoundé, Cameroun",
    locationEn: "Yaoundé, Cameroon",
    duration: "4 à 6 mois",
    durationEn: "4 to 6 months",
    period: "Février - Juillet 2027",
    periodEn: "February - July 2027",
    description: [
      "Supervision des alertes de sécurité sur SIEM (Splunk / Elastic).",
      "Analyse d'incidents et rédaction de rapports d'investigation.",
      "Participation aux exercices de réponse à incident (table-top).",
    ],
    descriptionEn: [
      "Monitor security alerts on SIEM (Splunk / Elastic).",
      "Incident analysis and investigation report writing.",
      "Participate in incident response exercises (table-top).",
    ],
    contactEmail: "carrieres@cybersec.example",
    postedDate: "2027-01-25",
  },
  {
    id: "stage-4",
    company: "Banque Centrale Africaine (BCA)",
    companyEn: "African Central Bank (BCA)",
    logo: "BCA",
    title: "Assistant Risques IT - Stage Master 2",
    titleEn: "IT Risk Assistant - Master 2 Internship",
    field: "Gestion des risques IT / Conformité",
    fieldEn: "IT Risk Management / Compliance",
    level: "master-2",
    location: "Yaoundé, Cameroun",
    locationEn: "Yaoundé, Cameroon",
    duration: "6 mois",
    durationEn: "6 months",
    period: "Avril - Septembre 2027",
    periodEn: "April - September 2027",
    description: [
      "Cartographie des risques informatiques et évaluation des contrôles.",
      "Support aux audits de conformité (ISO 27001, réglementation bancaire).",
      "Veille réglementaire et élaboration de fiches de synthèse.",
    ],
    descriptionEn: [
      "IT risk mapping and control assessment.",
      "Support for compliance audits (ISO 27001, banking regulation).",
      "Regulatory watch and summary sheet preparation.",
    ],
    contactEmail: "stages@bca.example",
    postedDate: "2027-02-01",
  },
  {
    id: "stage-5",
    company: "AgriTech Solutions",
    companyEn: "AgriTech Solutions",
    logo: "AT",
    title: "Développeur Mobile / IoT - Stage Licence 3",
    titleEn: "Mobile / IoT Developer - Bachelor's 3 Internship",
    field: "Développement mobile & IoT",
    fieldEn: "Mobile & IoT Development",
    level: "licence",
    location: "Bafoussam, Cameroun",
    locationEn: "Bafoussam, Cameroon",
    duration: "10 semaines",
    durationEn: "10 weeks",
    period: "Juin - Août 2027",
    periodEn: "June - August 2027",
    description: [
      "Développement d'une application mobile de conseil agricole (Flutter).",
      "Intégration de capteurs IoT pour le suivi des cultures.",
      "Tests terrain avec des coopératives d'agriculteurs.",
    ],
    descriptionEn: [
      "Develop a mobile agricultural advisory app (Flutter).",
      "Integrate IoT sensors for crop monitoring.",
      "Field testing with farmer cooperatives.",
    ],
    contactEmail: "jobs@agritech.example",
    postedDate: "2027-02-10",
  },
  {
    id: "stage-6",
    company: "Ministère de l'Économie Numérique",
    companyEn: "Ministry of Digital Economy",
    logo: "MEN",
    title: "Stagiaire Projets Numériques - Master 1/2",
    titleEn: "Digital Projects Intern - Master 1/2",
    field: "Administration publique / E-gouvernance",
    fieldEn: "Public Administration / E-Governance",
    level: "master-1",
    location: "Yaoundé, Cameroun",
    locationEn: "Yaoundé, Cameroon",
    duration: "3 à 6 mois",
    durationEn: "3 to 6 months",
    period: "Selon besoin",
    periodEn: "As needed",
    description: [
      "Appui à la mise en œuvre de la stratégie nationale du numérique.",
      "Suivi de projets d'infrastructure et de services en ligne.",
      "Rédaction de notes de cadrage et indicateurs de suivi.",
    ],
    descriptionEn: [
      "Support implementation of the national digital strategy.",
      "Monitor infrastructure and online service projects.",
      "Draft framing notes and monitoring indicators.",
    ],
    contactEmail: "stage@minec.example",
    postedDate: "2027-02-15",
  },
];

const DEMO_PARTNERS: Partner[] = [
  {
    id: "partner-1",
    name: "TechNova Cameroun",
    nameEn: "TechNova Cameroon",
    sector: "Éditeur de logiciels / Services IT",
    sectorEn: "Software Publisher / IT Services",
    logo: "TN",
    description:
      "Entreprise camerounaise spécialisée dans le développement d'applications métiers, la transformation cloud et l'accompagnement à la digitalisation des PME. Partenaire historique pour les stages et les projets de fin d'études.",
    descriptionEn:
      "Cameroonian company specialized in business application development, cloud transformation, and SME digitalization support. Historical partner for internships and final-year projects.",
    website: "https://technova.example",
    partnershipType: "Stages, projets étudiants, recrutement",
    partnershipTypeEn: "Internships, student projects, recruitment",
  },
  {
    id: "partner-2",
    name: "DataSense Africa",
    nameEn: "DataSense Africa",
    sector: "Data Science & IA",
    sectorEn: "Data Science & AI",
    logo: "DS",
    description:
      "Cabinet de conseil en données opérant en Afrique centrale. Expertise en machine learning appliqué, ingénierie de données et gouvernance des données. Accueille des stagiaires master et collabore avec le laboratoire L2D.",
    descriptionEn:
      "Data consulting firm operating in Central Africa. Expertise in applied machine learning, data engineering, and data governance. Hosts master's interns and collaborates with the L2D laboratory.",
    website: "https://datasense.example",
    partnershipType: "Stages master, recherche collaborative, conférences",
    partnershipTypeEn: "Master's internships, collaborative research, conferences",
  },
  {
    id: "partner-3",
    name: "CyberSec Services",
    nameEn: "CyberSec Services",
    sector: "Cybersécurité / SOC managé",
    sectorEn: "Cybersecurity / Managed SOC",
    logo: "CS",
    description:
      "Centre de supervision de la sécurité (SOC) 24/7 et prestataire de tests d'intrusion. Partenaire technique du laboratoire L3S pour les exercices pratiques et les stages en sécurité offensive/défensive.",
    descriptionEn:
      "24/7 Security Operations Center (SOC) and penetration testing provider. Technical partner of the L3S laboratory for practical exercises and offensive/defensive security internships.",
    website: "https://cybersec.example",
    partnershipType: "Stages, laboratoire L3S, exercices pratiques",
    partnershipTypeEn: "Internships, L3S lab, practical exercises",
  },
  {
    id: "partner-4",
    name: "Banque Centrale Africaine (BCA)",
    nameEn: "African Central Bank (BCA)",
    sector: "Banque centrale / Régulation financière",
    sectorEn: "Central Bank / Financial Regulation",
    logo: "BCA",
    description:
      "Institution bancaire centrale offrant des stages en gestion des risques IT, conformité et audit des systèmes d'information. Partenaire pour les master 2 orientés gouvernance et sécurité.",
    descriptionEn:
      "Central banking institution offering internships in IT risk management, compliance, and information systems audit. Partner for Master's 2 students focused on governance and security.",
    website: "https://bca.example",
    partnershipType: "Stages master 2, conformité, audit SI",
    partnershipTypeEn: "Master's 2 internships, compliance, IS audit",
  },
  {
    id: "partner-5",
    name: "AgriTech Solutions",
    nameEn: "AgriTech Solutions",
    sector: "AgriTech / IoT agricole",
    sectorEn: "AgriTech / Agricultural IoT",
    logo: "AT",
    description:
      "Start-up camerounaise développant des solutions numériques pour l'agriculture de précision (capteurs, application mobile, plateforme conseil). Partenaire pour les stages licence/master orientés mobile/IoT.",
    descriptionEn:
      "Cameroonian startup developing digital solutions for precision agriculture (sensors, mobile app, advisory platform). Partner for bachelor's/master's internships focused on mobile/IoT.",
    website: "https://agritech.example",
    partnershipType: "Stages, innovation étudiante, hackathons",
    partnershipTypeEn: "Internships, student innovation, hackathons",
  },
  {
    id: "partner-6",
    name: "Ministère de l'Économie Numérique",
    nameEn: "Ministry of Digital Economy",
    sector: "Administration publique / E-gouvernance",
    sectorEn: "Public Administration / E-Governance",
    logo: "MEN",
    description:
      "Ministère en charge de la stratégie numérique nationale. Accueille des stagiaires pour l'appui à la mise en œuvre de projets d'infrastructure, de services en ligne et de formation aux métiers du numérique.",
    descriptionEn:
      "Ministry in charge of the national digital strategy. Hosts interns to support implementation of infrastructure projects, online services, and digital skills training.",
    website: "https://minec.example",
    partnershipType: "Stages, politique numérique, formation",
    partnershipTypeEn: "Internships, digital policy, training",
  },
];

function LevelBadge({
  level,
  t,
}: {
  level: InternshipOffer["level"];
  t: (fr: string, en: string) => string;
}) {
  const labels: Record<InternshipOffer["level"], { fr: string; en: string }> = {
    licence: { fr: "Licence 3", en: "Bachelor's 3" },
    "master-1": { fr: "Master 1", en: "Master's 1" },
    "master-2": { fr: "Master 2", en: "Master's 2" },
  };
  const label = labels[level];
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-brand/10 text-brand-ink",
        "whitespace-nowrap",
      )}
    >
      {t(label.fr, label.en)}
    </span>
  );
}

function OfferCard({ offer }: { offer: InternshipOffer }) {
  const { t } = useLanguage();
  return (
    <article className="flex flex-col h-full border border-border rounded-xl bg-card p-6 transition-shadow hover:shadow-md">
      <div className="flex items-start gap-4">
        <div
          className={cn(
            "shrink-0 w-12 h-12 rounded-lg flex items-center justify-center text-lg font-bold text-brand-foreground",
            "bg-brand/10",
          )}
        >
          {offer.logo}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <LevelBadge level={offer.level} t={t} />
            <span className="text-xs text-muted-foreground">{t(offer.field, offer.fieldEn)}</span>
          </div>
          <h3 className="font-display text-xl font-medium leading-tight">
            {t(offer.title, offer.titleEn)}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{t(offer.company, offer.companyEn)}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <MapPin className="size-3.5" aria-hidden="true" />
          {t(offer.location, offer.locationEn)}
        </span>
        <span className="flex items-center gap-1.5">
          <Calendar className="size-3.5" aria-hidden="true" />
          {t(offer.period, offer.periodEn)}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="size-3.5" aria-hidden="true" />
          {t(offer.duration, offer.durationEn)}
        </span>
      </div>
      <ul className="mt-4 flex-1 space-y-2 text-sm text-muted-foreground">
        {t(offer.description, offer.descriptionEn).map((item, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 bg-brand rounded-full" />
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-4 pt-4 border-t border-border">
        <a
          href={`mailto:${offer.contactEmail}?subject=${encodeURIComponent(t("Candidature stage - " + offer.title, "Internship application - " + offer.titleEn))}`}
          className={cn(
            "inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink hover:text-brand",
          )}
        >
          <Mail className="size-4" aria-hidden="true" />
          {t("Postuler par e-mail", "Apply by email")}
          <ExternalLink className="size-3.5" aria-hidden="true" />
        </a>
        <p className="mt-2 text-xs text-muted-foreground">
          {t("Publiée le ", "Posted on ")}
          {new Date(offer.postedDate).toLocaleDateString(t() === "fr" ? "fr-FR" : "en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>
    </article>
  );
}

function PartnerCard({ partner }: { partner: Partner }) {
  const { t } = useLanguage();
  return (
    <article className="flex flex-col h-full border border-border rounded-xl bg-card p-6 transition-shadow hover:shadow-md">
      <div className="flex items-start gap-4">
        <div
          className={cn(
            "shrink-0 w-12 h-12 rounded-lg flex items-center justify-center text-lg font-bold text-brand-foreground",
            "bg-brand/10",
          )}
        >
          {partner.logo}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-xl font-medium leading-tight">
            {t(partner.name, partner.nameEn)}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {t(partner.sector, partner.sectorEn)}
          </p>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
        {t(partner.description, partner.descriptionEn)}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Tag className="size-3.5" aria-hidden="true" />
          {t(partner.partnershipType, partner.partnershipTypeEn)}
        </span>
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <a
          href={partner.website}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink hover:text-brand",
          )}
        >
          <ExternalLink className="size-4" aria-hidden="true" />
          {t("Site web", "Website")}
        </a>
      </div>
    </article>
  );
}

function PartenairesPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        current={t("Offres de stage et partenaires", "Internship offers & partners")}
        eyebrow={t("Offres de stage et partenaires", "Internship offers & partners")}
        title={t("Offres de stage et partenaires", "Internship offers & partners")}
        lead={t(
          "Découvrez les offres de stage publiées par nos entreprises partenaires et explorez l'écosystème d'organisations qui collaborent avec l'ISSAT. Contenu de démonstration — exemples fictifs.",
          "Discover internship offers from our partner companies and explore the ecosystem of organizations collaborating with ISSAT. Demo content — fictional examples.",
        )}
      />
      <Container className="mt-8 mb-8">
        <DemoNotice>
          {t(
            "⚠️ Page de démonstration : les offres de stage, entreprises, dates, durées, rémunérations, contacts et logos présentés ci-dessous sont <strong>fictifs</strong> et ne constituent pas de véritables opportunités. Aucun espace entreprise, compte employeur, ni système de candidature en ligne n'existe dans ce prototype. Pour toute demande réelle, utilisez la page Contact.",
            "⚠️ Demo page: the internship offers, companies, dates, durations, compensation, contacts, and logos shown below are <strong>fictional</strong> and do not represent real opportunities. No company space, employer account, or online application system exists in this prototype. For any real inquiry, use the Contact page.",
          )}
        </DemoNotice>
      </Container>

      {/* --- Offres de stage --- */}
      <section className="py-16 lg:py-24 bg-muted/30" aria-labelledby="offres-heading">
        <Container>
          <SectionHeading
            id="offres-heading"
            eyebrow={t("Offres de stage", "Internship offers")}
            title={t("Offres de stage publiées", "Published internship offers")}
            lead={t(
              "Ces offres sont des exemples fictifs illustrant le type d'opportunités que les partenaires de l'ISSAT pourraient publier. Elles sont classées par niveau d'études.",
              "These offers are fictional examples illustrating the type of opportunities ISSAT partners might publish. They are grouped by study level.",
            )}
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DEMO_INTERNSHIP_OFFERS.map((offer) => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-muted-foreground">
            {t(
              "Dans une version réelle, cette liste serait alimentée par un espace entreprise dédié où les partenaires publient et gèrent leurs offres.",
              "In a live version, this list would be fed by a dedicated company portal where partners publish and manage their offers.",
            )}
          </p>
        </Container>
      </section>

      {/* --- Partenaires --- */}
      <section className="py-16 lg:py-24" aria-labelledby="partenaires-heading">
        <Container>
          <SectionHeading
            id="partenaires-heading"
            eyebrow={t("Partenaires", "Partners")}
            title={t("Nos partenaires", "Our partners")}
            lead={t(
              "Écosystème d'entreprises, d'institutions et d'organisations qui collaborent avec l'ISSAT pour l'accueil en stage, les projets étudiants, la recherche et le recrutement. Exemples fictifs.",
              "Ecosystem of companies, institutions, and organizations collaborating with ISSAT for internships, student projects, research, and recruitment. Fictional examples.",
            )}
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DEMO_PARTNERS.map((partner) => (
              <PartnerCard key={partner.id} partner={partner} />
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-muted-foreground">
            {t(
              "Dans une version réelle, chaque partenaire disposerait d'une fiche détaillée avec logo officiel, référent, historique des collaborations et modalités de partenariat.",
              "In a live version, each partner would have a detailed profile with official logo, contact person, collaboration history, and partnership terms.",
            )}
          </p>
        </Container>
      </section>

      {/* --- CTA vers Contact --- */}
      <section className="py-16 lg:py-24 bg-ink text-ink-foreground" aria-labelledby="cta-heading">
        <Container className="text-center">
          <h2
            id="cta-heading"
            className="font-display text-3xl font-medium leading-tight tracking-tight text-balance sm:text-4xl"
          >
            {t("Entreprise ou organisation ?", "Company or organization?")}
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg leading-relaxed text-ink-muted">
            {t(
              "Vous souhaitez publier une offre de stage, proposer un projet étudiant, devenir partenaire de l'ISSAT ou participer au forum des entreprises ? Écrivez-nous via le formulaire de contact.",
              "You want to publish an internship offer, propose a student project, become an ISSAT partner, or take part in the company forum? Write to us via the contact form.",
            )}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/contact?objet=partenariat"
              className="inline-flex items-center justify-center rounded-md bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand/90"
            >
              {t("Nous contacter →", "Contact us →")}
            </a>
            <a
              href="/contact?objet=autre"
              className="inline-flex items-center justify-center rounded-md border border-ink-border bg-transparent px-6 py-3 text-sm font-semibold text-ink-foreground transition-colors hover:bg-accent"
            >
              {t("Autre demande", "Other inquiry")}
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
