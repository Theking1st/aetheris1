import { PRODUCTS } from "@/lib/data";

export default function Produits() {
  return (
    <main className="wrap" style={{ padding: "48px 20px" }}>
      <p className="kicker">Produits</p>
      <h1 style={{ fontSize: "2.6rem", margin: "12px 0" }}>Ce qu'AETHERIS développe, pas ce qu'elle vend déjà.</h1>
      <p className="lede">Un produit appartient à un pôle. Tant qu'il est en développement, il n'est pas un service.</p>
      {PRODUCTS.map((p) => (
        <div key={p.slug} className="row">
          <p className="meta gold">{p.status}</p>
          <div>
            <h2 style={{ fontSize: "1.6rem" }}>{p.name}</h2>
            <p style={{ color: "var(--muted)", marginTop: 8 }}>{p.summary}</p>
          </div>
        </div>
      ))}
    </main>
  );
}
