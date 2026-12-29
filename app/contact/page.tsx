import { sql } from "@/lib/db";
import { redirect } from "next/navigation";

export default function Contact() {
  async function send(formData: FormData) {
    "use server";
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    if (!name || !email || !message) return;
    const db = sql();
    await db`insert into inquiries (name, email, message) values (${name}, ${email}, ${message})`;
    redirect("/contact?sent=1");
  }
  return (
    <main className="wrap" style={{ padding: "48px 20px", maxWidth: 640 }}>
      <p className="kicker">Contact</p>
      <h1 style={{ fontSize: "2.6rem", margin: "12px 0" }}>Écrire à AETHERIS</h1>
      <p className="lede">Garoua, Cameroun · leroipauler@gmail.com</p>
      <form action={send} style={{ display: "grid", gap: 12, marginTop: 32 }}>
        <input name="name" required placeholder="Nom" style={input} />
        <input name="email" type="email" required placeholder="Email" style={input} />
        <textarea name="message" required placeholder="Message" rows={5} style={input} />
        <button className="btn" type="submit" style={{ marginTop: 0 }}>Envoyer</button>
      </form>
    </main>
  );
}

const input = { padding: 12, background: "var(--card)", border: "1px solid var(--line)", color: "var(--ink)", borderRadius: 10 } as const;
