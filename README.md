# Dashboard

Joey's home dashboard, version 3: one quiet dark page that answers "what do I need today?" for school, swim and the day. It is styled after Shelf, Daylight and Letter.

**Live:** https://joeynatale28-source.github.io/dashboard/

## Scope: UI only

There is no backend, sign-in, sync, scraping, grading or anti-cheat, and the app makes no API calls. It runs fully offline on typed sample data. Local state (checkboxes, added items, name, theme) resets on reload. The greeting and dates use the real clock, and sample items are placed relative to today.

## Pages

| Route | Page |
| --- | --- |
| `#/` | Today: greeting, day line, Muse's note, Today, Due soon, Swim, links |
| `#/school` | Schedule (with a Day 1/Day 2 preview), homework by date, tests |
| `#/swim` | Next meet, best times, past meets, one 50 Free chart |
| `#/study` | Practice quizzes |
| `#/study/:id` | Quiz runner and results |

Settings is a small popup opened from the gear button.

## Layout

```
src/
  types/        data model types
  data/         all sample data (edit values here)
  lib/          date and swim-time formatting
  state/        local UI state
  components/   shell, popup sheet, shared pieces
  pages/        one file per route
  styles.css    tokens and every style (hand-written, no UI library)
```

## Run

```bash
npm install
npm run dev
npm run build
```

## Deploy

Each push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages. The build uses relative paths and hash URLs, so the `/dashboard/` subpath works and refreshing a page works.

## Sample values to confirm

- Winter break is set to Dec 21, 2026 – Jan 1, 2027, with no practice on Dec 24 or Dec 31 (`src/data/schedule.ts`).
- The Day 1/Day 2 rotation treats Mon Jan 4, 2027 as Day 1.
- Bell times are placeholders.
- PowerSchool and Lincgo addresses aren't set yet, so those two show in the links row without a link (`src/data/links.ts`).
- The meet warm-up time and event list are illustrative.

## Next: logic pass

Saving, sign-in, Schoology and calendar sync, weather, Muse's messages and quiz scoring come later. Swap `src/data/` for loaded data and add saving in `src/state/ui.tsx`.

## Icon credits

- GitHub: [Simple Icons](https://simpleicons.org) (CC0).
- PowerSchool: [selfh.st/icons](https://selfh.st/icons) (CC BY 4.0), recoloured to a single colour.
- Schoology, Knowt and Lincgo have no published single-colour mark, so they use neutral glyphs.
