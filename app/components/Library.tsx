"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export type ResourceRow = {
  slug: string;
  title: string;
  summary: string;
  contributor: string;
  field: string;
  category: string;
  kind: string;
  published_on: string;
};

const FIELDS = [
  { id: "civil", label: "Génie civil et ingénierie" },
  { id: "tech", label: "Informatique et technologies" },
];
const CATS: Record<string, string[]> = {
  civil: ["Dessin technique", "Topographie", "Béton armé", "Calcul des structures", "Notes de calcul", "Matériaux de construction", "Architecture", "Méthodes de construction"],
  tech: ["Programmation Python", "Développement web et mobile", "Intelligence artificielle", "Machine Learning", "Data Science", "Internet des objets", "Électronique et systèmes embarqués", "Réseaux et systèmes informatiques"],
};
const KINDS = [
  { id: "course", label: "Cours et fiche" },
  { id: "pdf", label: "Document PDF" },
  { id: "tutorial", label: "Tutoriel" },
  { id: "guide", label: "Guide pratique" },
  { id: "exercise", label: "Exercice et corrigé" },
  { id: "note", label: "Note technique" },
  { id: "case", label: "Étude de cas" },
  { id: "project", label: "Projet expliqué" },
  { id: "template", label: "Modèle téléchargeable" },
];

export function Library({ resources }: { resources: ResourceRow[] }) {
  const [field, setField] = useState("all");
  const [category, setCategory] = useState("all");
  const [kind, setKind] = useState("all");
  const [query, setQuery] = useState("");
  const categories = field === "all" ? [...CATS.civil, ...CATS.tech] : CATS[field] ?? [];
  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const resource of resources) map.set(resource.category, (map.get(resource.category) ?? 0) + 1);
    return map;
  }, [resources]);
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((item) => {
      if (field !== "all" && item.field !== field) return false;
      if (category !== "all" && item.category !== category) return false;
      if (kind !== "all" && item.kind !== kind) return false;
      if (!q) return true;
      return `${item.title} ${item.summary} ${item.contributor} ${item.category}`.toLowerCase().includes(q);
    });
  }, [resources, field, category, kind, query]);

  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 28 }}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher" aria-label="Rechercher une ressource" style={{ background: "var(--card)", border: "1px solid var(--line)", color: "var(--ink)", borderRadius: 10, padding: 12 }} />
        <select aria-label="Domaine" value={field} onChange={(e) => { setField(e.target.value); setCategory("all"); }} style={{ background: "var(--card)", border: "1px solid var(--line)", color: "var(--ink)", borderRadius: 10, padding: 12 }}>
          <option value="all">Tous les domaines</option>
          {FIELDS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
        </select>
        <select aria-label="Catégorie" value={category} onChange={(e) => setCategory(e.target.value)} style={{ background: "var(--card)", border: "1px solid var(--line)", color: "var(--ink)", borderRadius: 10, padding: 12 }}>
          <option value="all">Toutes les catégories</option>
          {categories.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <select aria-label="Type" value={kind} onChange={(e) => setKind(e.target.value)} style={{ background: "var(--card)", border: "1px solid var(--line)", color: "var(--ink)", borderRadius: 10, padding: 12 }}>
          <option value="all">Tous les types</option>
          {KINDS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
        </select>
      </div>
      <div className="split" style={{ borderTop: 0 }}>
        <aside>
          <h2 style={{ fontSize: "1.25rem" }}>Classification</h2>
          {FIELDS.map((group) => (
            <div key={group.id} style={{ marginTop: 16 }}>
              <p>{group.label}</p>
              <ul style={{ listStyle: "none", padding: 0, margin: "8px 0 0" }}>
                {CATS[group.id].map((item) => (
                  <li key={item} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--line)", padding: "4px 0", fontSize: 14, color: "var(--muted)" }}>
                    <button type="button" onClick={() => { setField(group.id); setCategory(item); }} style={{ background: "none", border: 0, color: "inherit", cursor: "pointer", textAlign: "left" }}>{item}</button>
                    <span>{counts.get(item) ?? 0}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>
        <div>
          {visible.length === 0 ? (
            <p style={{ border: "1px solid var(--line)", padding: 20, color: "var(--muted)" }}>
              {resources.length === 0
                ? "Aucune ressource n'est publiée. Le classement est prêt : les documents apparaîtront lorsqu'ils seront déposés."
                : "Aucune ressource ne correspond à cette recherche."}
            </p>
          ) : (
            <ul style={{ listStyle: "none", padding: 0, margin: 0, borderTop: "1px solid var(--line)" }}>
              {visible.map((item) => (
                <li key={item.slug} style={{ borderBottom: "1px solid var(--line)", padding: "16px 0" }}>
                  <Link href={`/savoirs/${item.slug}`}>
                    <span className="meta">{item.category}</span>
                    <span style={{ display: "block", fontSize: "1.4rem", marginTop: 6 }}>{item.title}</span>
                    <span style={{ display: "block", color: "var(--muted)", marginTop: 6 }}>{item.summary}</span>
                    <span style={{ display: "block", color: "var(--muted)", fontSize: 12, marginTop: 6 }}>{item.contributor || "Contributeur non indiqué"}{item.published_on ? ` · ${item.published_on}` : ""}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
