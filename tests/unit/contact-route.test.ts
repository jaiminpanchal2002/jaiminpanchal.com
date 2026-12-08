import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

let reqHeaders = new Headers();
vi.mock("next/headers", () => ({ headers: async () => reqHeaders }));

const { POST } = await import("@/app/api/contact/route");
const { __resetRateLimit } = await import("@/lib/rate-limit");

const body = (over: Record<string, unknown> = {}) => ({
  name: "Priya Shah",
  email: "priya@example.com",
  inquiryType: "consulting",
  subject: "API architecture review",
  message: "We would like an external review of our API architecture next month.",
  consent: true,
  website: "",
  startedAt: Date.now() - 10_000,
  ...over,
});

const post = (data: unknown, origin = "http://localhost:3000") => {
  reqHeaders = new Headers({ origin, host: "localhost:3000", "x-forwarded-for": "203.0.113.7" });
  return POST(new Request("http://localhost:3000/api/contact", { method: "POST", body: JSON.stringify(data), headers: { "content-type": "application/json" } }));
};

describe("POST /api/contact", () => {
  beforeEach(() => {
    __resetRateLimit();
    vi.stubEnv("RESEND_API_KEY", "");
    vi.stubEnv("SANITY_API_WRITE_TOKEN", "");
    vi.stubEnv("WHATSAPP_TOKEN", "");
    vi.spyOn(console, "info").mockImplementation(() => {});
  });
  afterEach(() => vi.unstubAllEnvs());

  it("rejects cross-origin requests (CSRF)", async () => {
    const res = await post(body(), "https://evil.example");
    expect(res.status).toBe(403);
  });

  it("returns field errors for invalid input", async () => {
    const res = await post(body({ email: "nope" }));
    expect(res.status).toBe(422);
    const json = await res.json();
    expect(json.fieldErrors.email).toBeTruthy();
  });

  it("silently accepts but drops bot submissions (instant submit)", async () => {
    const res = await post(body({ startedAt: Date.now() }));
    expect(res.status).toBe(200);
    expect(console.info).not.toHaveBeenCalled();
  });

  it("accepts in development without delivery configured", async () => {
    vi.stubEnv("NODE_ENV", "development");
    const res = await post(body());
    expect(res.status).toBe(200);
    expect((await res.json()).dev).toBe(true);
  });

  it("refuses in production when no delivery channel is configured (never pretends to deliver)", async () => {
    vi.stubEnv("NODE_ENV", "production");
    const res = await post(body());
    expect(res.status).toBe(503);
  });

  it("rate-limits repeated submissions from one address", async () => {
    vi.stubEnv("NODE_ENV", "development");
    for (let i = 0; i < 5; i++) expect((await post(body())).status).toBe(200);
    const res = await post(body());
    expect(res.status).toBe(429);
    expect(res.headers.get("Retry-After")).toBeTruthy();
  });

  describe("with WhatsApp configured", () => {
    const fetchMock = vi.fn();
    beforeEach(() => {
      vi.stubEnv("NODE_ENV", "production");
      vi.stubEnv("WHATSAPP_TOKEN", "test-token");
      vi.stubEnv("WHATSAPP_PHONE_NUMBER_ID", "111");
      vi.stubEnv("WHATSAPP_TO", "+00 00000-00000");
      fetchMock.mockReset().mockImplementation(async () => Response.json({ messages: [{ id: "wamid.x" }] }));
      vi.stubGlobal("fetch", fetchMock);
      vi.spyOn(console, "error").mockImplementation(() => {});
    });
    afterEach(() => vi.unstubAllGlobals());

    it("sends every form field to the owner's WhatsApp", async () => {
      const res = await post(body({ company: "Acme" }));
      expect(res.status).toBe(200);
      expect(fetchMock).toHaveBeenCalledTimes(1);
      const [url, init] = fetchMock.mock.calls[0];
      expect(url).toMatch(/^https:\/\/graph\.facebook\.com\/v[\d.]+\/111\/messages$/);
      expect(init.headers.Authorization).toBe("Bearer test-token");
      const sent = JSON.parse(init.body);
      expect(sent.to).toBe("000000000000");
      expect(sent.template.components[0].parameters.map((p: { text: string }) => p.text)).toEqual([
        "Priya Shah",
        "priya@example.com",
        "Acme",
        "Engineering consulting",
        "API architecture review",
        "We would like an external review of our API architecture next month.",
      ]);
    });

    it("does not message for bots", async () => {
      await post(body({ startedAt: Date.now() }));
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it("does not pretend to deliver when WhatsApp rejects the message", async () => {
      fetchMock.mockImplementation(async () => Response.json({ error: { code: 132001, message: "Template does not exist" } }, { status: 404 }));
      expect((await post(body())).status).toBe(503);
    });

    it("does not pretend to deliver when WhatsApp is unreachable", async () => {
      fetchMock.mockRejectedValue(new Error("network"));
      expect((await post(body())).status).toBe(503);
    });
  });
});
