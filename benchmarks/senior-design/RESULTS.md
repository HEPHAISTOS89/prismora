# Senior-craft evaluation — bounded findings

## What was compared

One workshop brief was implemented with the frozen baseline skill and again with revised guidance. The revised workshop and ceramics samples were produced by a fresh-context worker that did not inspect the baseline output. The operational maintenance sample was authored by the coordinator after the worker's usage-limit failure. Runtime source, prompts and consumed-guidance manifests are retained. Interruptions/model switches and unequal execution histories mean this is an exploratory comparison, not a controlled causal experiment. No five-repetition wording study or representative nontechnical user study was executed.

## Observed delivery improvement

The same synthetic runtime create request previously yielded 3,656 candidates / 92 pages and no composition, typography or color in compact guidance. The revised packet delivered all ten craft domains, two short product/design documents and four archival rule IDs within 7,495 characters. The unchanged archival candidate count remains a limitation; the new layer does not semantically resolve all 7,000 source occurrences. Runtime regression tests cover positive delivery, explicit deferrals, installed resources and source freshness.

## Rendered comparison: workshop

Coordinator viewed baseline desktop1440 and revised desktop1440/mobile390. Both outputs use warm paper, dark green, serif display type and a practical session list. Both are readable and locally functional in tested states. The revised version integrates session descriptions with dates and actions instead of repeating topic cards before the agenda; its original wheel illustration is more explicit than the baseline placard. The baseline offers topic filtering and a disabled full-session fixture, which the revised brief interpretation does not include. These are tradeoffs, not an overall win. On narrow screens the revised wheel consumes additional vertical space before sessions; this is not evidence that the revised version is always faster to use.

No universal aesthetic or functional superiority is established. Both agents already avoided a design questionnaire and preserved unknown business facts. Therefore novice usability improvement is a plausible mechanism, not a measured user outcome.

## Three contrasting final specimens

| Case | Final artifact | Distinct proposition | Executed proof |
|---|---|---|---|
| Workshop | improved/repair-workshop.html | Editorial invitation and date-led session records | Four widths; booking dialog, empty error, local simulation, disabled repeat, reset |
| Operations | improved/maintenance-desk.html | Dense table / faithful mobile records, mandated Inter | Four widths; search/filter, keyboard detail, status update, focus recovery, empty result |
| Culture | improved/ceramics-editorial.repaired.html | Artwork-dominant spread and staggered composition | Four widths; all three details, keyboard/Escape; illustrations visible with JS disabled |

Coordinator inspected actual desktop/mobile captures for all three. `verify-delivery.mjs` independently reran all final specimens at 1440/768/390/320 over an ephemeral loopback HTTP server, asserted no horizontal overflow or Axe violations in scanned initial states, checked actual journeys and recorded source hashes in `evidence/senior-design/integration.json`. Axe incomplete findings remain manual-review items, not passed accessibility claims. Reduced-motion was enabled. No true browser zoom, screen reader, real touch device, Safari/Firefox or production backend was verified.

## Failures preserved, not erased

- Initial independent worker turn hit a usage limit; skeleton HTML was not counted as generated design.
- Initial operational composition used a marketing slogan where task identification mattered. Coordinator preserved the first HTML, changed heading and tightened desktop density, then reran checks.
- Original ceramics illustration rendering depended on JavaScript. Separate repaired source retains SVG markup; no-JS artwork and normal interactive paths were checked. Details still require JS.
- Axe harness required explicit browser.newContext(). A dialog focus assertion initially ran before the asynchronous close event; waiting for the actual condition repaired the harness, not the application.
- Initial full repository regression run lacked the existing Next fixture dependencies. Installing its locked dependencies without lifecycle scripts resolved eight setup failures. Final full run has 200 passed tests and two explicit optional native-engine skips, zero failures.

## Evidence and rights

Original/repaired artifacts, screenshots, prompt and guidance manifests, and raw scoped receipts remain in `evidence/senior-design`. Baseline snapshot was compacted after verifying its hashes: model-consumed files remain; full availability manifest and baseline commit permit reconstruction. No baseline output was changed during compaction.

The operational Inter font is bundled with its full SIL OFL license and byte hashes/source URLs in `font-provenance.json`. The two other samples use installed system/Georgia fonts. Illustrations are original vector code, not photographs or image-generation outputs. Nothing was deployed or installed globally.
