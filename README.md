# KALASPARSH — College Art Club Website

A single-page, exhibition-inspired Next.js (App Router, JavaScript) website for **KALASPARSH** — *"Where Imagination Finds Its Canvas."*

## 1. Required Media Assets (Drop Your Official Files Here)

The code already references your exact asset paths without altering or recreating them:

- **Official Logo**: `public/images/kalasparsh-logo.png`
- **Cinematic Intro Video**: `public/videos/kalasparsh-intro.mp4`
- **Optional Poster Image**: `public/images/kalasparsh-poster.jpg` (falls back to `public/images/placeholders/hero-poster.svg` if not added)

## 2. Editable Content Files

All placeholder copy, events, artworks, team profiles, and monthly features live in `src/data/`:

- `src/data/siteConfig.js` — Club branding, navigation links, college info, contact info, social links, credits.
- `src/data/aboutData.js` — Club story, vision, mission, creative philosophy, scrapbook collage photos.
- `src/data/eventsData.js` — Upcoming & past events (Workshops, Competitions, Exhibitions, Cultural Events).
- `src/data/galleryData.js` — Masonry gallery items across Paintings, Sketches, Digital Art, Photography, Crafts, and Event Moments.
- `src/data/teamData.js` — Club member placeholder cards.
- `src/data/artistOfTheMonthData.js` — Featured Artist of the Month (swap each month).

## 3. Supabase & Razorpay Setup (Optional Backend Integration)

1. Copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (optional, server-only)
2. Run `supabase/schema.sql` inside your Supabase SQL Editor to create:
   - `public.artwork_submissions` table
   - `public.event_registrations` table
   - `artworks` public storage bucket
3. **Razorpay**: Paid checkout in `src/components/RegistrationSection.jsx` and `src/app/api/payments/razorpay/route.js` stays intentionally disabled until `NEXT_PUBLIC_RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and server-side signature verification are configured.

## 4. Development & Build

```bash
npm install
npm run dev
npm run build
```
