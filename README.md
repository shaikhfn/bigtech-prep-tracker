# Faddo Prep

A private study site for Fardeen Shaikh's 16-week Big Tech AI/ML interview plan, from Monday, December 7, 2026 through Sunday, March 28, 2027.

The whole plan lives in [`src/data/plan.json`](src/data/plan.json): all 112 days, track checklists, the Pella story bank, open-source repos, the mock schedule, the referral note, and the resource list. Nothing was summarized or dropped. Today is calculated in America/Chicago.

Checkoffs, concept ticks, STAR drafts, and mock notes stay in this browser (`localStorage`). Export the JSON from Progress or Settings when you switch devices.

## Run it locally

```bash
npm install
npm test
npm run dev
```

Open http://localhost:5173.

Production build:

```bash
npm run build
npm run preview
```

`npm test` checks that all 112 days, the date range, and the hour totals are intact.

## Deploy it as a public static site

The easiest way is [Netlify Drop](https://app.netlify.com/drop):

1. `npm run build`
2. Drag the `dist` folder onto that page

You get an HTTPS URL immediately. The included `dist/_redirects` file keeps day links working on refresh, and the service worker makes the site installable (Chrome or Edge: the install icon in the address bar; iPhone: Share → Add to Home Screen).

Cloudflare Pages works the same way: build command `npm run build`, output directory `dist`.

Or with Surge, which uses the `200.html` copy the build creates:

```bash
npm run build
npx surge dist
```

Progress does not sync by itself. Use **Export progress** on one device and **Import progress** on the other.

## Daily reminder

Settings lets you pick a Chicago time. The site asks for notification permission and fires while the tab is open, including when it is installed as an app. A reminder also still comes from the assistant in chat. If the app is fully closed, the browser will not wake it.

## What's in the UI

- **Today** shows that day's topic, time budget, tasks, and links. Previous and next walk the calendar. Before December 7 and after March 28 the page says so.
- **Calendar** is all 16 weeks, filterable by track.
- **Progress** is percent done, streak, days per week, hours per track, and the catch-up list.
- **Concepts, Stories, Open source, Mocks, Guide** hold the rest of the plan. Stories and mock notes are editable.
