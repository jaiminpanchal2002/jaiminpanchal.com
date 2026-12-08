/** Sends one sample enquiry to WHATSAPP_TO, to check the Meta setup: npm run whatsapp:test */
import { isWhatsAppConfigured, sendLeadToWhatsApp } from "../src/lib/whatsapp";

async function main() {
  if (!isWhatsAppConfigured()) throw new Error("Set WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID and WHATSAPP_TO in .env.local first.");
  const ok = await sendLeadToWhatsApp({ name: "Test visitor", email: "test@example.com", type: "General inquiry", subject: "Setup check", message: "If you can read this on your phone, the contact form can reach you." });
  if (!ok) throw new Error("Meta did not accept the message. The reason is printed above.");
  console.log("Accepted by Meta. It should arrive on your phone in a few seconds.");
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
