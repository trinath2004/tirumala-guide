# Tirumala Guide

An unofficial, information-only guide to Tirumala and Tirupati, built on the same React + Vite framework as
`shops-app-mts-v2` (HashRouter, theme and toasts, Leaflet map, Ctrl+K search with voice, English/Telugu switch,
print and share, offline-ready). **It has no cart, no booking, no payments and no accounts.**

## Run it
```
npm install
npm run dev        # development
npm run build      # production build in dist/
npm test           # 39 tests
```

## What is inside (all under "More ▾" and the top bar)
Temple & History · Darshan (10 types, timings, prices, quota release pattern, dress code, rules) · Sevas (daily, weekly,
Tiruchanoor) · Special Days (by month, Brahmotsavam day by day) · Getting There (air, rail, road, bus, both footpaths)
· Stay (TTD rooms, availability panel, cottage areas, mutts, Tirupati hotels) · Food (free Annaprasadam, prasadam,
stalls, Tirupati restaurants) · Places to Visit (30 places with timings, entry, tips, maps) · Sanctuaries ·
Map (58 pins, filters, Find me) · Plan & My List (save places, route in Google Maps, sample 1/2/3-day plans) ·
Essentials & FAQ · Report a correction · About, Credits, Privacy, Contact, Visitor numbers.

## Room availability (important)
No public feed of TTD's live rooms exists, so this app does NOT invent numbers. The "Stay" page reads
`public/availability.json`. Fill in `total` and `available` for each group, set `updated` to an ISO time such as
`2026-11-25T08:00:00+05:30`, and redeploy. Numbers older than 24 hours are flagged as possibly out of date.
To update without redeploying, host the same JSON elsewhere and set `VITE_AVAILABILITY_URL` in `.env`.
The page also shows a reference figure (about 7,500 rooms on the hill, nearly 5,000 at Rs 50 and Rs 100, TTD EO, Jan 2023).

## Data files (edit these to keep the guide correct)
`src/data/*.js`: darshan, sevas, festivals, travel, stay, food, places, history, essentials, overview.
Prices and timings are marked "confirm officially" because TTD changes them. Pin coordinates are approximate.

## Optional online parts
Run `supabase-features.sql` once in Supabase to store "Report a correction" notes and visitor counts. Without it,
notes and counts stay on the visitor's device. Optional `.env`: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`,
`VITE_CONTACT_EMAIL`, `VITE_AVAILABILITY_URL`.

## Please verify before publishing
Every price, timing, rule and map pin. Telugu wording needs a native-speaker review. The Privacy page is a plain
summary, not legal advice. This site is not run by or affiliated with TTD.

## Today page and automatic daily updates
`/today` reads `public/daily.json`. A GitHub Actions job (`.github/workflows/update-daily.yml`, run by `scripts/update-daily.mjs`)
reads TTD's own bulletin on https://news.tirumala.org (category "Darshan News") at about 7:40 AM, 9:10 AM and 3:00 PM IST,
and saves: pilgrims, tonsures, hundi, laddus and free meals for the last full day; compartments waiting and the Sarva Darshan
wait for the morning. Vercel rebuilds the site by itself when the file changes. TTD announces a day's total the next morning,
so there is no official "today" pilgrim count. TTD does not publish waits for the other darshan types, so those show "Not published".
If TTD changes its page and the job cannot read it, the job fails (GitHub emails you), the old numbers stay, and the app warns
after 36 hours. Run it by hand from the Actions tab ("Run workflow").
Rooms filled and vacant come from `public/availability.json`, which has no public source and is typed in by hand.
Mutts such as Sri Vyasaraja Mutt (`m-vyasaraja`) publish no room counts, so their cards say so and link to the daily crowd.
Needs repository setting: Settings, Actions, General, Workflow permissions, "Read and write permissions".
