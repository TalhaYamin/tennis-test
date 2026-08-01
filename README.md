# Tennis Live Scores Dashboard

Next.js implementation of the **Live Scores** page from the [Dashboard Tennis (Community) Figma](https://www.figma.com/design/ylaObSiY54Xmw7AaJZDbEv/Dashboard-Tennis--Community---Copy-?node-id=1-4).

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- In-memory Live Score API (`GET /api/live-score`)

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Live Score

The **Your Next Match** card fetches `/api/live-score` (dummy in-memory JSON, loading + error states). All other sections are static.

## Build

```bash
npm run build
npm start
```
# tennis-test
