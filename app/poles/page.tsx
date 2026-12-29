import Link from "next/link";
import { POLES } from "@/lib/data";

export default function Poles() {
  return (
    <main className="wrap page">
      <p className="kicker">Pôles</p>
      <h1>Quatre activités, pas quatre sociétés.</h1>
      <p className="lede">Le web, l'intelligence artificielle, l'IoT ou la domotique sont des expertises. Elles appartiennent à un pôle.</p>
      <div className="poles">
        {POLES.map((p, i) => (
          <Link key={p.slug} href={`/poles/${p.slug}`} className="card">
            <div className="shot" style={{ height: 288 }}>
              <img src={p.image} alt={p.alt} />
              <div className="veil" />
              <div className="cap">
                <p className="meta">{String(i + 1).padStart(2, "0")}</p>
                <h2 style={{ fontSize: "1.8rem", marginTop: 6 }}>{p.title}</h2>
                <p style={{ padding: 0, marginTop: 8 }}>{p.short}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
