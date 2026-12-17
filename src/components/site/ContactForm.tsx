import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CircleAlert, CircleCheck, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  MESSAGE_MAX,
  PROFILES,
  SUBJECTS,
  createContactSchema,
  isProfile,
  isSubject,
  type ContactValues,
} from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";
import { useLanguage } from "@/lib/language-context";

export function ContactForm({
  initialProfile,
  initialSubject,
}: {
  initialProfile?: string;
  initialSubject?: string;
}) {
  const { t } = useLanguage();
  const contactSchema = createContactSchema(t);
  const empty: ContactValues = {
    fullName: "",
    email: "",
    profile: initialProfile && isProfile(initialProfile) ? initialProfile : "",
    subject: initialSubject && isSubject(initialSubject) ? initialSubject : "",
    message: "",
    consent: false,
    trap: "",
  };
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: empty,
    mode: "onTouched",
  });
  const send = useServerFn(submitContact);
  const mutation = useMutation({
    mutationFn: async (values: ContactValues) => {
      const result = await send({ data: values });
      if (!result.ok) throw new Error("not-saved");
      return result;
    },
  });
  const errorCount = Object.keys(form.formState.errors).length;
  const messageLength = form.watch("message").length;

  if (mutation.isSuccess) {
    return (
      <div role="status" className="border border-success bg-success-soft p-8">
        <CircleCheck aria-hidden="true" className="size-8 text-success" />
        <h3 className="mt-4 font-display text-2xl font-medium">
          {t("Votre message a bien été envoyé.", "Your message has been sent.")}
        </h3>
        <p className="mt-3 leading-relaxed">
          {t(
            "Il a été enregistré et transmis à l'école. Une réponse vous sera adressée par e-mail.",
            "It has been recorded and sent to the school. We will reply by email.",
          )}
        </p>
        <Button
          variant="outline"
          className="mt-6 border-foreground/40"
          onClick={() => {
            form.reset(empty);
            mutation.reset();
          }}
        >
          {t("Envoyer un autre message", "Send another message")}
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        noValidate
        onSubmit={form.handleSubmit((values) => mutation.mutate(values))}
        className="space-y-6"
      >
        <p className="text-sm text-muted-foreground">
          {t("Tous les champs sont obligatoires.", "All fields are required.")}
        </p>

        {form.formState.isSubmitted && errorCount > 0 ? (
          <p
            role="alert"
            className="flex items-start gap-3 border-l-2 border-destructive bg-destructive/10 px-4 py-3 text-sm font-medium"
          >
            <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-destructive" />
            {errorCount === 1
              ? t("1 champ est à corriger", "1 field needs attention")
              : t(
                  `${errorCount} champs sont à corriger`,
                  `${errorCount} fields need attention`,
                )}{" "}
            {t(
              "avant l'envoi. Les indications figurent sous chaque champ concerné.",
              "before sending. See the guidance below each field.",
            )}
          </p>
        ) : null}

        <div className="grid gap-6 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("Nom et prénom", "Full name")}</FormLabel>
                <FormControl>
                  <Input autoComplete="name" className="h-11" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("Adresse e-mail", "Email address")}</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    className="h-11"
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  {t("Exemple : prenom.nom@exemple.fr", "Example: name@example.com")}
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="profile"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("Vous êtes", "You are")}</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger className="h-11" onBlur={field.onBlur}>
                      <SelectValue placeholder={t("Choisir un profil", "Choose an option")} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {PROFILES.map((p) => (
                      <SelectItem key={p.value} value={p.value}>
                        {t(p.label, p.labelEn)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("Objet de la demande", "Subject")}</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger className="h-11" onBlur={field.onBlur}>
                      <SelectValue placeholder={t("Choisir un objet", "Choose a subject")} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {SUBJECTS.map((s) => (
                      <SelectItem key={s.value} value={s.value}>
                        {t(s.label, s.labelEn)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("Votre message", "Your message")}</FormLabel>
              <FormControl>
                <Textarea rows={6} maxLength={MESSAGE_MAX} {...field} />
              </FormControl>
              <FormDescription>
                {messageLength} / {MESSAGE_MAX} {t("caractères", "characters")}
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="consent"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-start gap-3">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={(v) => field.onChange(v === true)}
                    onBlur={field.onBlur}
                    className="mt-0.5 size-5"
                  />
                </FormControl>
                <FormLabel className="font-normal leading-relaxed">
                  {t(
                    "J'accepte que mes réponses soient utilisées pour traiter ma demande.",
                    "I agree that my responses may be used to process my request.",
                  )}
                </FormLabel>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Champ piège pour les robots : invisible et hors de l'ordre de tabulation */}
        <div aria-hidden="true" className="hidden">
          <label>
            {t("Ne pas remplir", "Do not fill in")}
            <input type="text" tabIndex={-1} autoComplete="off" {...form.register("trap")} />
          </label>
        </div>

        {mutation.isError ? (
          <p
            role="alert"
            className="flex items-start gap-3 border-l-2 border-destructive bg-destructive/10 px-4 py-3 text-sm font-medium"
          >
            <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-destructive" />
            {t(
              "Votre message n'a pas pu être envoyé. Vos réponses sont conservées : vérifiez votre connexion, puis réessayez.",
              "Your message could not be sent. Your answers are saved: check your connection and try again.",
            )}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" size="xl" disabled={mutation.isPending} className="font-semibold">
            {mutation.isPending ? (
              <>
                <Loader2 aria-hidden="true" className="animate-spin" />{" "}
                {t("Envoi en cours…", "Sending…")}
              </>
            ) : (
              t("Envoyer le message", "Send message")
            )}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="xl"
            disabled={mutation.isPending}
            onClick={() => {
              form.reset(empty);
              mutation.reset();
            }}
          >
            {t("Effacer le formulaire", "Clear form")}
          </Button>
        </div>
      </form>
    </Form>
  );
}
