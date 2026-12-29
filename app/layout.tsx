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

const TIKTOK = "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@500;600;700&display=swap" rel="stylesheet" />
        <style>{".foot{display:grid;grid-template-columns:1.4fr .8fr .8fr;gap:32px;padding:48px 20px}.foot a:not(.logo):not(.logo-plain):not(.soc){display:inline-flex;align-items:center;gap:8px}.logo-plain{display:block;width:138px;height:44px;overflow:hidden;flex:none}.logo-plain img{width:179.7px;max-width:none;height:auto;margin:-67.7px 0 0 -20.8px;display:block;filter:url(#logo-cut)}.soc-row{display:flex;gap:8px;margin-top:18px}.soc{width:36px;height:36px;border:1px solid var(--line);border-radius:10px;display:inline-flex;align-items:center;justify-content:center;background:transparent;padding:0}.soc svg{display:block}@media(max-width:900px){.foot{grid-template-columns:1fr}}"}</style>
      </head>
      <body>
        <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
          <filter id="logo-cut" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  1.35 1.35 1.35 0 -0.22" />
          </filter>
          <radialGradient id="ig-mark" cx="30%" cy="107%" r="150%">
            <stop offset="0%" stopColor="#fdf497" />
            <stop offset="45%" stopColor="#fd5949" />
            <stop offset="60%" stopColor="#d6249f" />
            <stop offset="90%" stopColor="#285AEB" />
          </radialGradient>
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
              <div className="soc-row" aria-label="Réseaux">
                <a className="soc" href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#25D366" d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10.1 10.1 0 0 0 4.65 1.12h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 13.92c-.24.68-1.4 1.25-1.93 1.33-.49.07-1.1.1-1.78-.11-.41-.13-.94-.3-1.62-.59-2.85-1.23-4.7-4.1-4.84-4.29-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.27.64-.39.85-.39h.61c.2 0 .46-.07.72.55.27.64.91 2.22.99 2.38.08.16.13.35.03.56-.1.21-.15.34-.3.52-.15.18-.31.4-.44.54-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.13.63-.08.17-.21.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.13.07.73-.17 1.41z" /></svg>
                </a>
                <span className="soc" role="img" aria-label="TikTok, compte à relier" title="Compte TikTok à relier">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#25F4EE" d={TIKTOK} transform="translate(-0.7 0.35)" />
                    <path fill="#FE2C55" d={TIKTOK} transform="translate(0.7 -0.25)" />
                    <path fill="#fff" d={TIKTOK} />
                  </svg>
                </span>
                <span className="soc" role="img" aria-label="Facebook, compte à relier" title="Compte Facebook à relier">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#1877F2" fillRule="evenodd" d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.09 24 18.1 24 12.07z" /></svg>
                </span>
                <span className="soc" role="img" aria-label="Instagram, compte à relier" title="Compte Instagram à relier">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#ig-mark)" />
                    <circle cx="12" cy="12" r="4.2" fill="none" stroke="#fff" strokeWidth="1.7" />
                    <circle cx="17.2" cy="6.8" r="1.1" fill="#fff" />
                  </svg>
                </span>
              </div>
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
