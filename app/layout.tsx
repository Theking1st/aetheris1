import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Building2, Cpu, FolderKanban, LayoutDashboard, Library, Mail, MapPin, MessageCircle, Newspaper } from "lucide-react";
import { COMPANY } from "@/lib/data";

export const metadata: Metadata = {
  title: "AETHERIS — Holding multisectorielle",
  description: "Holding multisectorielle : digital, BTP et ingénierie, systèmes intelligents. Le commerce est une perspective.",
};

const LINKS = [
  { href: "/a-propos", label: "La holding", icon: Building2 },
  { href: "/poles", label: "Nos pôles", icon: LayoutDashboard },
  { href: "/produits", label: "Nos produits", icon: Cpu },
  { href: "/realisations", label: "Réalisations", icon: FolderKanban },
  { href: "/actualites", label: "Actualités", icon: Newspaper },
  { href: "/savoirs", label: "Knowledge Hub", icon: Library },
] as const;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@500;600;700&display=swap" rel="stylesheet" />
        <style>{".foot{display:grid;grid-template-columns:1.4fr .8fr .8fr;gap:32px;padding:48px 20px}.foot a:not(.logo):not(.logo-plain){display:inline-flex;align-items:center;gap:8px}.logo-plain{display:block;width:138px;height:44px;overflow:hidden;flex:none}.logo-plain img{width:179.7px;max-width:none;height:auto;margin:-67.7px 0 0 -20.8px;display:block;filter:url(#logo-cut)}@media(max-width:900px){.foot{grid-template-columns:1fr}}"}</style>
      </head>
      <body>
        <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
          <filter id="logo-cut" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  1.35 1.35 1.35 0 -0.22" />
          </filter>
        </svg>
        <header className="wrap">
          <nav className="nav">
            <Link href="/" className="logo" aria-label="AETHERIS, accueil"><img src="/ae.jpeg" alt="AETHERIS" /></Link>
            {LINKS.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
            <Link href="/contact" className="cta">Contact</Link>
          </nav>
        </header>
        {children}
        <footer>
          <div className="wrap foot">
            <div>
              <Link href="/" className="logo-plain" aria-label="AETHERIS"><img src="/ae.jpeg" alt="AETHERIS" /></Link>
              <p style={{ color: "var(--muted)", maxWidth: 360, marginTop: 16 }}>
                Holding multisectorielle. Quatre pôles : digital, BTP et ingénierie, systèmes intelligents, et une perspective de commerce.
              </p>
            </div>
            <div>
              <p>Plateforme</p>
              <ul style={{ listStyle: "none", padding: 0, margin: "12px 0 0", display: "grid", gap: 8, color: "var(--muted)" }}>
                {LINKS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}><item.icon size={16} strokeWidth={1.5} aria-hidden />{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p>Contact</p>
              <ul style={{ listStyle: "none", padding: 0, margin: "12px 0 0", display: "grid", gap: 8, color: "var(--muted)" }}>
                <li><a href={`mailto:${COMPANY.email}`}><Mail size={16} strokeWidth={1.5} aria-hidden />{COMPANY.email}</a></li>
                <li><a href={`https://wa.me/${COMPANY.whatsapp}`}><MessageCircle size={16} strokeWidth={1.5} aria-hidden />WhatsApp {COMPANY.phone}</a></li>
                <li style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><MapPin size={16} strokeWidth={1.5} aria-hidden />{COMPANY.city}, {COMPANY.country}</li>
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
