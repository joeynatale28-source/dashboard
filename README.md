# Dashboard

Joey's home dashboard, version 2. It was rebuilt from zero and styled after Shelf, Daylight and Letter.

**Live:** https://joeynatale28-source.github.io/dashboard/

## Scope: UI only

This version has no backend, no sign-in, no sync, no scraping, no grading and no API calls. It runs fully offline, and every value comes from typed sample data. Edits made in the app (links, Settings, added homework) last until you reload the page.

Sample dates are worked out from the real current date, so the page always looks current.

## Pages

| Route | Page |
| --- | --- |
| `#/` | Home: greeting, Today, Due soon, Next meet with best times |
| `#/school` | Schedule (Day 1 / Day 2), homework by date, tests |
| `#/swim` | Next meet, best times, past meets, progression chart |
| `#/study` | Practice quizzes; detail shows topics and count only |
| `#/study/:id/take` | Quiz runner, with no sidebar or tabs |
| `#/calendar` | Month / week grid, read-only, "Open Daylight" |
| `#/links` | Links by category, favorites first, search, add/edit |

Settings is a single modal opened from the gear button (sections: General, Appearance, Customize, Assistant, Account). ⌘K opens search.

## Layout

```
src/
  types/        shared TypeScript types
  data/         all sample data (edit values here)
  lib/          date and swim-time formatting
  state/        in-memory UI state (store.tsx)
  components/   layout (shell, search, dialogs), settings, ui kit
  pages/        one file per route
  index.css     design tokens (dark + light) and component classes
```

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build into dist/
npm run preview  # serve dist/
```

## Deploy

Each push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages. Vite uses `base: './'` and the router uses hash URLs, so the site works under `/dashboard/` and refreshing a page works.

## Sample values to confirm

- **Day 1 / Day 2 rotation:** Mon Jan 4, 2027 is treated as Day 1, and the rotation alternates on weekdays from there (`src/data/schedule.ts`). Holidays and breaks are not modelled.
- **Bell times** for periods 1–4 are placeholders (`src/data/schedule.ts`).
- **Link addresses not set:** PowerSchool, Lincgo, Swim Ahead and the SwimRVA team store show "Link not set". Add them on the Links page or in `src/data/links.ts`.
- **Upcoming meets** are sample meets placed a few weeks out.

## Next: logic pass

Saving, sign-in (passkeys), Schoology and calendar sync, the weather, Muse's messages and quiz scoring all come later. Swap the sample data in `src/data/` for loaded data, and add saving in `src/state/store.tsx`.

## Icon credits

- GitHub and Google Drive: [Simple Icons](https://simpleicons.org) (CC0).
- PowerSchool: [selfh.st/icons](https://selfh.st/icons) (CC BY 4.0), recoloured to a single colour.
- Schoology, Knowt and Lincgo have no published single-colour mark, so they use neutral glyphs for now.
