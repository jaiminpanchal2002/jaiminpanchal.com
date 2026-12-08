import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Jaimin Panchal, AI Full Stack Developer and Project Manager in Ahmedabad";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Cached so the card is prerendered at build time instead of drawn per request.
async function headshot() {
  "use cache";
  return readFile(join(process.cwd(), "public/images/jaimin-panchal.png"), "base64");
}

/** Default social card, generated at build time. */
export default async function OpengraphImage() {
  const photo = await headshot();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#17120f", padding: 72, color: "#fbf7ee", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", letterSpacing: -2, lineHeight: 1.12, fontSize: 54, color: "#cfc5b9" }}>
          <span>hi, i&apos;m</span>
          <span style={{ fontSize: 88, fontWeight: 700, color: "#fbf7ee", letterSpacing: -4 }}>Jaimin Panchal</span>
          <span>ai full stack developer</span>
          <span>&amp; project manager</span>
          <span style={{ marginTop: 40, fontSize: 28, letterSpacing: -0.5, color: "#f6b42c" }}>Ahmedabad, India</span>
        </div>
        <div style={{ display: "flex", background: "#ffffff", padding: "18px 18px 64px", transform: "rotate(5deg)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${photo}`} alt="" width={330} height={330} style={{ objectFit: "cover" }} />
        </div>
      </div>
    ),
    size,
  );
}
