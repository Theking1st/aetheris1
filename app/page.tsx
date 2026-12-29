import Link from "next/link";
import { POLES, PRODUCTS, PROJECTS } from "@/lib/data";

export default function Home() {
  return (
    <main className="wrap">
      <section className="hero">
        <div>
          <p className="kicker">Garoua, Cameroun · Holding multisectorielle</p>
          <h1>Plusieurs activités. Une organisation.</h1>
          <p className="lede">AETHERIS développe le numérique, la construction et les systèmes intelligents. Le commerce reste une perspective, pas une enseigne ouverte.</p>
          <Link href="/poles" className="btn">Voir les pôles</Link>
        </div>
        <ul className="index">
          {POLES.map((p, i) => (
            <li key={p.slug}>
              <span className={p.status === "Perspective" ? "gold" : ""}>{String(i + 1).padStart(2, "0")}</span>
              <div><b>{p.title}</b><em>{p.short}</em></div>
            </li>
          ))}
        </ul>
      </section>
      <section className="section">
        <p className="kicker">Activités</p>
        <h2 style={{ fontSize: "2rem", margin: "8px 0 20px" }}>Quatre pôles</h2>
        <div className="poles">
          {POLES.map((p) => (
            <Link key={p.slug} href={`/poles/${p.slug}`} className="card">
              <img src={p.image} alt={p.alt} />
              <div>
                <p className="meta">{p.status}</p>
                <h3>{p.title}</h3>
                <p>{p.short}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="section">
        <h2 style={{ fontSize: "2rem" }}>Produits</h2>
        <p style={{ color: "var(--muted)", marginTop: 8 }}>Projets du pôle Systèmes intelligents. Aucun n'est en service.</p>
        {PRODUCTS.map((item) => (
          <div key={item.slug} className="row">
            <p className="meta gold">{item.status}</p>
            <div>
              <h3 style={{ fontSize: "1.4rem" }}>{item.name}</h3>
              <p style={{ color: "var(--muted)", margin: "6px 0 0" }}>{item.summary}</p>
            </div>
          </div>
        ))}
      </section>
      <section className="section">
        <h2 style={{ fontSize: "2rem" }}>Réalisations</h2>
        {PROJECTS.map((item) => (
          <div key={item.slug} className="row">
            <p className="meta">{item.category}</p>
            <div>
              <h3 style={{ fontSize: "1.4rem" }}>{item.name}</h3>
              <p style={{ color: "var(--muted)", margin: "6px 0 0" }}>{item.summary}</p>
              {item.url ? <a href={item.url} style={{ color: "var(--blue)", fontSize: 14 }}>assion-org.com</a> : null}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
