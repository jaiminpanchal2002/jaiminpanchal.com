/**
 * Contact form -> the owner's WhatsApp, through Meta's WhatsApp Cloud API. Server only.
 * A business may only start a chat with a pre-approved template, so the text around the
 * values lives in Meta's WhatsApp Manager. DEPLOYMENT.md has the template and the setup steps.
 */
const API = "https://graph.facebook.com/v25.0";
const MAX_BODY = 1024; // Meta's limit for a filled-in template body
const TEMPLATE_TEXT = 160; // fixed words of the template, with some room

export type Lead = { name: string; email: string; company?: string; type: string; subject: string; message: string };

// Template values may not be empty or contain line breaks, tabs or runs of spaces.
const clean = (s?: string) => s?.replace(/\s+/g, " ").trim() || "-";

/** One list of template values per WhatsApp message. Long messages are split, never cut off. */
export function leadMessages(lead: Lead): string[][] {
  const head = [lead.name, lead.email, lead.company, lead.type, lead.subject].map(clean);
  const room = MAX_BODY - TEMPLATE_TEXT - head.join("").length - "(10/10) ".length;
  const parts: string[] = [];
  let rest = clean(lead.message);
  while (rest.length > room) {
    const space = rest.lastIndexOf(" ", room);
    let cut = space > room / 2 ? space : room;
    if (/[\uD800-\uDBFF]/.test(rest[cut - 1])) cut--; // keep emoji whole
    parts.push(rest.slice(0, cut));
    rest = rest.slice(cut).trimStart();
  }
  parts.push(rest);
  return parts.map((p, i) => [...head, parts.length > 1 ? `(${i + 1}/${parts.length}) ${p}` : p]);
}

export const isWhatsAppConfigured = () => Boolean(process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID && process.env.WHATSAPP_TO);

/** True only when Meta accepted every part. Logs the reason otherwise, never the visitor's details. */
export async function sendLeadToWhatsApp(lead: Lead): Promise<boolean> {
  if (!isWhatsAppConfigured()) return false;
  try {
    // One at a time, so the parts arrive in order
    for (const values of leadMessages(lead)) {
      const res = await fetch(`${API}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: process.env.WHATSAPP_TO!.replace(/\D/g, ""),
          type: "template",
          template: {
            name: process.env.WHATSAPP_TEMPLATE || "website_enquiry",
            language: { code: process.env.WHATSAPP_TEMPLATE_LANG || "en" },
            components: [{ type: "body", parameters: values.map((text) => ({ type: "text", text })) }],
          },
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) {
        const { error } = (await res.json().catch(() => ({}))) as { error?: { code?: number; message?: string } };
        console.error("[contact] WhatsApp error", res.status, error?.code, error?.message);
        return false;
      }
    }
    return true;
  } catch (err) {
    console.error("[contact] WhatsApp request failed", (err as Error).name);
    return false;
  }
}
