import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/auth";
import { sql } from "@/lib/db";
import Link from "next/link";

export default async function AdminHome() {
  const email = await currentAdmin();
  if (!email) redirect("/admin/login");
  const db = sql();
  const [resources, posts, messages] = await Promise.all([
    db`select count(*)::int as n from resources`,
    db`select count(*)::int as n from posts`,
    db`select count(*)::int as n from inquiries where seen = false`,
  ]);
  return (
    <main>
      <h1 style={{ fontSize: "2rem" }}>Administration</h1>
      <p style={{ color: "var(--muted)" }}>Connecté en tant que {email}.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginTop: 24 }}>
        <Link href="/admin/hub" className="card" style={{ padding: 20 }}><h2>Hub</h2><p>{(resources[0] as { n: number }).n} ressources</p></Link>
        <Link href="/admin/actualites" className="card" style={{ padding: 20 }}><h2>Actualités</h2><p>{(posts[0] as { n: number }).n} notes</p></Link>
        <Link href="/admin/messages" className="card" style={{ padding: 20 }}><h2>Messages</h2><p>{(messages[0] as { n: number }).n} non lus</p></Link>
      </div>
    </main>
  );
}
