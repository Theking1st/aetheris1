import { sql } from "@/lib/db";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function Resource({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let item: { title: string; body: string; summary: string; contributor: string; published_on: string } | undefined;
  try {
    const db = sql();
    const rows = await db`select title, body, summary, contributor, published_on from resources where slug = ${slug} and published = true`;
    item = rows[0] as typeof item;
  } catch {
    notFound();
  }
  if (!item) notFound();
  return (
    <main className="wrap" style={{ padding: "48px 20px", maxWidth: 760 }}>
      <p className="kicker">{item.contributor || "AETHERIS"}</p>
      <h1 style={{ fontSize: "2.4rem", margin: "12px 0" }}>{item.title}</h1>
      <p className="lede">{item.summary}</p>
      <div style={{ marginTop: 32, whiteSpace: "pre-wrap" }}>{item.body}</div>
    </main>
  );
}
