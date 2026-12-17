import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact-schema";
import { DEMO_ACCOUNTS, checkDemoLogin } from "@/lib/demo-auth";

const valid = {
  fullName: "Camille Durand",
  email: "camille@exemple.fr",
  profile: "candidat",
  subject: "candidature",
  message: "Bonjour, je souhaite recevoir un dossier de candidature.",
  consent: true,
  trap: "",
};

describe("formulaire de contact", () => {
  it("accepte une demande complète", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("refuse une adresse e-mail incomplète", () => {
    expect(contactSchema.safeParse({ ...valid, email: "camille@" }).success).toBe(false);
  });

  it("refuse un message trop court, un profil absent ou un consentement non coché", () => {
    expect(contactSchema.safeParse({ ...valid, message: "Bonjour" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, profile: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, consent: false }).success).toBe(false);
  });
});

describe("connexion de démonstration", () => {
  const demoAccount = DEMO_ACCOUNTS[0];
  it("accepte uniquement le compte de démonstration", () => {
    expect(demoAccount).toBeDefined();
    if (demoAccount) {
      expect(checkDemoLogin(demoAccount.identifiant, demoAccount.motDePasse).errors).toEqual({});
    }
    expect(checkDemoLogin("autre@exemple.fr", "secret").errors.compte).toBeDefined();
  });

  it("signale chaque champ vide", () => {
    const result = checkDemoLogin("", "");
    expect(result.errors.identifiant).toBeDefined();
    expect(result.errors.motDePasse).toBeDefined();
  });
});
