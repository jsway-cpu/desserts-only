# Desserts Only (OKC) — swipeable dessert discovery web app

Mobile-first vertical feed (TikTok-style) for dessert photos/videos.  
Built with **Next.js (App Router) + Tailwind + optional Supabase**.

## 1) Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## 2) Deploy (Vercel)
1. Push this repo to GitHub
2. In Vercel: **New Project → Import Git Repository**
3. Add environment variables (optional):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy

## 3) Data
- If Supabase env vars are NOT set, the app uses `lib/demo-data.ts`.
- If set, it calls `lib/data.ts` which reads from Supabase tables.

### Supabase table suggestions
**bakeries**
- id (uuid, pk)
- name (text)
- city (text)
- instagram (text)
- phone (text)
- address (text)
- website (text)

**desserts**
- id (uuid, pk)
- title (text)
- media_type (text) // 'image' | 'video'
- media_url (text)
- price (text)
- tags (text[]) // e.g. {cookies, cake, vegan}
- bakery_id (uuid, fk -> bakeries.id)

## 4) Features
- Full-screen snap scrolling feed
- Tap for details (bakery + CTA buttons)
- Filters (tags)
- Search
- Demo content ready

## 5) Next upgrades
- Auth (creator uploads)
- Admin dashboard for adding desserts
- Sponsored placements
- Map view
