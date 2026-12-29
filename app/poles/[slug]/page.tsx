import { POLES } from "@/lib/data";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return POLES.map((p) => ({ slug: p.slug }));
}

export default async function Pole({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pole = POLES.find((p) => p.slug === slug);
  if (!pole) notFound();
  return (
    <main className="wrap" style={{ padding: "48px 20px" }}>
      <img src={pole.image} alt={pole.alt} style={{ width: "100%", maxHeight: 420, objectFit: "cover", borderRadius: 16 }} />
      <p className="kicker" style={{ marginTop: 24 }}>{pole.status}</p>
      <h1 style={{ fontSize: "2.8rem", margin: "8px 0" }}>{pole.title}</h1>
      <p className="lede">{pole.summary}</p>
      <ul style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 24, padding: 0, listStyle: "none" }}>
        {pole.expertises.map((e) => (
          <li key={e} style={{ border: "1px solid var(--line)", padding: "6px 10px", fontSize: 14, color: "var(--muted)" }}>{e}</li>
        ))}
      </ul>
    </main>
  );
}
