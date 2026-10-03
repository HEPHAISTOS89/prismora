# Verification record — 2026-10-03

Local source branch `codex/prismora-targeted-runtime`, baseline `71f9935612408f5b3b8b984290fdd5e479d071b6`. Synthetic local fixtures only. `main` remains unmerged; audits and integration gaps remain open.

## Current observed execution

`python3.13 scripts/check.py`, recorded in `evidence/v03-ei-regression-check.log`:
- Python: 33 passed.
- Existing browser: 7 passed.
- v02 runtime: 25 passed.
- v03 runtime: 23 passed, 0 skipped in this checkout (explicit verified macOS ARM native cache exists here).
- Framework: 20 passed, 0 skipped: 14 Vue/Svelte compiler/source tests; 2 actual Vue/Svelte browser journeys; 1 Next App Router journey; 1 actual isolated MV3 worker/offscreen/shared-WASM inspection; 1 cross-framework ambiguous-owner regression; 1 controlled local stable regional-fidelity capture.

This is **108 distinct test cases in these suites**, not a count of repeated runs. No aesthetic-quality certificate is inferred.

Next fixture uses Next16.3.8/React19.2.8; the fresh disposable App Router test observes client click, required validation, synthetic error/recovery, handler-change refusal, discard/source untouched, stale hash refusal, accepted client text Fast Refresh with state retained, accepted server heading, routing and 390px no horizontal overflow. Vue/Svelte source tests use actual compilers; browser tests hydrate real compiled bundles, exercise forms/keyboard/links/mobile and source acceptance. Their postaccept render uses explicit rebuild/reload, not HMR. Evidence JSON/PNG in `evidence/v03-{next,vue,svelte}-observed.json` / render.png.

The current Next application was also opened through native CUA: Add one → Count1; name fail → synthetic error; Recovered → successful status. The screenshot is a synthetic functional laboratory, **not the Protly portal redesign**.

Extension test loads a fresh copied extension in a disposable Chromium profile, actual MV3 worker and offscreen core under strict target-page script CSP. Nested-cards positive finding observed, raw synthetic input secret absent from result, malformed snapshot refused, capture/observer cleanup observed, external URL refused. **Test-only localhost host permission is added solely in the disposable copy.** Production manifest has no host_permissions. Toolbar activeTab gesture, popup human interaction and Firefox remain unproven.

Current root dependency audit reports zero known advisories, not zero security risk. Earlier Next/Svelte fixture dependency findings were repaired with exact version updates and affected tests rerun; historical logs are retained. Source was not deployed.

Controlled synthetic capture now verifies sampled pixel stability, declared source hashes, explicit viewport and initial-state browser settings. Regional pixel drift and explicitly specified luminance SSIM tested on identical/different images; bounded unique region workload enforced. This does not prove whole-app dependency freshness, animation fidelity, font matching or design approval. Package dry-run observed 130 payload files, expected licensed/runtime integrations and no private/generated paths; exact extraction hashes match.

## Audit-driven repairs and limits

- Context uses canonical project data without replacing corpus/decisions/assets. Only explicitly target-linked data is projected; ambiguity and deferred coverage are exposed.
- Operational detector failure is not an empty/clean result. Feedback/model writers use cooperative locks; JSX/Vue/Svelte acceptance normalizes project paths and refuses stale source.
- Template child source invariants, handlers/form routes and backups protected; dynamic IDs/spreads/raw HTML/duplicate associations fail closed.
- Snapshot tree validated before WASM; target-page CSP remains intact; mutation drift/cleanup and bounded fact loops explicit.
- SourceZIP excludes generated dependency/build/cache trees; licensed vendor/extension payload included. Package evidence must be refreshed after future payload changes.

Actual host feedback dispatch/read/apply remains **not established**. Live variants in a hydrated framework app, complete regional comp capture/build/font matching, all-platform native execution and full semantic audit remain open. Source test results and screenshots do not establish these. No publication, deployment, global activation, installed-plugin update or remote Git push performed.
