import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/auth";
import { sql } from "@/lib/db";

export default async function PostsAdmin() {
  const email = await currentAdmin();
  if (!email) redirect("/admin/login");
  const db = sql();
  const rows = await db`select id, title, slug, published from posts order by published_on desc, title`;

  async function create(formData: FormData) {
    "use server";
    const who = await currentAdmin();
    if (!who) redirect("/admin/login");
    const title = String(formData.get("title") || "").trim();
    const slug = String(formData.get("slug") || "").trim().toLowerCase().replace(/\s+/g, "-");
    const excerpt = String(formData.get("excerpt") || "");
    const body = String(formData.get("body") || "");
    const published = formData.get("published") === "on";
    if (!title || !slug) return;
    const id = "p-" + Date.now().toString(36);
    const db2 = sql();
    await db2`insert into posts (id, slug, title, excerpt, body, kind, published, published_on)
      values (${id}, ${slug}, ${title}, ${excerpt}, ${body}, 'note', ${published}, ${new Date().toISOString().slice(0, 10)})`;
    redirect("/admin/actualites");
  }

  return (
    <main>
      <h1 style={{ fontSize: "2rem" }}>Actualités</h1>
      <form action={create} style={{ display: "grid", gap: 10, margin: "24px 0", maxWidth: 640 }}>
        <input name="title" required placeholder="Titre" style={input} />
        <input name="slug" required placeholder="slug" style={input} />
        <textarea name="excerpt" placeholder="Accroche" rows={2} style={input} />
        <textarea name="body" placeholder="Texte" rows={6} style={input} />
        <label style={{ fontSize: 14 }}><input type="checkbox" name="published" /> Publier</label>
        <button className="btn" type="submit" style={{ marginTop: 0 }}>Ajouter</button>
      </form>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {(rows as { id: string; title: string; published: boolean }[]).map((r) => (
          <li key={r.id} style={{ borderTop: "1px solid var(--line)", padding: "12px 0" }}>
            {r.title} <span style={{ color: "var(--muted)" }}>{r.published ? "· public" : "· brouillon"}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}

const input = { padding: 12, background: "var(--card)", border: "1px solid var(--line)", color: "var(--ink)", borderRadius: 10 } as const;
