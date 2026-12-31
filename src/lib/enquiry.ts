import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const enquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(40),
  email: z.string().trim().max(160).optional().or(z.literal("")),
  interest: z.string().trim().min(2).max(80),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
  consent: z.literal(true),
});

// Full-stack enquiry: validated on the server, issues a reference, and
// emails HOGA when RESEND_API_KEY is configured in Vercel. The client then
// hands over to WhatsApp, so no enquiry is ever lost.
export const submitEnquiry = createServerFn({ method: "POST" })
  .validator(enquirySchema)
  .handler(async ({ data }) => {
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      throw new Error("Please enter a valid email address.");
    }
    const reference =
      "HOGA-" + new Date().getFullYear() + "-" +
      Math.random().toString(36).slice(2, 8).toUpperCase();
    let emailed = false;
    const key = process.env.RESEND_API_KEY;
    if (key) {
      try {
        const r = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            from: process.env.ENQUIRY_FROM || "Home of Glory Website <onboarding@resend.dev>",
            to: ["homeofgloryalone@gmail.com"],
            reply_to: data.email || undefined,
            subject: `Website enquiry ${reference}: ${data.interest} — ${data.name}`,
            text: `Name: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email || "-"}\nInterest: ${data.interest}\n\n${data.message || ""}\n\nReference: ${reference}`,
          }),
        });
        emailed = r.ok;
      } catch { emailed = false; }
    }
    return { ok: true, reference, emailed };
  });

export const health = createServerFn({ method: "GET" }).handler(async () => ({
  ok: true,
  service: "Home of Glory (HOGA) — TanStack Start",
  time: new Date().toISOString(),
}));
