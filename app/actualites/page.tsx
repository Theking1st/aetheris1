import Link from "next/link";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

const KINDS = ["Tout", "Actualité", "Avancement", "Innovation", "Événement", "Partenariat", "Article technique", "Annonce"];

export default async function Actualites({ searchParams }: { searchParams: Promise<{ kind?: string }> }) {
  const { kind = "Tout" } = await searchParams;
  let rows: { slug: string; title: string; excerpt: string; kind: string; published_on: string }[] = [];
  try {
    const db = sql();
    rows = await db`select slug, title, excerpt, kind, published_on from posts where published = true order by published_on desc` as typeof rows;
  } catch {
    rows = [];
  }
  const visible = kind === "Tout" ? rows : rows.filter((post) => post.kind === kind);
  return (
    <main className="wrap page">
      <p className="kicker">Journal</p>
      <h1>Ce qui avance, écrit sobrement.</h1>
      <p className="lede">Actualités de l'entreprise, avancement, innovations, événements, partenariats et articles.</p>
      <div style={{ display: "flex", gap: 8, overflowX: "auto", marginTop: 24 }}>
        {KINDS.map((item) => (
          <Link key={item} href={item === "Tout" ? "/actualites" : `/actualites?kind=${encodeURIComponent(item)}`} style={{ border: "1px solid var(--line)", background: kind === item ? "var(--ink)" : "transparent", color: kind === item ? "var(--paper)" : "var(--ink)", padding: "8px 12px", whiteSpace: "nowrap" }}>{item}</Link>
        ))}
      </div>
      {visible.length === 0 ? (
        <p style={{ color: "var(--muted)", marginTop: 32 }}>Aucune publication dans cette catégorie.</p>
      ) : (
        <ul className="team">
          {visible.map((post) => (
            <li key={post.slug} style={{ gridTemplateColumns: "180px 1fr" }}>
              <span style={{ color: "var(--muted)", fontSize: 14 }}>{post.published_on}</span>
              <Link href={`/actualites/${post.slug}`}>
                <span className="meta">{post.kind}</span>
                <span style={{ display: "block", fontSize: "1.6rem", marginTop: 6 }}>{post.title}</span>
                <span style={{ display: "block", color: "var(--muted)", marginTop: 6 }}>{post.excerpt}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
