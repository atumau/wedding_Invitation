# Ashutosh & Khushi — Digital Wedding Invitation

A mobile-first, dark royal & burnished gold wedding invitation built with Next.js App Router, TypeScript, Swiper, Framer Motion, and Howler. Features pure swipe-sliding navigation (zero arrow controls), randomized section photography, live IST countdown, downloadable calendar invites, and automatic looping background music.

## Install and run

```bash
cd wedding-invitation
npm install
npm run dev
```

Open http://localhost:3000. Production: `npm run build && npm start`.

## Background Music

- **`public/audio/aaj-se-teri.mp3`**: Configured in `data/weddingConfig.ts` (`music: '/audio/aaj-se-teri.mp3'`) and wired in `hooks/useAudio.ts` to auto-play immediately on load (and automatically unlock on the very first touch, tap, or swipe if blocked by a mobile browser's autoplay policy), loop continuously, and resume cleanly when returning to the tab.

## Customize

- **`data/weddingConfig.ts`**: Update couple details, ceremony timings (`TODO_TIME` / `TODO_CONFIRM_VENUE` entries), Google Maps link, music path, and photo captions/positions.
- **`public/images/`**: All 7 optimized 900px mobile-retina couple photographs are dynamically shuffled and woven across the invitation sections.
- **`lib/calendar.ts`**: Generates single-ceremony and full-weekend `.ics` downloads plus Google Calendar links (including all-day handling when ceremony times are pending).
