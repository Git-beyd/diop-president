# DIOP — Candidat WAKO Africa · Site de campagne

Site one-page à défilement horizontal pour la candidature de **Yakhya DIOP**
à la présidence de WAKO Africa (mandat 2026-2030).

Stack : **Next.js 14** · App Router · TypeScript · Three.js · next/font.

## Installation

```bash
cd site
npm install
npm run dev
```

Puis ouvrir [http://localhost:3000](http://localhost:3000).

## Scripts

| Commande         | Description                       |
|------------------|-----------------------------------|
| `npm run dev`    | Serveur de développement          |
| `npm run build`  | Build de production               |
| `npm run start`  | Lance la build de production      |

## Déploiement Docker

Image Next.js **standalone** multi-stage (image finale ~150 MB sur `node:20-alpine`,
utilisateur non-root, healthcheck intégré).

```bash
# Build
docker build -t diop-site .

# Run
docker run -p 3000:3000 diop-site
```

Ou via **docker compose** :

```bash
docker compose up -d --build
docker compose logs -f
docker compose down
```

Le port exposé est `3000` (modifiable via la variable `PORT`). L'image tourne
en utilisateur `nextjs` (uid 1001), avec `NODE_ENV=production` et la télémétrie
Next.js désactivée.

### Déploiement derrière un reverse proxy

Derrière Nginx / Traefik / Caddy, pointer sur `http://diop-site:3000`. Exemple
pour Traefik dans `docker-compose.yml` :

```yaml
labels:
  - "traefik.enable=true"
  - "traefik.http.routers.diop.rule=Host(`yakhyapresident.org`)"
  - "traefik.http.routers.diop.entrypoints=websecure"
  - "traefik.http.routers.diop.tls.certresolver=le"
  - "traefik.http.services.diop.loadbalancer.server.port=3000"
```

## Navigation

- **Molette / flèches ↑↓←→ / espace** — slide suivante / précédente
- **Touch swipe horizontal** — mobile (sous 820px : défilement vertical natif)
- **Nav dots + flèches en bas** — navigation directe
- **Home / End** — première / dernière slide

## Structure

```
site/
├── app/
│   ├── layout.tsx      # fonts, metadata
│   ├── page.tsx        # entrée
│   └── globals.css     # toutes les règles CSS
├── components/
│   ├── HorizontalSite.tsx   # conteneur principal + logique nav
│   ├── HeroScene.tsx        # scène Three.js (hero 3D)
│   ├── Loader.tsx
│   ├── Cursor.tsx
│   ├── TopBar.tsx
│   ├── BottomNav.tsx
│   ├── ScrollHint.tsx
│   └── slides/
│       ├── SlideCover.tsx       # hero + portrait + 3D ring
│       ├── SlideProfile.tsx     # onglets interactifs
│       ├── SlideVision.tsx      # kinetic marquee
│       ├── SlideBilan.tsx       # flip cards + bar chart + checklist
│       ├── SlideProgramme.tsx   # switcher 5 piliers
│       ├── SlideLeader.tsx      # quote + Ken Burns
│       ├── SlidePlan.tsx        # timeline 100 jours interactive
│       └── SlideCTA.tsx
└── public/images/
    ├── photo-01.JPG … photo-05.JPG
```

## Palette & typographie

- **Gold** `#D4AF37`, **Gold light** `#F5D05E`, **Dark** `#070707`
- Drapeau Sénégal : **green** `#009A44`, **yellow** `#FDEF42`, **red** `#E31B23`
- Polices Google Fonts via `next/font` : **Oswald** (titres) · **Raleway** (corps) · **Bebas Neue** (kinétique) · **IBM Plex Mono** (data stamps)

## Contact

- contact@yakhyapresident.org
- presse@yakhyapresident.org
- soutien@yakhyapresident.org
- equipe@yakhyapresident.org
