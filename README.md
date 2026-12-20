# MyPlate Project Management Dashboard

Admin dashboard for MyPlate (DECA Community Awareness Project, 2026–27).
React + TypeScript + Vite + Tailwind + shadcn/ui.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # calc unit tests (vitest)
npm run build    # type-check + production build → dist/
```

## Where the numbers live

**Everything is in [`src/data/project.ts`](src/data/project.ts).** Components never hardcode numbers;
totals, percentages and variances are calculated in [`src/lib/calc.ts`](src/lib/calc.ts).

| In project.ts | Means | On screen |
|---|---|---|
| `real(x)` | confirmed value | shown normally |
| `ph(x, "note")` | SAMPLE value | dashed amber underline + **SAMPLE** pill + tooltip |
| `""` | LEAVE BLANK | *To be added* |

Any calculated value that uses a `ph()` input is also marked SAMPLE. The amber banner counts the
remaining `ph()` values and disappears when there are none (and `tasksAreSample` is `false`).

To make a number real, change `ph(75, "…")` to `real(82.5)`. Sponsors only count toward totals
when `status` is `"Received"` or `"Committed"` (Workday is `"Planned"` → excluded).

Logo: put the file at `src/assets/logo.png`; it is picked up automatically (otherwise an "MP" circle shows).

## Browser edits

Task status/priority, issue status, meal-card checklist and milestone decisions are editable in the UI,
and you can add issues/tasks. Edits are saved in this browser only (`localStorage` key
`myplate-overrides-v1`) on top of project.ts.

- **Export data (JSON)** (Overview tab) downloads the merged data so you can copy changes into project.ts.
- **Reset local edits** (footer) clears them.

## Report screenshots

Add `?shot=1` to any tab, e.g. `#/admin/budget?shot=1`. This hides the header, banner, buttons and filters
and labels each card with its figure title. SAMPLE pills stay visible on purpose. Press **Esc** to leave.

## Public Site

Click **Public Site** in the header (or go to `#/public/home`). It is the student-facing MyPlate app,
built into this project with the same look as the admin dashboard:

- **Home**: intro plus the visitor's own progress (meals planned, money saved vs. takeout, items rescued).
- **Recipes**: type ingredients and get a matching budget recipe. Edit recipes in `src/data/publicSite.ts`.
- **Pantry**: track expiry dates; items with 3 days or less are flagged with a "Use it" shortcut.
- **Impact**: real project numbers pulled from `src/data/project.ts` (same source as the dashboard).

Pantry and progress are saved in the visitor's own browser only.

## Deploy

- **Vercel:** import the repo, framework Vite, deploy.
- **GitHub Pages:** `npm run deploy` (uses `gh-pages`). `vite.config.ts` uses `base: "./"` and the app uses
  HashRouter, so no 404 setup is needed.
