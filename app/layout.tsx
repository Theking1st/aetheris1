import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { COMPANY } from "@/lib/data";

export const metadata: Metadata = {
  title: "AETHERIS — Holding multisectorielle",
  description: "Holding multisectorielle : digital, BTP et ingénierie, systèmes intelligents. Le commerce est une perspective.",
};

const LINKS = [
  ["/a-propos", "La holding"],
  ["/poles", "Nos pôles"],
  ["/produits", "Nos produits"],
  ["/realisations", "Réalisations"],
  ["/actualites", "Actualités"],
  ["/savoirs", "Knowledge Hub"],
] as const;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@500;600;700&display=swap" rel="stylesheet" />
        <style>{".foot{display:grid;grid-template-columns:1.4fr .8fr .8fr;gap:32px;padding:48px 20px}@media(max-width:900px){.foot{grid-template-columns:1fr}}"}</style>
      </head>
      <body>
        <header className="wrap">
          <nav className="nav">
            <Link href="/" className="logo" aria-label="AETHERIS, accueil"><img src="/ae.jpeg" alt="AETHERIS" /></Link>
            {LINKS.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
            <Link href="/contact" className="cta">Contact</Link>
          </nav>
        </header>
        {children}
        <footer>
          <div className="wrap foot">
            <div>
              <Link href="/" className="logo" aria-label="AETHERIS" style={{ width: 176, height: 56 }}>
                <img src="/ae.jpeg" alt="" style={{ width: 229, margin: "-86px 0 0 -27px" }} />
              </Link>
              <p style={{ color: "var(--muted)", maxWidth: 360, marginTop: 16 }}>
                Holding multisectorielle. Quatre pôles : digital, BTP et ingénierie, systèmes intelligents, et une perspective de commerce.
              </p>
            </div>
            <div>
              <p>Plateforme</p>
              <ul style={{ listStyle: "none", padding: 0, margin: "12px 0 0", display: "grid", gap: 8, color: "var(--muted)" }}>
                {LINKS.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}
              </ul>
            </div>
            <div>
              <p>Contact</p>
              <ul style={{ listStyle: "none", padding: 0, margin: "12px 0 0", display: "grid", gap: 8, color: "var(--muted)" }}>
                <li><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
                <li><a href={`https://wa.me/${COMPANY.whatsapp}`}>WhatsApp {COMPANY.phone}</a></li>
                <li>{COMPANY.city}, {COMPANY.country}</li>
                <li><Link href="/admin/login">Administration</Link></li>
              </ul>
            </div>
          </div>
          <div style={{ borderTop: "1px solid var(--line)" }}>
            <p className="wrap" style={{ color: "var(--muted)", fontSize: 12, padding: "16px 20px" }}>
              © {new Date().getFullYear()} AETHERIS. Les réalisations publiques sont limitées aux dossiers documentés.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
