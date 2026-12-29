import { PROJECTS } from "@/lib/data";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function Realisation({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();
  return (
    <main className="wrap page">
      <p className="kicker">{project.category}</p>
      <h1>{project.name}</h1>
      <p className="lede">{project.summary}</p>
      <section style={{ marginTop: 36 }}><h2 style={{ fontSize: "1.5rem" }}>Problématique</h2><p style={{ color: "var(--muted)", marginTop: 10 }}>{project.problem}</p></section>
      <section style={{ marginTop: 28 }}><h2 style={{ fontSize: "1.5rem" }}>Objectifs</h2><p style={{ color: "var(--muted)", marginTop: 10 }}>{project.objectives}</p></section>
      <section style={{ marginTop: 28 }}><h2 style={{ fontSize: "1.5rem" }}>Approche</h2><p style={{ color: "var(--muted)", marginTop: 10 }}>{project.approach}</p></section>
      <section style={{ marginTop: 28 }}>
        <h2 style={{ fontSize: "1.5rem" }}>Technologies et outils</h2>
        <ul className="chips">{project.technologies.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      <section style={{ marginTop: 28 }}><h2 style={{ fontSize: "1.5rem" }}>Résultats et livrables</h2><p style={{ color: "var(--muted)", marginTop: 10 }}>{project.results}</p></section>
      <section style={{ marginTop: 28 }}>
        <h2 style={{ fontSize: "1.5rem" }}>Contributions</h2>
        <ul style={{ color: "var(--muted)", marginTop: 10 }}>{project.contributors.map((person) => <li key={person}>{person}</li>)}</ul>
      </section>
      <section style={{ marginTop: 28, border: "1px solid var(--line)", padding: 20 }}>
        <h2 style={{ fontSize: "1.5rem" }}>Documents</h2>
        <p style={{ color: "var(--muted)", marginTop: 10 }}>{project.documents}</p>
      </section>
      {project.url ? <p style={{ marginTop: 20 }}><a href={project.url} style={{ color: "var(--blue)" }}>Voir la réalisation</a></p> : null}
    </main>
  );
}
