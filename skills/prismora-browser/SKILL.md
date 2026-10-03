---
name: prismora-browser
description: "Inspect rendered web components and complete real browser journeys, forms and responsive/error states with reproduction evidence; use Prismora audit/verify, not screenshot-only review."
---

# Use the page; do not just photograph it
Prefer the available native browser/computer-use tool for direct interaction; load its actual documentation and ground every locator in current observed UI. Use an existing project's Playwright tests or Prismora's optional runner for deterministic local replay. Never invent a browser API or substitute source inspection for actual clicks.

## Inventory and boundaries
Recover target routes, roles, components and important states from code + observed browser. Identify environment and allowed mutations. Local fixtures may emulate payments/auth but prove UI/payload contracts only. For live sites inspect safely; do not submit sensitive forms, alter finance/account records or weaken CSP/security without specific authorization.

Build a claim→control/state→action→expected outcome→evidence matrix before broad testing. Include primary task, links/CTAs, navigation, disclosures/dialogs, forms, filter/search/pagination, error/retry/empty/success, touch/keyboard and mobile transformation as applicable. If "each page" is requested, inventory all targeted routes and record excluded/unreachable ones; do not sample silently.

## Examine visual structure
Inspect each visible region and control: computed position/dimensions, alignment, type roles, contrast/background, crop, density, clipping and overlap. Use screenshots plus DOM/bounding boxes to resolve specific questions. Visibility is not only a bounding box: check hidden/inert/occlusion/disabled state. Heuristics raise candidates; inspect them before declaring defects. Do not count all DOM nodes as all user states.

## Perform interactions
Click the real button and verify its visible effect. For a link, verify destination/recovery. Fill valid and invalid inputs; distinguish native validation, app errors and backend rejection. Exercise submit loading/deduplication, success and retry/cancel/back. Use keyboard Tab/Enter/Escape rather than programmatic focus alone. Check a toggle through both directions and confirm focus returns where appropriate.

Run the meaningful journey to its promised result. A toast, URL, or HTTP response alone can be insufficient: assert actual UI data and safe backend/payload evidence where needed. Test mobile after content is populated or a dialog expanded, not only first load. Inspect longest labels and densest post-interaction state. Where applicable test reduced-motion, slow/failing request, signed-out/unauthorized and fixture-empty states.

## Evidence and findings
For each attempted step record observed-pass/fail/blocked, URL with sensitive parameters removed, viewport, environment, role, action and actual outcome. Store reproduction steps, expected vs actual behavior, affected selector/source and specific fix. Capture useful screenshots and DOM snapshots, not credentials/form values/storage. Missing browser access must remain unverified.

Use the portable `scripts/browser/probe.mjs` for region/control geometry only when Playwright is available. Its truncation and diagnostics must be reported. Use `scripts/browser/run.mjs --plan ... --out ...` for explicitly safe local fixture journeys; inspect plans before execution. A generic crawler cannot infer every business action or click everything safely.

Finish only after relevant fixes are retested. Read [coverage](references/coverage.md) for prioritization, required states and bounds.

Read [interaction contracts](references/interaction-contracts.md) when the corresponding decisions need deeper guidance.

## Versioned runtime support
When the actual Node package is available, use `audit --project … --url … --out …` for explainable initial-state inspection and `verify --project … --plan … --out …` for declared local journeys. Inspect the CLI help first. Plans require observable expectations and declared `coverage_ids`; configured read-only boundaries must not be upgraded silently. Preserve failed runs and rerun repairs into new output directories. `coverage` checks current bounded source/artifact hashes; it is not report authentication, aesthetic certification or proof of undeclared states. Technical findings and contextual hypotheses stay separate.

## Targeted runtime context
When the actual payload includes `runtime/context.mjs` and a real source target is known, invoke `context --project <project> --target <file> --mode audit` through its `bin/prismora.mjs` before relevant changes. Preserve rule scopes and dispositions; report explicit pending pages/deferred domains instead of claiming full receipt. This is operation-based candidate routing, not proof of semantic relevance or model obedience. Do not guess DOM ownership; missing source mapping remains unknown. See the main [runtime bridge](../prismora/SKILL.md).
