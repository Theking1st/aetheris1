import { COMPANY } from "@/lib/data";
import { sql } from "@/lib/db";
import { redirect } from "next/navigation";

const INTENTS = [
  { id: "contact", label: "Message" },
  { id: "collaboration", label: "Collaboration" },
  { id: "partnership", label: "Partenariat" },
  { id: "service", label: "Prestation" },
];

export default async function Contact({ searchParams }: { searchParams: Promise<{ sent?: string }> }) {
  const { sent } = await searchParams;
  async function send(formData: FormData) {
    "use server";
    const intent = String(formData.get("intent") || "contact");
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const organization = String(formData.get("organization") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const website = String(formData.get("website") || "").trim();
    if (website) redirect("/contact?sent=1");
    if (!name || !email || message.length < 10) return;
    const label = INTENTS.find((item) => item.id === intent)?.label ?? "Message";
    const body = `[${label}]${organization ? " " + organization + " — " : " "}${message}`;
    const db = sql();
    await db`insert into inquiries (name, email, message) values (${name}, ${email}, ${body})`;
    redirect("/contact?sent=1");
  }
  return (
    <main className="wrap page" style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: 40 }}>
      <div>
        <p className="kicker">Contact</p>
        <h1>Dites ce que vous voulez construire.</h1>
        <p className="lede">Collaboration, partenariat, prestation ou simple message. Nous répondons à l'adresse indiquée.</p>
        <ul style={{ listStyle: "none", padding: 0, marginTop: 24, display: "grid", gap: 8 }}>
          <li><a href={`mailto:${COMPANY.email}`} style={{ textDecoration: "underline" }}>{COMPANY.email}</a></li>
          <li><a href={`https://wa.me/${COMPANY.whatsapp}`} style={{ textDecoration: "underline" }}>WhatsApp {COMPANY.phone}</a></li>
          <li style={{ color: "var(--muted)" }}>{COMPANY.city}, {COMPANY.country}</li>
        </ul>
      </div>
      {sent ? (
        <p style={{ border: "1px solid var(--line)", padding: 24 }} role="status">Message reçu. Nous vous répondrons à l'adresse indiquée.</p>
      ) : (
        <form action={send} style={{ display: "grid", gap: 14, border: "1px solid var(--line)", padding: 24 }}>
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
            <legend style={{ fontSize: 14 }}>Type de demande</legend>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 8 }}>
              {INTENTS.map((item) => (
                <label key={item.id} style={{ border: "1px solid var(--line)", padding: 12, fontSize: 14 }}>
                  <input type="radio" name="intent" value={item.id} defaultChecked={item.id === "contact"} /> {item.label}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="field">Nom<input name="name" required autoComplete="name" /></label>
          <label className="field">Adresse électronique<input name="email" type="email" required autoComplete="email" /></label>
          <label className="field">Organisation, si besoin<input name="organization" autoComplete="organization" /></label>
          <label className="field">Message<textarea name="message" required minLength={10} rows={6} /></label>
          <div style={{ position: "absolute", left: "-9999px" }} aria-hidden>
            <label>Site<input name="website" tabIndex={-1} autoComplete="off" /></div>
          <button className="btn" type="submit">Envoyer</button>
        </form>
      )}
    </main>
  );
}
