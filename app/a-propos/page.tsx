export default function APropos() {
  return (
    <main className="wrap" style={{ padding: "48px 20px" }}>
      <p className="kicker">La holding</p>
      <h1 style={{ fontSize: "2.6rem", margin: "12px 0" }}>Une holding multisectorielle.</h1>
      <p className="lede" style={{ maxWidth: "60ch" }}>
        AETHERIS regroupe plusieurs activités sous une même organisation. Le numérique, la construction et les systèmes intelligents sont engagés. Le commerce reste une perspective.
      </p>
      <p style={{ marginTop: 24, maxWidth: "60ch", color: "var(--muted)" }}>
        Les expertises — web, données, IoT, domotique, plans, notes de calcul — travaillent à l'intérieur de ces pôles. Elles n'en sont pas des filiales.
      </p>
    </main>
  );
}
