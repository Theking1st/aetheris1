import { COMPANY, TEAM, VALUES } from "@/lib/data";

export default function APropos() {
  const groups = ["Fondateurs", "Collaborateurs"];
  return (
    <main className="wrap page">
      <p className="kicker">À propos</p>
      <h1>La holding</h1>
      <p className="lede">AETHERIS regroupe plusieurs activités. Le numérique, la construction et les systèmes intelligents sont engagés. Le commerce reste une perspective.</p>
      <div className="split"><h2>Histoire</h2><div>{COMPANY.story.split("\n\n").map((p) => <p key={p.slice(0, 20)} style={{ color: "var(--muted)", marginTop: 12 }}>{p}</p>)}</div></div>
      <div className="split"><h2>Mission</h2><p style={{ color: "var(--muted)" }}>{COMPANY.mission}</p></div>
      <div className="split"><h2>Vision</h2><p style={{ color: "var(--muted)" }}>{COMPANY.vision}</p></div>
      <div className="split"><h2>Approche</h2><p style={{ color: "var(--muted)" }}>{COMPANY.approach}</p></div>
      <h2 style={{ fontSize: "1.875rem", marginTop: 56 }}>Valeurs</h2>
      <ul className="values">
        {VALUES.map((v) => <li key={v.title}><h3 style={{ fontSize: "1.4rem" }}>{v.title}</h3><p>{v.body}</p></li>)}
      </ul>
      <h2 style={{ fontSize: "1.875rem", marginTop: 56 }}>Organisation</h2>
      <p style={{ color: "var(--muted)", maxWidth: 640, marginTop: 12 }}>Trois cercles : les fondateurs, les collaborateurs de l'équipe, et les contributeurs. Les diplômes ci-dessous viennent du site précédent. Aucune expérience supplémentaire n'a été ajoutée.</p>
      {groups.map((group) => (
        <section key={group} style={{ marginTop: 32 }}>
          <h3 style={{ fontSize: "1.4rem" }}>{group}</h3>
          <ul className="team">
            {TEAM.filter((p) => p.group === group).map((p) => (
              <li key={p.name}><b>{p.name}</b><span style={{ color: "var(--muted)" }}>{p.role}</span><span style={{ color: "var(--muted)", fontSize: 14 }}>{p.diploma}</span></li>
            ))}
          </ul>
        </section>
      ))}
      <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 20 }}>Aucun contributeur n'est publié pour l'instant. Ce cercle accueillera les personnes qui déposent une ressource ou une réalisation sans faire partie du noyau.</p>
    </main>
  );
}
