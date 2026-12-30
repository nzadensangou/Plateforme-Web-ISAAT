import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { z } from "zod";

import { ContactForm } from "@/components/site/ContactForm";
import { Container, DemoNotice, PageHero } from "@/components/site/primitives";
import { CONTACT, SCHOOL } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/contact")({
  validateSearch: z.object({ profil: z.string().optional(), objet: z.string().optional() }),
  head: () => ({
    meta: pageMeta(
      "Contact",
      "Write to ISSAT: contact form, address, phone and hours. Provisional contact details.",
    ),
  }),
  component: ContactPage,
});

const linkClass = "underline decoration-brand decoration-2 underline-offset-4 hover:text-brand-ink";

function ContactPage() {
  const { t } = useLanguage();
  const { profil, objet } = Route.useSearch();
  return (
    <>
      <PageHero
        current={t("Contact", "Contact")}
        eyebrow={t("Contact", "Contact")}
        title={t("Une question ? Écrivez-nous.", "A question? Write to us.")}
        lead={t(
          "Candidats, familles, entreprises et partenaires : choisissez l'objet de votre demande pour qu'elle parvienne au bon service.",
          "Applicants, families, companies and partners: choose the subject of your request so it reaches the right department.",
        )}
      />
      <section className="py-16 lg:py-24">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-medium tracking-tight">
              {t("Formulaire de contact", "Contact form")}
            </h2>
            <div className="mt-8">
              <ContactForm
                key={`${profil ?? ""}-${objet ?? ""}`}
                {...(profil ? { initialProfile: profil } : {})}
                {...(objet ? { initialSubject: objet } : {})}
              />
            </div>
          </div>
          <aside aria-labelledby="coordonnees" className="lg:col-span-4 lg:col-start-9">
            <h2 id="coordonnees" className="font-display text-3xl font-medium tracking-tight">
              {t("Coordonnées", "Contact details")}
            </h2>
            <ul className="mt-8 space-y-6">
              <li className="flex gap-4">
                <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-ink" />
                <div>
                  <p className="font-semibold">{t("Adresse", "Address")}</p>
                  <p className="text-muted-foreground">
                    {t(SCHOOL.addressLine, SCHOOL.addressLineEn)}
                    <br />
                    {t(SCHOOL.city, SCHOOL.cityEn)}
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <Phone aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-ink" />
                <div>
                  <p className="font-semibold">{t("Téléphone", "Phone")}</p>
                  {CONTACT.phone ? (
                    <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className={linkClass}>
                      {CONTACT.phone}
                    </a>
                  ) : (
                    <p className="text-muted-foreground italic">
                      {t("À renseigner", "To be provided")}
                    </p>
                  )}
                </div>
              </li>
              <li className="flex gap-4">
                <Mail aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-ink" />
                <div>
                  <p className="font-semibold">{t("E-mail", "E-mail")}</p>
                  {CONTACT.email ? (
                    <a href={`mailto:${CONTACT.email}`} className={`${linkClass} break-all`}>
                      {CONTACT.email}
                    </a>
                  ) : (
                    <p className="text-muted-foreground italic">
                      {t("À renseigner", "To be provided")}
                    </p>
                  )}
                  {CONTACT.admissionsEmail ? (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {t("Admissions :", "Admissions:")} {CONTACT.admissionsEmail}
                    </p>
                  ) : null}
                </div>
              </li>
              <li className="flex gap-4">
                <Clock aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-ink" />
                <div>
                  <p className="font-semibold">{t("Horaires d'accueil", "Opening hours")}</p>
                  <p className="text-muted-foreground">{t(SCHOOL.hours, SCHOOL.hoursEn)}</p>
                </div>
              </li>
            </ul>
            <DemoNotice className="mt-10">
              {t(
                "Coordonnées officielles à renseigner par l'administration de l'ISSAT. En attendant, utilisez le formulaire de contact.",
                "Official contact details to be provided by the ISSAT administration. Meanwhile, please use the contact form.",
              )}
            </DemoNotice>
          </aside>
        </Container>
      </section>
    </>
  );
}
