# Dispatch Dashboard Demo

A small front-end project built with **React, TypeScript and Vite**. It shows the kind of operations
dashboard I built as the front-end developer on a university capstone team. This version was written
from scratch with **invented data**. It contains no code, data or client information from that project.

![Dispatch dashboard screenshot](screenshot.png)

## Features

- **Filter-consistent dashboard.** Search (job, client, driver, route and status), a status filter and a date range.
  Every total, alert and chart is calculated from the same filtered list, so the numbers always agree.
- **Operational alerts** for delayed jobs and jobs waiting for a token, written as readable sentences.
- **Driver workload chart** with a text label on every bar (Underutilised, Normal, Overloaded), so meaning never relies on colour alone.
- **Reusable components:** `Button`, `Card`, `Badge` and `Dialog`.
- **Filtered CSV export** that exports exactly the rows on screen and escapes commas and quotes correctly.
- **Accessibility basics:** labelled form controls, visible focus outlines, a native modal dialog (focus trap and Esc to close), light and dark themes, and a responsive layout down to phone width.

## Run it

```bash
npm install
npm run dev      # open the printed local address
npm test         # unit tests for filtering, metrics, workload and CSV export
npm run build    # type-check and production build
```

## Project structure

```
src/
  App.tsx              page layout and state
  data.ts              invented sample jobs
  components/          Button, Card, Badge, Dialog
  lib/jobs.ts          filtering, metrics, alerts, workload (pure functions)
  lib/csv.ts           CSV export
  lib/jobs.test.ts     unit tests (Vitest)
```

Business logic lives in small pure functions, separate from the interface, so it can be tested without a browser.

## Background: the capstone project

This demo is inspired by a team capstone project (a trucking dispatch and E-token system, built with Next.js,
TypeScript, Prisma and SQLite for a real client). I was the front-end developer for the dashboard, resource
views and reporting. My part covered:

- dashboard state, extended job search and filter-consistent totals
- operational alerts and a container-based driver workload view
- retained client, driver and truck history views
- report selectors for client, driver and truck, with a complete filtered CSV export

I worked in a team using Git branches and pull requests. My changes were reviewed by two teammates before
merge, and I reviewed other members' pull requests. The team's release was checked with unit tests, a lint run,
a production build and browser tests, and it was accepted by the client. The capstone code is not published here
because it is a group project for a client and belongs to the team and university.

## Author

Muhammad Umar. B.Sc. Cyber Security, Curtin University Dubai.
