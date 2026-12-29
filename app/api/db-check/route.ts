import { NextResponse } from "next/server";
import { ensureSchema } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const hasUrl = Boolean(process.env.DATABASE_URL);
  if (!hasUrl) {
    return NextResponse.json({ ok: false, hasUrl: false, error: "DATABASE_URL absent sur ce déploiement" });
  }
  try {
    await ensureSchema();
    return NextResponse.json({ ok: true, hasUrl: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "erreur";
    return NextResponse.json({
      ok: false,
      hasUrl: true,
      error: message.replace(/postgres(?:ql)?:\/\/\S+/gi, "[url]").slice(0, 300),
    });
  }
}
