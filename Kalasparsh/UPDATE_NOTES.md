# KalaSparsh website content update

This update keeps the existing Next.js page structure and visual components while refreshing the About, Events, and Gallery content.

## Updated
- Replaced the About introduction, club story, vision, mission, and creative philosophy with the supplied copy.
- Replaced About scrapbook placeholders with photographs extracted from the 15 August, MATISHRI, and Canva Workshop reports. Removed the captions beneath the scrapbook frames.
- Replaced sample event cards with three upcoming events and three documented past events.
- Added event-specific photographs from the supplied project assets and event reports.
- Replaced gallery placeholders with selected past-event photographs. The event title appears in the image hover overlay; removed the text placard below each gallery image.
- Removed an unused local `file:../LBS` dependency so the project can be installed independently.

## Run locally
1. Install Node.js (the project uses Next.js 14).
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in the required Supabase/Razorpay values if those features are needed.
4. Run `npm run dev` and open `http://localhost:3000`.

The Register Now buttons retain the website's existing registration-section navigation. Add confirmed event-specific registration URLs or form rules when the organizers provide them.

## Image note
The included report photos are the actual photographs embedded in the supplied event reports. Upcoming event cards use the closest relevant art/exhibition images available in the supplied website assets; replace them with official event posters or photos when those are ready.
