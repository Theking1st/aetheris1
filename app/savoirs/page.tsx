import { sql } from "@/lib/db";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Savoirs() {
  let rows: { slug: string; title: string; summary: string; contributor: string; field: string }[] = [];
  try {
    const db = sql();
    rows = await db`select slug, title, summary, contributor, field from resources where published = true order by published_on desc` as typeof rows;
  } catch {
    rows = [];
  }
  return (
    <main className="wrap" style={{ padding: "48px 20px" }}>
      <p className="kicker">Knowledge Hub</p>
      <h1 style={{ fontSize: "2.6rem", margin: "12px 0" }}>Une bibliothèque, pas une vitrine vide.</h1>
      <p className="lede">Les ressources publiées par l'équipe apparaissent ici.</p>
      {rows.length === 0 ? <p style={{ color: "var(--muted)", marginTop: 32 }}>Aucune ressource publique pour le moment.</p> : (
        <ul style={{ listStyle: "none", padding: 0, marginTop: 32 }}>
          {rows.map((r) => (
            <li key={r.slug} style={{ borderTop: "1px solid var(--line)", padding: "16px 0" }}>
              <Link href={`/savoirs/${r.slug}`}><h2 style={{ fontSize: "1.4rem" }}>{r.title}</h2></Link>
              <p style={{ color: "var(--muted)", margin: "6px 0 0" }}>{r.summary}</p>
              {r.contributor ? <p className="meta" style={{ marginTop: 6 }}>{r.contributor}</p> : null}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
