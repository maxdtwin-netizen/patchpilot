# PatchPilot progress (16 December 2026)

## Test results
- `npm test`: 3 of 3 passed (run with a globally installed TypeScript).
- Headless Chromium: 13 of 13 checks passed. This used React 19 (the project uses 18), with icons and charts replaced by empty stand-ins and without Tailwind processing.
  Covered: profile, project create/edit/delete and status filter, issue create/edit/delete/search, status, priority, assignee, Kanban drag and reload, screenshot upload/preview/remove, resolve logged once, five assistant actions with copy, theme persistence, demo restore, no page-wide horizontal scroll at 390px.
- `npm run typecheck` and `npm run build`: NOT PASSED. Dependencies could not be installed (npm error); remaining errors seen are about missing packages and types. A syntax error introduced during this QA pass was found by the build and fixed.

## Fixes
- Dashboard chart used hardcoded numbers; it now uses issue and activity data.
- Removed made-up trend percentages and the wrong hardcoded date.
- The Issues status filter no longer affects the dashboard.
- Editing an issue after changing its status no longer reverts the status.
- Added project search and status filter.
- Search from other pages opens Issues; Ctrl/Cmd+K focuses search.
- "View activity" goes to the activity feed.
- Issue IDs are no longer random four-digit numbers that could collide.
- Corrupted saved data is copied aside before demo data loads.
- "Clear data" also clears activity; Settings shows the Administrator role.

## Remaining
- Run install, typecheck, build and tests on a real machine.
- Check charts, icons, light theme appearance and tablet layout by eye.
- Not tested: adding a screenshot while editing, activity timestamps, chart values.
- Decorative controls with no action: help box, workspace chevron, profile menu, severity card menu.
- The chart counts resolutions from the activity log only, so older resolved issues do not appear.
- Large bundle warning, custom logo and security review are still open.

## Branding, cleanup, responsive and performance pass
This section supersedes the decorative-control, tablet and bundle items listed above.

Changes: new SVG logo and matching favicon; charts lazy-loaded from `src/components/Charts.tsx`; help box opens a quick guide; workspace and profile buttons open Settings; decorative menus, bell and date dropdown removed; keyboard access for cards and rows, focus outlines, Escape to close; mobile sidebar backdrop and overflow fixes.

Checks here: unit tests 3/3; headless Chromium 15/15 at 1440, 1024, 768 and 390px (React 19 test setup, icons and charts stubbed, no Tailwind processing). The baseline passing install, typecheck and build were reported by the project owner.

Not verified: typecheck, build and bundle size after these changes (dependencies would not install here); real charts and icons; light theme appearance; focus trapping in dialogs; physical devices.

## Release preparation (17 December 2026)
Changes: README with Netlify steps, `.gitignore`, `netlify.toml`, About wording, relative demo dates, correct active project count in the assistant chat.

Results here: `npm test` 3/3; headless Chromium 15/15, including four screen widths (test setup with React 19, stubbed icons and charts, no Tailwind processing). A text search of `src` and `index.html` found no API keys or secrets.

Not run after these changes: `npm run typecheck`, `npm run build` (dependencies would not install). The `dist` output, bundle size and Netlify deployment are unverified.
