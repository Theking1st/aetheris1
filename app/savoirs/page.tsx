import { sql } from "@/lib/db";
import { Library, type ResourceRow } from "../components/Library";

export const dynamic = "force-dynamic";

export default async function Savoirs() {
  let rows: ResourceRow[] = [];
  try {
    const db = sql();
    rows = await db`select slug, title, summary, contributor, field, category, kind, published_on from resources where published = true order by published_on desc` as ResourceRow[];
  } catch {
    rows = [];
  }
  return (
    <main className="wrap page">
      <p className="kicker">Knowledge Hub</p>
      <h1>Une bibliothèque, pas une vitrine vide.</h1>
      <p className="lede">Cours, notes, guides et études seront publiés ici par leurs contributeurs. Rien n'est inventé pour remplir les rayons.</p>
      <Library resources={rows} />
    </main>
  );
}
