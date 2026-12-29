import Link from "next/link";
import { COMPANY, POLES, PRODUCTS, PROJECTS, VALUES } from "@/lib/data";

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
                <span className={["meta tone-1", "meta tone-2", "meta tone-3", "meta tone-4"][i]}>{String(i + 1).padStart(2, "0")}</span>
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
                    <p className={i === 3 ? "meta tone-4" : `meta tone-${i + 1}`}>{String(i + 1).padStart(2, "0")} · {p.status}</p>
                    <h3 style={{ fontSize: "1.5rem", marginTop: 4 }}>{p.title}</h3>
                  </div>
                </div>
                <div className="card-foot">
                  <p>{p.short}</p>
                  <span className="meta">Découvrir</span>
                </div>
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
        <section className="split">
          <h2 style={{ fontSize: "1.875rem" }}>L'entreprise</h2>
          <div>
            {COMPANY.story.split("\n\n").map((part) => (
              <p key={part.slice(0, 24)} style={{ color: "var(--muted)", marginTop: 12 }}>{part}</p>
            ))}
            <Link href="/a-propos" style={{ display: "inline-block", marginTop: 16, fontSize: 14, textDecoration: "underline" }}>Mission, vision et équipe</Link>
          </div>
        </section>
        <section className="section">
          <h2 style={{ fontSize: "1.875rem" }}>Produits</h2>
          <p style={{ color: "var(--muted)", marginTop: 8 }}>Projets du pôle Systèmes intelligents. Aucun n'est en service.</p>
          <div className="poles">
            {PRODUCTS.map((item) => (
              <Link key={item.slug} href={`/produits/${item.slug}`} className="card" style={{ padding: 24 }}>
                <p className="meta gold">{item.status}</p>
                <h3 style={{ fontSize: "1.5rem", marginTop: 8 }}>{item.name}</h3>
                <p style={{ padding: 0, marginTop: 12 }}>{item.summary}</p>
              </Link>
            ))}
          </div>
        </section>
        <section className="section">
          <h2 style={{ fontSize: "1.875rem" }}>Réalisations</h2>
          <div className="poles">
            {PROJECTS.map((item) => (
              <Link key={item.slug} href={`/realisations/${item.slug}`} className="card" style={{ padding: 24 }}>
                <p className="meta">{item.category}</p>
                <h3 style={{ fontSize: "1.5rem", marginTop: 8 }}>{item.name}</h3>
                <p style={{ padding: 0, marginTop: 12 }}>{item.summary}</p>
              </Link>
            ))}
          </div>
        </section>
        <section className="split">
          <h2 style={{ fontSize: "1.875rem" }}>Manière de travailler</h2>
          <div>
            <p style={{ color: "var(--muted)" }}>{COMPANY.approach}</p>
            <ul className="values">
              {VALUES.map((value) => (
                <li key={value.title}><h3 style={{ fontSize: "1.25rem" }}>{value.title}</h3><p>{value.body}</p></li>
              ))}
            </ul>
          </div>
        </section>
        <section className="band">
          <h2 style={{ fontSize: "2rem", maxWidth: "20ch" }}>Un projet, un produit, un partenariat.</h2>
          <p style={{ color: "var(--muted)", marginTop: 12, maxWidth: 560 }}>Écrivez-nous pour une collaboration, une prestation ou une simple prise de contact.</p>
          <div className="actions">
            <Link href="/contact" className="btn">Écrire</Link>
            <Link href="/savoirs" className="ghost">Bibliothèque technique</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
