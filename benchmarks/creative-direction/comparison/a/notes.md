# La Traverse — specimen A

## Inputs actually read
- `work/creative-phase/assignment-a.json` (assignment and boundaries).
- `benchmarks/creative-direction/comparison/BRIEF.txt`.
- `benchmarks/creative-direction/comparison/a/instructions.txt`.
- `benchmarks/creative-direction/comparison/a/references/anti-slop.md`.
- `benchmarks/creative-direction/comparison/a/references/senior-craft.md`.

No live skill, runtime, history or other variant was inspected. Missing DESIGN.md and canonical surface context were disclosed in the frozen input; no further context loading was attempted within this experiment boundary.

## Composition and choices
The dominant object is a readable catalogue, not a promotional hero. Six aligned editorial rows keep titles, authors, themes, duration and actions immediately comparable. A separate reading-list margin gives the selection its own persistent place on desktop; mobile moves it below the catalogue in document order without an overlay.

Georgia leads the French titles; system sans-serif handles controls and metadata. Dark green ink on a light canvas supports calm reading; muted coral is reserved for category labels and the reading-list accent. No photographs, fabricated quotes, external assets, decorative stats, prices, or account controls. The bookmark and search use a small consistent line-icon vocabulary.

Native buttons expose pressed states; search has a real label; all required actions use standard keyboard behavior. Search ignores case and accents and normalizes straight/curly apostrophes. Filters and search combine. Selection remains independent from filtering, and both catalogue and list offer removal. Empty results offer an explicit reset. List count and estimated total duration derive solely from exact fixtures. Selection messages use a polite live region. No storage or network calls are implemented.

## Integrated critique and remaining proof
Risks requiring rendered checks: long titles versus narrow action columns, text zoom, actual system-font metrics, focus-ring clearance, contrast of all states, mobile list discoverability, and screen-reader announcement cadence. Source choices alone do not establish their quality. No motion was added. If JavaScript is unavailable, references remain visible and a notice explains why interactive controls are disabled.

Browser testing is deliberately not performed, per assignment. No responsive, keyboard, screen-reader or interaction pass is claimed. Coordinator must run identical verification against both specimens. This is one complete candidate, not a claim of model superiority.

## Source-only verification actually executed
- Embedded JavaScript piped to `node --check`: exit 0, no syntax diagnostic.
- Python HTMLParser comparison: all six record data attributes exactly match the supplied titles/authors/themes/durations.
- Source assertions: no `http://`, `https://`, `fetch(`, `localStorage`, or `sessionStorage` references.
These checks do not establish executed interaction behavior, visual quality, accessibility compliance, or browser compatibility.
