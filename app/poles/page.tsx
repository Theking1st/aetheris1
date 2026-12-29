import Link from "next/link";
import { POLES } from "@/lib/data";

export default function Poles() {
  return (
    <main className="wrap" style={{ padding: "48px 20px" }}>
      <p className="kicker">Pôles</p>
      <h1 style={{ fontSize: "2.6rem", margin: "12px 0 8px" }}>Quatre activités, pas quatre sociétés.</h1>
      <p className="lede">Le web, l'intelligence artificielle, l'IoT ou la domotique sont des expertises. Elles appartiennent à un pôle.</p>
      <div className="poles" style={{ marginTop: 32 }}>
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
    </main>
  );
}
