import { login } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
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
      <p className="kicker">Administration</p>
      <h1 style={{ fontSize: "2rem", marginTop: 8 }}>Connexion</h1>
      <p style={{ color: "var(--muted)" }}>Compte réservé à l'équipe AETHERIS.</p>
      <form action={action} style={{ display: "grid", gap: 12, marginTop: 24 }}>
        <input name="email" type="email" required placeholder="Email" autoComplete="username" style={{ padding: 12, background: "var(--card)", border: "1px solid var(--line)", color: "var(--ink)", borderRadius: 10 }} />
        <input name="password" type="password" required placeholder="Mot de passe" autoComplete="current-password" style={{ padding: 12, background: "var(--card)", border: "1px solid var(--line)", color: "var(--ink)", borderRadius: 10 }} />
        {error ? <p style={{ color: "var(--gold)", margin: 0 }}>Email ou mot de passe incorrect.</p> : null}
        <button className="btn" type="submit" style={{ marginTop: 0 }}>Entrer</button>
      </form>
    </main>
  );
}
