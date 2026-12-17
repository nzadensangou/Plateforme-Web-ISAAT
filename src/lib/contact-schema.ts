import { z } from "zod";

export const PROFILES = [
  { value: "candidat", label: "Candidat ou candidate", labelEn: "Applicant" },
  { value: "etudiant", label: "Étudiant ou étudiante", labelEn: "Student" },
  { value: "parent", label: "Parent ou proche", labelEn: "Parent or relative" },
  { value: "entreprise", label: "Entreprise ou partenaire", labelEn: "Company or partner" },
  { value: "autre", label: "Autre", labelEn: "Other" },
] as const;

export const SUBJECTS = [
  {
    value: "candidature",
    label: "Candidature et admissions",
    labelEn: "Applications and admissions",
  },
  {
    value: "formations",
    label: "Informations sur les formations",
    labelEn: "Program information",
  },
  {
    value: "partenariat",
    label: "Partenariat, stage ou recrutement",
    labelEn: "Partnership, internship or recruitment",
  },
  { value: "recherche", label: "Recherche et innovation", labelEn: "Research and innovation" },
  { value: "autre", label: "Autre demande", labelEn: "Other request" },
] as const;

export const MESSAGE_MIN = 20;
export const MESSAGE_MAX = 1500;

const profileValues: readonly string[] = PROFILES.map((p) => p.value);
const subjectValues: readonly string[] = SUBJECTS.map((s) => s.value);

export const isProfile = (value: string) => profileValues.includes(value);
export const isSubject = (value: string) => subjectValues.includes(value);

export const createContactSchema = (t: (fr: string, en: string) => string) =>
  z.object({
    fullName: z
      .string()
      .trim()
      .min(
        2,
        t(
          "Indiquez votre nom complet (2 caractères minimum).",
          "Enter your full name (at least 2 characters).",
        ),
      )
      .max(
        100,
        t("Le nom ne peut pas dépasser 100 caractères.", "Your name cannot exceed 100 characters."),
      ),
    email: z
      .string()
      .trim()
      .min(
        1,
        t(
          "Indiquez votre adresse e-mail pour que nous puissions vous répondre.",
          "Enter your email address so we can reply.",
        ),
      )
      .max(
        255,
        t(
          "L'adresse e-mail ne peut pas dépasser 255 caractères.",
          "Your email cannot exceed 255 characters.",
        ),
      )
      .email(
        t(
          "Cette adresse e-mail semble incomplète. Exemple : prenom.nom@exemple.com",
          "This email address looks incomplete. Example: name@example.com",
        ),
      ),
    profile: z
      .string()
      .refine(
        isProfile,
        t(
          "Sélectionnez le profil qui vous correspond.",
          "Select the option that best describes you.",
        ),
      ),
    subject: z
      .string()
      .refine(
        isSubject,
        t("Sélectionnez l'objet de votre demande.", "Select a subject for your request."),
      ),
    message: z
      .string()
      .trim()
      .min(
        MESSAGE_MIN,
        t(
          `Précisez votre demande en ${MESSAGE_MIN} caractères minimum.`,
          `Please provide at least ${MESSAGE_MIN} characters.`,
        ),
      )
      .max(
        MESSAGE_MAX,
        t(
          `Le message ne peut pas dépasser ${MESSAGE_MAX} caractères.`,
          `Your message cannot exceed ${MESSAGE_MAX} characters.`,
        ),
      ),
    consent: z
      .boolean()
      .refine(
        (v) => v,
        t(
          "Cochez cette case pour nous autoriser à traiter votre demande.",
          "Check this box to allow us to process your request.",
        ),
      ),
    // Champ piège invisible : une personne le laisse vide.
    trap: z.string().max(200),
  });

export const contactSchema = createContactSchema((fr) => fr);

export type ContactValues = z.infer<typeof contactSchema>;

export const labelOf = (list: ReadonlyArray<{ value: string; label: string }>, value: string) =>
  list.find((item) => item.value === value)?.label ?? value;
