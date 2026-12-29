import { currentAdmin } from "@/lib/auth";
import Link from "next/link";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const email = await currentAdmin();
  return (
    <div className="wrap" style={{ padding: "32px 20px" }}>
      {email ? (
        <nav style={{ display: "flex", gap: 16, marginBottom: 24, fontSize: 14 }}>
          <Link href="/admin">Tableau</Link>
          <Link href="/admin/hub">Knowledge Hub</Link>
          <Link href="/admin/actualites">Actualités</Link>
          <Link href="/admin/messages">Messages</Link>
          <span style={{ marginLeft: "auto", color: "var(--muted)" }}>{email}</span>
          <form action="/api/admin/logout" method="post"><button style={{ background: "none", border: "1px solid var(--line)", color: "var(--ink)", padding: "4px 10px", borderRadius: 8, cursor: "pointer" }}>Sortir</button></form>
        </nav>
      ) : null}
      {children}
    </div>
  );
}
