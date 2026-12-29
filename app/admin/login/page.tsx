import { login } from "@/lib/auth";
import { redirect } from "next/navigation";

export default function LoginPage() {
  async function action(formData: FormData) {
    "use server";
    const email = String(formData.get("email") || "");
    const password = String(formData.get("password") || "");
    const result = await login(email, password);
    if (result) redirect("/admin");
    redirect("/admin/login?error=1");
  }
  return (
    <main style={{ maxWidth: 420 }}>
      <h1 style={{ fontSize: "2rem" }}>Administration</h1>
      <p style={{ color: "var(--muted)" }}>Compte réservé à l'équipe AETHERIS.</p>
      <form action={action} style={{ display: "grid", gap: 12, marginTop: 24 }}>
        <input name="email" type="email" required placeholder="Email" style={{ padding: 12, background: "var(--card)", border: "1px solid var(--line)", color: "var(--ink)", borderRadius: 10 }} />
        <input name="password" type="password" required placeholder="Mot de passe" style={{ padding: 12, background: "var(--card)", border: "1px solid var(--line)", color: "var(--ink)", borderRadius: 10 }} />
        <button className="btn" type="submit" style={{ marginTop: 0 }}>Entrer</button>
      </form>
    </main>
  );
}
