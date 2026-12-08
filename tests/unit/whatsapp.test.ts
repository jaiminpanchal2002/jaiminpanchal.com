import { describe, expect, it } from "vitest";
import { leadMessages } from "@/lib/whatsapp";

const lead = { name: "Priya Shah", email: "priya@example.com", company: "", type: "Hiring opportunity", subject: "Hello", message: "Short message for you." };

describe("leadMessages", () => {
  it("flattens line breaks and fills empty fields, which WhatsApp templates reject", () => {
    const [params] = leadMessages({ ...lead, message: "Line one\n\nLine two\t end     here" });
    expect(params[2]).toBe("-");
    expect(params[5]).toBe("Line one Line two end here");
  });

  it("splits a long message without losing any of it, each part inside the 1024 character limit", () => {
    const message = Array.from({ length: 800 }, (_, i) => `w${i}`).join(" ");
    const parts = leadMessages({ ...lead, name: "n".repeat(100), email: `${"e".repeat(188)}@example.com`, company: "c".repeat(120), subject: "s".repeat(150), message });
    expect(parts.length).toBeGreaterThan(1);
    for (const p of parts) expect(p.join("").length + 160).toBeLessThanOrEqual(1024);
    expect(parts.map((p) => p[5].replace(/^\(\d+\/\d+\) /, "")).join(" ")).toBe(message);
  });

  it("splits text without spaces and never cuts an emoji in half", () => {
    const message = "🙂".repeat(1200);
    const parts = leadMessages({ ...lead, message });
    expect(parts.map((p) => p[5].replace(/^\(\d+\/\d+\) /, "")).join("")).toBe(message);
    for (const p of parts) expect(p[5].isWellFormed()).toBe(true);
  });
});
