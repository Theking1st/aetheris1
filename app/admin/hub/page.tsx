import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/auth";
import { sql } from "@/lib/db";

export default async function HubAdmin() {
  const email = await currentAdmin();
  if (!email) redirect("/admin/login");
  const db = sql();
  const rows = await db`select id, title, slug, field, published from resources order by published_on desc, title`;

  async function create(formData: FormData) {
    "use server";
    const who = await currentAdmin();
    if (!who) redirect("/admin/login");
    const title = String(formData.get("title") || "").trim();
    const slug = String(formData.get("slug") || "").trim().toLowerCase().replace(/\s+/g, "-");
    const summary = String(formData.get("summary") || "");
    const body = String(formData.get("body") || "");
    const field = String(formData.get("field") || "tech");
    const contributor = String(formData.get("contributor") || "");
    const published = formData.get("published") === "on";
    if (!title || !slug) return;
    const id = "r-" + Date.now().toString(36);
    const db2 = sql();
    await db2`insert into resources (id, slug, title, field, category, kind, summary, body, contributor, published, published_on)
      values (${id}, ${slug}, ${title}, ${field}, 'autre', 'guide', ${summary}, ${body}, ${contributor}, ${published}, ${new Date().toISOString().slice(0, 10)})`;
    redirect("/admin/hub");
  }

  return (
    <main>
      <h1 style={{ fontSize: "2rem" }}>Knowledge Hub</h1>
      <form action={create} style={{ display: "grid", gap: 10, margin: "24px 0", maxWidth: 640 }}>
        <input name="title" required placeholder="Titre" style={input} />
        <input name="slug" required placeholder="slug-sans-espace" style={input} />
        <select name="field" style={input}><option value="tech">Informatique</option><option value="civil">Génie civil</option></select>
        <input name="contributor" placeholder="Contributeur" style={input} />
        <textarea name="summary" placeholder="Résumé" rows={2} style={input} />
        <textarea name="body" placeholder="Contenu" rows={6} style={input} />
        <label style={{ fontSize: 14 }}><input type="checkbox" name="published" /> Publier</label>
        <button className="btn" type="submit" style={{ marginTop: 0 }}>Ajouter</button>
      </form>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {(rows as { id: string; title: string; slug: string; published: boolean }[]).map((r) => (
          <li key={r.id} style={{ borderTop: "1px solid var(--line)", padding: "12px 0", display: "flex", justifyContent: "space-between" }}>
            <span>{r.title} <span style={{ color: "var(--muted)" }}>{r.published ? "· public" : "· brouillon"}</span></span>
            <form action={async () => { "use server"; const who = await currentAdmin(); if (!who) return; const db3 = sql(); await db3`delete from resources where id = ${r.id}`; redirect("/admin/hub"); }}>
              <button style={{ background: "none", border: "none", color: "var(--gold)", cursor: "pointer" }}>Supprimer</button>
            </form>
          </li>
        ))}
      </ul>
    </main>
  );
}

const input = { padding: 12, background: "var(--card)", border: "1px solid var(--line)", color: "var(--ink)", borderRadius: 10 } as const;
