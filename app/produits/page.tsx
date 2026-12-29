import Link from "next/link";
import { PRODUCTS } from "@/lib/data";

export default function Produits() {
  return (
    <main className="wrap page">
      <p className="kicker">Produits</p>
      <h1>Ce qu'AETHERIS développe, pas ce qu'elle vend déjà.</h1>
      <p className="lede">Un produit appartient à un pôle. Tant qu'il est en développement, il n'est pas un service.</p>
      <div style={{ display: "grid", gap: 16, marginTop: 32 }}>
        {PRODUCTS.map((p) => (
          <article key={p.slug} style={{ border: "1px solid var(--line)", padding: 28 }}>
            <p className="meta gold">{p.status}</p>
            <h2 style={{ fontSize: "2rem", marginTop: 10 }}>{p.name}</h2>
            <p style={{ color: "var(--muted)", maxWidth: 640, marginTop: 12 }}>{p.summary}</p>
            <Link href={`/produits/${p.slug}`} style={{ display: "inline-block", marginTop: 16, fontSize: 14, textDecoration: "underline" }}>Fiche produit</Link>
          </article>
        ))}
      </div>
    </main>
  );
}
