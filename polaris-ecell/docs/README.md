# E-Cell Polaris

Gen Z founder-club site for **Polaris School of Technology**, Bengaluru.

## Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4
- Motion
- Lenis
- Zod

## Run

```bash
cd polaris-ecell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Pages

`/`, `/about`, `/initiatives`, `/events`, `/startups`, `/team`, `/join`, `/contact`

Join submissions hit `POST /api/join` (validated, not persisted). Wire email or a sheet when you are ready.

Team names and social URLs in `src/lib/data.ts` are meant to be swapped for the real founding cell.

## Folders

- `public/` — every JPG/JPEG (site images + `images/originals/` source photos)
- `docs/` — every Markdown file
- `src/` — app code only
