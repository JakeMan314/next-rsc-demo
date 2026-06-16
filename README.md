# Next.js Rendering Demo

A small App Router app demonstrating **RSC**, **SSR**, **ISR**, and **CSR**.

## Pages

| Route | Strategy | What to notice |
|-------|----------|----------------|
| `/` | Router | Links to all examples |
| `/rsc` | RSC (default) | Server-rendered timestamp, no client JS for the data |
| `/ssr` | SSR | Values change on every refresh |
| `/isr` | ISR | Values cached for 30s, then revalidated |
| `/csr` | CSR | Loading state → client fetch via `/api/time` |
| `/revalidate` | SSR + Client | Cached data + button calls `updateTag()` via Server Action |

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For ISR behavior closest to production:

```bash
npm run build
npm start
```

## Key files

- `src/app/page.tsx` — home router
- `src/app/rsc/page.tsx` — default Server Component
- `src/app/ssr/page.tsx` — `dynamic = 'force-dynamic'`
- `src/app/isr/page.tsx` — `revalidate = 30`
- `src/app/csr/page.tsx` + `src/components/CsrDemo.tsx` — `'use client'`
- `src/app/api/time/route.ts` — API for client fetch
- `src/app/revalidate/page.tsx` + `actions.ts` — on-demand cache invalidation
- `src/lib/cached-data.ts` — `unstable_cache` with tags
