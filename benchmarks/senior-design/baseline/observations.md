# Frozen baseline — Roue Libre (one natural sample)

## Scope and provenance
2026-10-07. Canonical R5; AO assign-074fde98c6d34148. Owned baseline/evidence directories only; no EI/AO edits, commits or production actions. Frozen before parent changes: all skills, runtime, bin, package.json and AGENTS.md copied to guidance/. snapshot-manifest.json hashes every copied file. A copy is availability evidence, NOT semantic reading. No future skill/runtime or research/senior-design inspected.

Actually read in full: AGENTS.md; skills/prismora/SKILL.md; skills/prismora-brief/SKILL.md; skills/prismora-build/SKILL.md; skills/prismora-direction/SKILL.md; skills/prismora/references/evidence.md and worked-example.md; skills/prismora-direction/references/anti-slop.md; skills/prismora-browser/SKILL.md; package.json. Also read frozen runtime/context.mjs and first 50 lines bin/prismora.mjs. These are exact source-relative paths within guidance/. Runtime execution transitively read additional modules and policy data, not claimed as model reading. Context page 0 was actually read (context-create.json).

Main/brief/build/direction hashes at initial freeze respectively:
01996d18f56e21b421397f5f46761b0a9ccf6b62e3f9ef94de548f3be8acc139
66476b5e23f42fbfb48cca69c9b5ad5161bfd32268bb8e03cb3acc6386a87b01
2a23399424d518302d1b643137b87672f0a096078513ab105c97acfc3aa31a19
ffee08bacdf2554909f1f03ecf35f80f29b65b7ac051698fc804196e143d2adf

## Interpretation and decisions before implementation
User objective: visitors understand bicycle workshops, inspect dates, select a place. Brand and city supplied; no prices, street address or testimonials confirmed. Local demo only. Workshop themes, durations, dates and availability are explicitly synthetic proposals, not business claims. No backend, submission, personal data or persistence.

Chose an editorial workshop noticeboard: restrained forest ink, paper canvas, brick-red action, one yellow placard; serif headings and ordinary sans-serif operational text. Topic descriptions precede a practical agenda, then unknown practical information. Equivalent workshops use a simple three-column grouping, not heterogeneous marketing cards. Agenda is a row list; mobile reorganizes into date/content rows and drops the redundant placard. No motion beyond anchor scrolling with reduced-motion override. System fonts avoid network dependencies; no external imagery/assets or fake workshop photo. One abstract wheel-like mark is decorative, not offered as documentary imagery.

No questions asked: asking the non-designer to select fonts or directions would transfer routine design work back to them. No question about missing address/price was needed for a labeled demo. Those facts remain explicitly unknown. No invented reviews, metrics or urgency. Alternatives considered: photo-led hero would need documentary assets or conspicuously synthetic photos; transactional calendar-first layout would downplay understanding the workshops. Chosen layout prioritizes explanation then dates. This is a design hypothesis, not user-tested evidence.

Acceptance: readable desktop and narrow layout, usable topic filter, disabled full session, selection → honest local simulation → cancel/retry, real keyboard navigation, truthful unknown facts. Integrity critique: a fake reservation confirmation would be misleading; confirmation says no reservation created and uses no identity form. No artificial loading/network failure state because there is no network operation. Every filter category has a fixture, so empty category state is not a reachable state.

## Actual context failure / bounded routing
Frozen CLI context attempt failed before work: ENOENT guidance/vendor/impeccable/native-release.json, imported eagerly by runtime/engine.mjs. The CLI snapshot did not include vendor resources. Rather than read a changed live runtime, invoked the frozen assembleContext function directly with the real placeholder HTML target and baseline as project root. That succeeded. Page 0 contains 40 candidates; 3,656 distinct candidates across 92 pages, 91 pending. Those pending pages were NOT read/applied and no total-catalog coverage is claimed. Comp-selection-specific duties were not treated as universal authority over the user's request to make design choices. No comp selection or approval was fabricated.

## Browser evidence and repair
Native cua_repl attempt to open iab failed: `Browser is not available: iab`. Used local installed Playwright test dependencies for deterministic standalone browser tests. Server: Python http.server port 4387, serving baseline only. URL http://127.0.0.1:4387/repair-workshop.html. Headless Chromium, unauthenticated synthetic data only.

Commands: `node benchmarks/senior-design/baseline/check.mjs` (repeated after corrections). First browser run reached Axe then failed because Axe requires browser.newContext(); preserved check-run.log. Fixed test harness to create explicit context. Next run observed a moderate Axe region violation and weak skip target focus. Added main tabindex=-1 and strengthened keyboard assertions; wrapped demo semantics in named region after role=note did not remove the violation. Full rerun results are in evidence/senior-design/baseline/check-final.log and checks.json. Earlier logs retained.

Executed checks: 1440×900, 768×900, 390×900, 320×900 initial renders and full-page captures; no document horizontal overflow at any width. At 320: filter Freins yields exactly one session; real button click opens selection; simulation yields explicit no-real-reservation copy and disables repeat confirmation; cancel hides selection and returns focus; Transmission full session disabled; return to all; tariff disclosure opens. Real keyboard Tab/Enter journey uses skip link, CTA, filter traversal, session selection, confirmation. No pageerror events. Axe scan is one post-interaction state, not a comprehensive accessibility audit.

Visually inspected screenshots 1440.png and 390.png: hierarchy, body copy, dates and controls readable without horizontal crop; desktop rows and mobile two-column agenda are visibly distinct. 320-selected.png was captured but not separately visually inspected. No cross-browser, real device, screen reader, 200% text zoom or user comprehension tests. No backend booking proof is applicable or claimed. Technical no-overflow is not an aesthetic grade.

## Outcome and limits
Editable, self-contained repair-workshop.html and reproducible check.mjs. Local interactions work under the recorded tests. Primary booking experience deliberately stops at simulation. User-facing content is French, with unknown business facts preserved. The baseline is visually restrained rather than highly illustrated; warm editorial appearance is a design judgment, not objectively proven superiority. One sample cannot establish statistical design-skill quality or superiority over future variants. No comparison scores assigned.
