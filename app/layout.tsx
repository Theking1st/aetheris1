import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "AETHERIS — Holding multisectorielle",
  description: "Holding multisectorielle : digital, BTP et ingénierie, systèmes intelligents. Le commerce est une perspective.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <header className="wrap">
          <nav className="nav">
            <Link href="/" className="logo"><img src={IMAGES.mark} alt="AETHERIS" /></Link>
            <Link href="/a-propos">La holding</Link>
            <Link href="/poles">Nos pôles</Link>
            <Link href="/produits">Nos produits</Link>
            <Link href="/realisations">Réalisations</Link>
            <Link href="/savoirs">Knowledge Hub</Link>
            <Link href="/contact" className="cta">Contact</Link>
          </nav>
        </header>
        {children}
        <footer>
          <div className="wrap">AETHERIS · Garoua, Cameroun · Holding multisectorielle</div>
        </footer>
      </body>
    </html>
  );
}
