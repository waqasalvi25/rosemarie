import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "Name must be less than 100 characters."),
  email: z.string().trim().email("Please enter a valid email address.").max(254, "Email must be less than 254 characters."),
  subject: z.string().trim().min(1, "Please enter a subject.").max(150, "Subject must be less than 150 characters."),
  message: z.string().trim().min(1, "Please enter a message.").max(5000, "Message must be less than 5,000 characters."),
  trap: z.string().max(200).optional().default(""),
});

export type ContactFormValues = z.input<typeof contactSchema>;

function getSupabaseClient() {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

export async function submitContact(data: ContactFormValues) {
  const parsed = contactSchema.parse(data);
  const id = crypto.randomUUID();
  const supabase = getSupabaseClient();

  if (!supabase) {
    console.error("Contact submission skipped: missing Supabase environment variables.");
    return { ok: false as const };
  }

  const { error } = await supabase.from("contact_submissions").insert({
    id,
    name: parsed.name,
    email: parsed.email,
    subject: parsed.subject,
    message: parsed.message,
    trap: parsed.trap || null,
  });

  if (error) {
    console.error("Contact submission insert failed:", error.message);
    return { ok: false as const };
  }

  return { ok: true as const, id };
}
