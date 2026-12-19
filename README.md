# Home dashboard

Joey's personal start page: homework and tests, swim meets and best times, the week ahead, app links, and a daily welcome message from Muse.

**This is the UI-only pass.** Every page, card, table, chart and form renders from bundled sample data. There is no backend, no login, no sync, no API calls and no environment variables. Nothing you change is saved: a reload resets everything. The app works offline once loaded.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + static build into dist/
npm run preview    # serve dist/ locally
```

## Routes

URLs use hash routing in the browser, so `/school` is `/#/school`.

| Route | Page |
| --- | --- |
| `/` | Home: slim top strip, test-day strip, Muse welcome, three columns (today + favorites / week + homework + tests / next meet + best times + 50 Free chart) |
| `/school` | Homework grouped by due date, tests in their own section with "Study now", quick add |
| `/swim` | Next-meet hero, best times with drops, per-event progression chart, upcoming + past meets |
| `/study` | Quiz library, attempt history with sample integrity summaries, quiz detail with strictness settings |
| `/study/:id/take` | Chrome-less quiz runner (presentational) with a sample results + review screen |
| `/calendar` | Month/week view of school, test, swim and personal events, "Open Daylight" |
| `/links` | Categorized links, live filter, favorites, add/edit with logo picker, Drive placeholder |
| `/assistant` | Muse: sync status, welcome message editor, pending approvals, audit log, MCP key UI |
| `/admin` | What the site contains: links, Home sections, classes, swim, site look, history, live preview |
| `/settings` | How it behaves for Joey: profile, theme/density/week start, notifications, security, export |

Press **⌘K / Ctrl+K** anywhere for the command palette. It searches pages, links, homework, tests, meets and quizzes locally.

## Where things live

```
src/
  types/index.ts     Data model types (Link, ClassInfo, Assignment, Test, Meet, SwimResult, Quiz, …)
  data/              All sample data, typed. Components never hard-code sample values.
    today.ts         The pinned sample "today" (Mon Jan 4, 2027, Day 1) and weather
    classes.ts       9 classes, teachers, rooms, colors, Day 1 / Day 2
    schedule.ts      Bell blocks, practice times (Mon/Tue/Thu, 6:45–8:00 PM through Feb 18, 2027)
    school.ts        Assignments and tests
    swim.ts          Meets, results, best times
    quizzes.ts       Practice quizzes (also the future import shape) and attempts
    links.ts         Links and categories
    muse.ts          Welcome messages, sync statuses, audit log, sample (fake) API key
    site.ts          SiteConfig, Home sections, version history
    account.ts       Profile, passkeys, sessions, notification prefs (sample)
    calendar.ts      Calendar events derived from the data above + personal events
  state/             In-memory UI state shared across pages (accent, radius, sections, theme…)
  lib/               Pure formatting helpers (dates, swim times, integrity summaries)
  components/        Presentational components (ui/, layout/, home/, links/, admin/, school/)
  pages/             One file per route
```

Components receive data from `src/data` and hold only local UI state. Nothing fetches. To add the logic layer, replace the exports in `src/data/*` with real queries (same types) and replace the initial values in `src/state/PreviewState.tsx` with loaded data plus save actions.

### Quiz import shape

```json
{
  "title": "Algebra I — Point-Slope Review",
  "subject": "Algebra I (College Prep)",
  "strictness": { "warn_at_events": 2, "auto_submit_at_events": 5, "one_at_a_time": true, "allow_back": false },
  "questions": [
    { "prompt": "...", "options": ["...", "...", "...", "..."], "correct_index": 0, "explanation": "..." }
  ]
}
```

`correct_index` is used only to show the answer on the review screen. There is no grading logic.

## Previewing states

- **Test day vs normal day:** the small flask button in Home's top strip (or Settings → Appearance) switches between Mon Jan 4 (two tests, strip shown) and Tue Jan 5 (no tests, the strip is gone entirely).
- **Accent, radius, site name, icon style, Home sections:** Admin → Site / Sections. Changes apply across the whole app and in Admin's live preview (desktop and phone widths).
- **Theme and density:** Settings → Appearance. Blacked-out dark is the default; light is a preview.
- **Phone layout:** bottom tab bar (Home, School, Swim, Study, More). Home collapses in this order: test strip → today → homework → (tests) → next meet → (best times, chart) → favorites → week.

## Decisions made without asking (Joey owns these)

- **Site name** is "Home" and the logo is a simple three-block mark. Change both in Admin → Site later.
- **Accent** is `#2684FF` with a 12px radius.
- **Quiz strictness defaults:** warn at 2 events, auto-submit at 5, one question at a time. Back is off for the Algebra quiz to show that state, on for the others.
- **Sample "today"** is pinned to Monday, Jan 4, 2027 so every state shows (two tests, practice night, meet in 12 days). Bell times (8:20, 9:55, 12:05, 1:40) are placeholders.
- **Brand logos:** Simple Icons (CC0) for GitHub, Google Drive, Claude and the logo picker extras. Simple Icons and dashboard-icons don't carry Schoology, PowerSchool, Lincgo or Knowt, so those use solid monogram glyphs, and Joey's own apps (Daylight, Letter, Shelf, Swim Ahead) use simple glyphs in the same filled style. Swap in real marks in `src/components/ui/BrandIcon.tsx`.
- **Placeholder URLs** use `example.com` for anything not confirmed (PowerSchool, Lincgo, Daylight, Letter, Shelf, Swim Ahead, team store). Drive is a "coming soon" tile with no link.
- **Life Hub / Drill:** assumed to fold in for quizzes and Home; everything else links out.
- **Admin is desktop-first.** It works on a phone but says so.
- Patterns borrowed (no code copied): Glance's three-column home, Homarr's edit-in-place admin, Flame's favorites and categories, Dashy's ⌘K, Heimdall's auto-logo-on-add (typing a known name in "Add link" picks its logo).

## Deploy (GitHub Pages)

Deploy the **built** site, not the source. GitHub Pages serving the repo root shows a blank white page, because the browser can't run `src/main.tsx`.

1. Repo **Settings → Pages → Build and deployment → Source**: choose **GitHub Actions** (not "Deploy from a branch").
2. Push to `main` (or open **Actions → Deploy to GitHub Pages → Run workflow**). The workflow in `.github/workflows/deploy.yml` runs `npm ci && npm run build` and publishes `dist/`.
3. When the run is green, the site is at `https://<user>.github.io/dashboard/` (or `joeynatale.com/dashboard/` if the account has a custom domain).

The build uses relative asset paths (`base: './'`) and hash routing (`/#/school`), so it works from any folder or domain, and refresh or deep links never 404. No server rewrites or `404.html` trick needed. For any other static host, upload the contents of `dist/`.

## What the logic pass adds

- Supabase (or similar) data layer behind the same types, with auth (passkeys) and real persistence for Admin and Settings
- Schoology, Daylight calendar, SwimRVA results and weather sync, with real "last synced" values
- Muse via MCP: writing the welcome message, adding homework, drafting quizzes into the approval queue, with the permission toggles enforced
- Quiz grading, attempt storage and the integrity rules (warn / auto-submit) the strictness settings describe
- Notifications, real data export, and deploy to joeynatale.com
