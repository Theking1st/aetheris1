import Link from "next/link";
import { POLES, PRODUCTS, PROJECTS } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <section className="stage">
        <div className="stage-grid" aria-hidden />
        <div className="wrap hero">
          <div>
            <p className="kicker">Garoua, Cameroun · holding multisectorielle</p>
            <h1>Plusieurs activités. Une seule organisation.</h1>
            <p className="lede">AETHERIS développe le numérique, la construction et les systèmes intelligents. Le commerce est une perspective, pas une enseigne ouverte.</p>
            <div className="actions">
              <Link href="/poles" className="btn">Voir les pôles</Link>
              <Link href="/a-propos" className="ghost">La holding</Link>
            </div>
          </div>
          <ul className="index">
            {POLES.map((p, i) => (
              <li key={p.slug}>
                <span className={p.status === "Perspective" ? "meta gold" : "meta"}>{String(i + 1).padStart(2, "0")}</span>
                <b>{p.status === "Perspective" ? "Commerce — perspective" : p.title}</b>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="wrap">
        <section className="section">
          <p className="kicker">Activités</p>
          <h2 style={{ fontSize: "1.875rem", margin: "8px 0 4px" }}>Quatre pôles</h2>
          <p style={{ color: "var(--muted)", fontSize: 14, maxWidth: 560 }}>Les grandes activités de la holding. Les expertises travaillent à l'intérieur.</p>
          <div className="poles">
            {POLES.map((p, i) => (
              <Link key={p.slug} href={`/poles/${p.slug}`} className="card">
                <div className="shot">
                  <img src={p.image} alt={p.alt} />
                  <div className="veil" />
                  <div className="cap">
                    <p className="meta">{String(i + 1).padStart(2, "0")} · {p.status}</p>
                    <h3 style={{ fontSize: "1.5rem", marginTop: 4 }}>{p.title}</h3>
                  </div>
                </div>
                <p>{p.short}</p>
              </Link>
            ))}
          </div>
        </section>
        <section className="defs">
          <div><h3>Pôles</h3><p>Les grandes activités de la holding.</p></div>
          <div><h3>Expertises</h3><p>Les compétences mobilisées dans un pôle.</p></div>
          <div><h3>Produits</h3><p>Ce qu'AETHERIS développe pour elle-même.</p></div>
          <div><h3>Réalisations</h3><p>Ce qui a été conçu ou livré, et documenté.</p></div>
        </section>
        <section className="section">
          <h2 style={{ fontSize: "1.875rem" }}>Produits</h2>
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
          <h2 style={{ fontSize: "1.875rem" }}>Réalisations</h2>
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
      </div>
    </main>
  );
}
