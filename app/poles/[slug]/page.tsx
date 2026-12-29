import { POLES, PROJECTS } from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return POLES.map((p) => ({ slug: p.slug }));
}

export default async function Pole({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pole = POLES.find((p) => p.slug === slug);
  if (!pole) notFound();
  const related = slug === "digital-informatique" ? PROJECTS : [];
  return (
    <main className="wrap page">
      <figure style={{ margin: 0 }}>
        <img src={pole.image} alt={pole.alt} style={{ width: "100%", maxHeight: 448, objectFit: "cover", borderRadius: 16 }} />
        <figcaption style={{ color: "var(--muted)", fontSize: 12, marginTop: 8 }}>{pole.credit}</figcaption>
      </figure>
      <p className="kicker" style={{ marginTop: 28 }}>{pole.status}</p>
      <h1>{pole.title}</h1>
      <p className="lede">{pole.summary}</p>
      <ul className="chips">{pole.expertises.map((e) => <li key={e}>{e}</li>)}</ul>
      <div className="poles">
        <section><h2 style={{ fontSize: "1.5rem" }}>Cadre</h2><p style={{ color: "var(--muted)", marginTop: 12 }}>{pole.problems}</p></section>
        <section><h2 style={{ fontSize: "1.5rem" }}>Ce que le pôle couvre</h2><p style={{ color: "var(--muted)", marginTop: 12 }}>{pole.solutions}</p></section>
      </div>
      <h2 style={{ fontSize: "1.5rem", marginTop: 24 }}>Réalisations associées</h2>
      {related.length === 0 ? (
        <p style={{ color: "var(--muted)", marginTop: 12 }}>Aucune réalisation publique n'est encore rattachée à ce pôle.</p>
      ) : (
        <ul className="team">
          {related.map((project) => (
            <li key={project.slug} style={{ gridTemplateColumns: "1fr" }}>
              <Link href={`/realisations/${project.slug}`}>
                <span className="meta">{project.category}</span>
                <span style={{ display: "block", fontSize: "1.25rem", marginTop: 6 }}>{project.name}</span>
                <span style={{ display: "block", color: "var(--muted)", marginTop: 6 }}>{project.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
