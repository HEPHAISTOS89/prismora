# Specimen B — La Traverse

## Inputs actually read
- Assignment envelope: `work/creative-phase/assignment-b.json` (outside project root).
- `benchmarks/creative-direction/comparison/BRIEF.txt`.
- `benchmarks/creative-direction/comparison/b/instructions.txt`.
- `benchmarks/creative-direction/comparison/b/references/anti-slop.md`.
- `benchmarks/creative-direction/comparison/b/references/creative-direction.md`.
- `benchmarks/creative-direction/comparison/b/references/senior-craft.md`.

No live skills, runtime files, other variants, historical outputs or external resources were inspected.

## Design proposition and choices
The dominant object is the reading index. A visitor finds a reference on the left and carries it into a compact reading list on the right. The tension is editorial hospitality versus rapid repeated selection.

Before implementation, considered three structures conceptually: a cover-card gallery (rejected because fictitious covers would compete with quick title scanning); a full-width catalogue with a bottom selection drawer (rejected because it conceals the current list on desktop); and the implemented continuous reading index with an adjacent selection tray. These were conceptual alternatives, not alternate produced artifacts.

The selected chain is index → aligned title/author records → Georgia titles with system-sans controls → warm near-white canvas, plum ink, restrained red theme/action details → one outlined bookmark grammar → the changing reading list and summed duration as the useful signature detail. No decorative illustrations, fabricated text excerpts, invented activity or social proof. The catalogue stays ahead of the selection list on narrow screens; selection remains reachable via the header anchor. The list moves below the catalogue rather than squeezing a desktop sidebar. There are no animations or remote fonts.

## Implemented behavior (not browser-verified)
- All six exact synthetic title/author/theme/duration tuples appear in static HTML, with equivalent data in embedded JavaScript.
- Title/author search normalizes accents and straight/curly apostrophes; thematic filters combine with search.
- Native buttons expose filter/selection state with `aria-pressed`; keyboard focus styling, a skip link and live status announcements are included.
- Add/remove works against a JavaScript Set; chosen records follow addition order. Removing from the tray attempts to move focus to the next remaining removal button or the tray heading.
- Empty-result recovery clears search and filter. Counters and total selected duration update together.
- No localStorage, account, backend, dependencies or network operations. Session-only persistence and fictitious content are explicitly disclosed.
- Six records remain visible when scripting is unavailable; a noscript note explains that interactions need JavaScript.

## Integrated critique and open checks
A catalogue-led arrangement avoids a landing-page detour, while the sidebar can make search width tight near tablet sizes; the breakpoint and compact selection controls are intended mitigations, not measured proof. Mobile icon-only catalogue actions have explicit accessible names but their discoverability must be assessed in the actual render. The header list shortcut and in-flow sidebar avoid fixed overlays; verify keyboard anchor navigation, focus after deletion, long titles, high text zoom, narrow layouts, selected-state contrast and all empty/filter combinations.

No browser inspection, screenshot review, interaction test, automated accessibility test or network request was performed, as required by the frozen comparison boundary. Appearance, mobile geometry, accessibility and functional correctness remain pending coordinator verification. This single specimen is not evidence of general model superiority or a quality gain.
