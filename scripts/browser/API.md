# Browser runner contract

`node scripts/browser/run.mjs --plan plan.json --out NEW_DIRECTORY`

This optional adapter uses a real Playwright browser. It is not a browser harness replacement, autonomous AI service or proof of design taste. Chrome is used if an installed binary is found; otherwise Playwright's installed Chromium is required. No browser is downloaded automatically. Supported explicit `browserChannel`: `chrome`, `chromium`.

A plan is JSON:

```json
{
  "schema_version": 1,
  "environment": "local-fixture",
  "baseURL": "http://127.0.0.1:4173",
  "coverage": {"declared": ["submit local registration"], "excluded": ["live auth"]},
  "artifact_root": ".prismora/runs/registration",
  "source_files": [{"path": "src/registration.tsx", "sha256": "actual SHA-256"}],
  "steps": [
    {"type": "goto", "url": "/", "expect": {"type": "visible", "locator": {"role": "heading", "name": "Registration"}}},
    {"type": "fill", "locator": {"label": "Email"}, "value": "fixture@example.com", "expect": {"type": "value", "locator": {"label": "Email"}, "value": "fixture@example.com"}},
    {"type": "click", "locator": {"role": "button", "name": "Save"}, "expect": {"type": "text", "locator": {"role": "status"}, "value": "Saved locally"}}
  ]
}
```

Run only against an isolated local fixture/mock with synthetic values. Local hostname alone does **not** establish that local server code cannot reach Production; operator must establish the mocked/fixture boundary first. Remote network calls from browser are blocked; server-side effects require independent boundary checks.

`artifact_root` is relative to the source project and must match the `--out` directory. Validate with `python3.11+ scripts/prismora.py validate RUN/evidence.json --project PROJECT`. Without artifact_root, validation root is the evidence directory by default; source_files must then be relative to that directory. Actual source hashes are mandatory for evidence validation. Raw plan (including fill values) is not copied to artifacts. Screenshots may show typed synthetic values; never use real credentials or personal data.

Environment: `local-fixture`, `local-mock` allow declared interaction; `local-readonly` prohibits semantic interaction and non-GET/HEAD/OPTIONS requests. No Production mode. `allowedOrigins` may add other explicit localhost origins, never external origins. `serviceWorkers` blocked. No arbitrary evaluation, script injection, hidden auth storage or backend mutation tools. Already-existing output directory is refused. No automatic retries of sensitive actions.

Steps: `goto`, `click`, `fill`, `select`, `press`, `check`, `uncheck`, `setViewport`, `assert`, `screenshot`. Locators: `{role,name,exact?}`, `{label,exact?}`, `{testid}`, `{css}`. Name matching defaults to exact. Every non-screenshot step requires an observable `expect`. Expectations: `visible`, `hidden`, `text`, `containsText`, `value`, `checked`, `unchecked`, `enabled`, `disabled`, `attribute` (name/value), `count`, `url` (endsWith), `viewport` (width/height), `no-horizontal-overflow`. Text/value assertions require `value`.

Per step: before DOM JSON, after DOM JSON, screenshot, executed status and observed outcome. Default aborts after first failed step; `continueOnFailure:true` continues local diagnostic coverage. Screenshot-only step never claims interaction. Console errors, uncaught page errors, blocked requests and failed assertions make exit status nonzero. `axe:true` adds automated accessibility diagnostics; violations fail the run. Axe does not prove complete accessibility.

Output `evidence.json` is a schema-v1 journey, with checked artifact hashes, source fingerprints, boundary and coverage. A successful run proves only the declared local assertions, not full product correctness or subjective visual superiority. Python validator rejects missing/stale sources and screenshot-only interaction claims. It does not certify provenance of arbitrary hand-authored assertions.

## Read-only DOM probe

```js
import {capturePrismora} from './scripts/browser/probe.mjs';
const probe = await capturePrismora(page, {maxControls:250,maxRegions:100,maxText:160});
```

Returns visible controls, landmarks/sections, CSS typography/colors, boxes, focus/disabled state, overflow candidates, viewport, reduced-motion and truncation indicators. No input values, auth storage or URL queries/fragments exported. Short DOM names can still contain sensitive content: keep artifacts local. Regions include text up to cap, not a complete semantic accessibility tree. Overflow/small target hints are diagnostic candidates, not universal aesthetic verdicts. Probe's page evaluation is fixed read-only source; runner accepts no caller-provided evaluation.
