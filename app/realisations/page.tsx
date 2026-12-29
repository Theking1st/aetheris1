import { PROJECTS } from "@/lib/data";

export default function Realisations() {
  return (
    <main className="wrap" style={{ padding: "48px 20px" }}>
      <p className="kicker">Réalisations</p>
      <h1 style={{ fontSize: "2.6rem", margin: "12px 0" }}>Ce qui est documenté.</h1>
      {PROJECTS.map((p) => (
        <div key={p.slug} className="row">
          <p className="meta">{p.category}</p>
          <div>
            <h2 style={{ fontSize: "1.6rem" }}>{p.name}</h2>
            <p style={{ color: "var(--muted)", marginTop: 8 }}>{p.summary}</p>
            {p.url ? <a href={p.url} style={{ color: "var(--blue)" }}>{p.url}</a> : null}
          </div>
        </div>
      ))}
    </main>
  );
}
