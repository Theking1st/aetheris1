"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CATEGORIES, PROJECTS } from "@/lib/data";

export default function Realisations() {
  const [category, setCategory] = useState("Toutes");
  const [query, setQuery] = useState("");
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      if (category !== "Toutes" && category === "Développement web et mobile" && project.category !== "Web") return false;
      if (category !== "Toutes" && category !== "Développement web et mobile" && project.category !== category) return false;
      if (!q) return true;
      return `${project.name} ${project.summary}`.toLowerCase().includes(q);
    });
  }, [category, query]);

  return (
    <main className="wrap page">
      <p className="kicker">Portfolio</p>
      <h1>Ce qui peut être montré.</h1>
      <p className="lede">Les filtres parcourent les réalisations publiées. Un dossier sans documents n'apparaît pas ici.</p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28, alignItems: "center" }}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher une réalisation" aria-label="Rechercher" className="field" style={{ background: "var(--card)", border: "1px solid var(--line)", color: "var(--ink)", borderRadius: 10, padding: "12px 14px", minWidth: 240 }} />
        <div style={{ display: "flex", gap: 8, overflowX: "auto" }}>
          {CATEGORIES.map((item) => (
            <button key={item} type="button" onClick={() => setCategory(item)} style={{ border: "1px solid var(--line)", background: category === item ? "var(--ink)" : "transparent", color: category === item ? "var(--paper)" : "var(--ink)", padding: "8px 12px", borderRadius: 10, whiteSpace: "nowrap", cursor: "pointer" }}>{item}</button>
          ))}
        </div>
      </div>
      {visible.length === 0 ? (
        <p style={{ marginTop: 28, border: "1px solid var(--line)", padding: 20, color: "var(--muted)" }}>Aucune réalisation publiée dans cette sélection.</p>
      ) : (
        <div className="poles">
          {visible.map((project) => (
            <Link key={project.slug} href={`/realisations/${project.slug}`} className="card" style={{ padding: 24, border: "1px solid var(--line)" }}>
              <p className="meta">{project.category}</p>
              <h2 style={{ fontSize: "1.8rem", marginTop: 10 }}>{project.name}</h2>
              <p style={{ padding: 0, marginTop: 10 }}>{project.summary}</p>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
