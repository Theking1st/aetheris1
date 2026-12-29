import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/auth";
import { sql } from "@/lib/db";
import Link from "next/link";

export default async function AdminHome() {
  const email = await currentAdmin();
  if (!email) redirect("/admin/login");
  let resources = 0;
  let posts = 0;
  let messages = 0;
  let dbReady = Boolean(process.env.DATABASE_URL);
  if (dbReady) {
    try {
      const db = sql();
      const [resourceRows, postRows, messageRows] = await Promise.all([
        db`select count(*)::int as n from resources`,
        db`select count(*)::int as n from posts`,
        db`select count(*)::int as n from inquiries where seen = false`,
      ]);
      resources = (resourceRows[0] as { n: number }).n;
      posts = (postRows[0] as { n: number }).n;
      messages = (messageRows[0] as { n: number }).n;
    } catch {
      dbReady = false;
    }
  }
  return (
    <main>
      <h1 style={{ fontSize: "2rem" }}>Administration</h1>
      <p style={{ color: "var(--muted)" }}>Connecté en tant que {email}.</p>
      {!dbReady ? <p style={{ color: "var(--gold)" }}>La base de données n'est pas encore reliée. La connexion fonctionne. Le hub, les actualités et les messages ont besoin de DATABASE_URL.</p> : null}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginTop: 24 }}>
        <Link href="/admin/hub" className="card" style={{ padding: 20 }}><h2>Hub</h2><p style={{ padding: 0, marginTop: 8 }}>{resources} ressources</p></Link>
        <Link href="/admin/actualites" className="card" style={{ padding: 20 }}><h2>Actualités</h2><p style={{ padding: 0, marginTop: 8 }}>{posts} notes</p></Link>
        <Link href="/admin/messages" className="card" style={{ padding: 20 }}><h2>Messages</h2><p style={{ padding: 0, marginTop: 8 }}>{messages} non lus</p></Link>
      </div>
    </main>
  );
}
