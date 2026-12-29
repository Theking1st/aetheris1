import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/auth";
import { sql } from "@/lib/db";

export default async function Messages() {
  const email = await currentAdmin();
  if (!email) redirect("/admin/login");
  const db = sql();
  const rows = await db`select id, name, email, message, created_at, seen from inquiries order by created_at desc limit 50`;
  return (
    <main>
      <h1 style={{ fontSize: "2rem" }}>Messages</h1>
      <ul style={{ listStyle: "none", padding: 0, marginTop: 24 }}>
        {(rows as { id: number; name: string; email: string; message: string; seen: boolean }[]).map((m) => (
          <li key={m.id} style={{ borderTop: "1px solid var(--line)", padding: "16px 0" }}>
            <strong>{m.name}</strong> · {m.email} {m.seen ? "" : <span className="gold">· nouveau</span>}
            <p style={{ color: "var(--muted)", margin: "8px 0 0" }}>{m.message}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
