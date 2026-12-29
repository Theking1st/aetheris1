import { PRODUCTS } from "@/lib/data";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function Produit({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();
  return (
    <main className="wrap page">
      <p className="kicker">{product.status}</p>
      <h1>{product.name}</h1>
      <p className="lede">{product.summary}</p>
      <div className="poles" style={{ alignItems: "start" }}>
        <section>
          <h2 style={{ fontSize: "1.5rem" }}>Concept</h2>
          {product.concept.split("\n\n").map((p) => <p key={p.slice(0, 16)} style={{ color: "var(--muted)", marginTop: 12 }}>{p}</p>)}
        </section>
        <section style={{ border: "1px solid var(--line)", padding: 24 }}>
          <h2 style={{ fontSize: "1.5rem" }}>Disponible aujourd'hui</h2>
          <p style={{ color: "var(--muted)", marginTop: 12 }}>{product.available}</p>
        </section>
      </div>
      <h2 style={{ fontSize: "1.5rem" }}>Objectifs</h2>
      <ul style={{ marginTop: 12, padding: 0, listStyle: "none" }}>
        {product.objectives.map((item) => (
          <li key={item} style={{ borderLeft: "2px solid var(--blue)", paddingLeft: 12, color: "var(--muted)", marginTop: 10 }}>{item}</li>
        ))}
      </ul>
      <h2 style={{ fontSize: "1.5rem", marginTop: 32 }}>Perspectives, non opérationnelles</h2>
      <p style={{ color: "var(--muted)", marginTop: 12, maxWidth: 720 }}>{product.outlook}</p>
    </main>
  );
}
