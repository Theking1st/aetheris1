import { NextResponse } from "next/server";

export const runtime = "nodejs";

const SPECS: Record<string, { ref: string; dir: string; parts: string[] }> = {
  digital: { ref: "main", dir: "digital", parts: ["c0", "c1", "c2", "c3"] },
  btp: { ref: "photos-btp", dir: "btp", parts: ["c0", "c1", "c2", "c3", "c4", "c5", "c6"] },
  systems: { ref: "photos-systems", dir: "systems", parts: ["c0", "c1", "c2", "c3"] },
  commerce: { ref: "photos-commerce", dir: "commerce", parts: ["c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"] },
};

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const spec = SPECS[slug];
  if (!spec) return new NextResponse("Introuvable", { status: 404 });
  let encoded = "";
  for (const part of spec.parts) {
    const url = `https://raw.githubusercontent.com/Theking1st/aetheris1/${spec.ref}/lib/photos/${spec.dir}/${part}.ts`;
    const response = await fetch(url, { next: { revalidate: 86400 } });
    if (!response.ok) return new NextResponse("Visuel indisponible", { status: 502 });
    const text = await response.text();
    const start = text.indexOf("\"");
    const end = text.lastIndexOf("\"");
    if (start < 0 || end <= start) return new NextResponse("Visuel illisible", { status: 502 });
    encoded += text.slice(start + 1, end);
  }
  const bytes = Buffer.from(encoded, "base64");
  return new NextResponse(bytes, {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=86400, immutable",
    },
  });
}
