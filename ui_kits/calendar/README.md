# Sales Assistant Calendar — UI Kit

Pixel-faithful recreation of the calendar surface from the Figma file `Calendar.fig`.

## Files
- `index.html` — interactive shell that mounts Week and Day views, with a working view toggle, filter pills, and sidebar nav.
- `styles.css` — local component CSS (imports `../../colors_and_type.css`).
- `Primitives.jsx` — reusable primitives: `Icon`, `Btn`, `RoundBtn`, `Sidebar`, `TopBar`, `FilterBar`, `EventChip`, `MiniCal`.
- `WeekView.jsx` — 3-row × 7-col week grid with the bottom row highlighted as **THIS WEEK** and the current day pinned.
- `DayView.jsx` — vertical hour stream paired with a right-hand aside that holds the mini-calendar popover, day-overview stats and an inline filter hint.

## Surfaces covered
- Sidebar (5 nav slots + overflow + avatar pinned at base)
- Top toolbar (view toggle / period stepper / user pill)
- Filter bar (title block + state-coloured filter pills + New + Search)
- Week View grid (chips by state, dimmed when filtered out)
- Day View stream + sticky aside with mini-calendar
- Round buttons, primary buttons, secondary buttons, view toggle, filter pills
- Event chip in all four states (upcoming, completed, cancelled, replanned)

## Notes
- All copy and event data is plausible-sales-org placeholder; matches the cadence and density of the Figma frames.
- Interactions: toggle Week ↔ Day, filter by state (chips dim instead of vanishing — matches the Figma behaviour where filtered-out chips are still visible but de-emphasised).
- Out of scope: drag-to-reschedule, event detail pane, search popover, account switcher menu — these aren't in the source Figma frames.
