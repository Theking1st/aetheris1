# AETHERIS — Next.js

Holding multisectorielle. Déployé sur Vercel, base Neon.

## Variables d'environnement

À définir dans Vercel → Settings → Environment Variables :

| Variable | Rôle |
|---|---|
| `DATABASE_URL` | Connection string Neon (pooling) |
| `ADMIN_EMAIL` | Email du compte admin |
| `ADMIN_PASSWORD` | Mot de passe admin |
| `ADMIN_SECRET` | Chaîne aléatoire longue (sessions) |

Le premier login sur `/admin` crée le compte et les tables.

## Images

Placer dans `public/` :

- `mark.jpeg` (logo)
- `poles/digital.jpg`, `poles/btp.jpg`, `poles/systems.jpg`, `poles/commerce.jpg`

## Déploiement

Vercel détecte Next.js. Région : `fra1`. Build : `next build`.

Pages dynamiques (hub, admin, contact) : `force-dynamic`. Elles nécessitent `DATABASE_URL` au runtime, pas au build.
