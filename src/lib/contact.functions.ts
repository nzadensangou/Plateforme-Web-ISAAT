import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { PROFILES, SUBJECTS, contactSchema, labelOf } from "./contact-schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      full_name: data.fullName,
      email: data.email,
      profile: data.profile,
      subject: data.subject,
      message: data.message,
    });
    if (error) {
      console.error("contact_submissions insert failed:", error.message);
      return { ok: false as const };
    }
    if (data.trap) return { ok: true as const }; // robot : enregistré, non notifié

    const apiKey = process.env["LOVABLE_API_KEY"];
    await notifyOwner(
      {
        subject: "Nouveau message depuis le formulaire de contact École M",
        text: [
          `Nom : ${data.fullName}`,
          `E-mail : ${data.email}`,
          `Profil : ${labelOf(PROFILES, data.profile)}`,
          `Objet : ${labelOf(SUBJECTS, data.subject)}`,
          "",
          data.message,
        ].join("\n"),
        replyTo: data.email,
      },
      { apiKey, idempotencyKey: `contact-${id}` },
    );
    return { ok: true as const };
  });
