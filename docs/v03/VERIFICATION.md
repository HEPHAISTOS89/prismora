# Verification record — 2026-10-03

Local source branch `codex/prismora-targeted-runtime`, baseline `71f9935612408f5b3b8b984290fdd5e479d071b6`. Synthetic local fixtures only. `main` remains unmerged; audits and integration gaps remain open.

## Baseline regression execution (b9c1958; newer changes need refresh)

`python3.13 scripts/check.py`, recorded in `evidence/v03-ei-regression-check.log`:
- Python: 33 passed.
- Existing browser: 7 passed.
- v02 runtime: 25 passed.
- v03 runtime: 23 passed, 0 skipped in this checkout (explicit verified macOS ARM native cache exists here).
- Framework: 20 passed, 0 skipped: 14 Vue/Svelte compiler/source tests; 2 actual Vue/Svelte browser journeys; 1 Next App Router journey; 1 actual isolated MV3 worker/offscreen/shared-WASM inspection; 1 cross-framework ambiguous-owner regression; 1 controlled local stable regional-fidelity capture.

This is **108 distinct test cases in these suites**, not a count of repeated runs. No aesthetic-quality certificate is inferred.

Next fixture uses Next16.3.8/React19.2.8; the fresh disposable App Router test observes client click, required validation, synthetic error/recovery, handler-change refusal, discard/source untouched, stale hash refusal, accepted client text Fast Refresh with state retained, accepted server heading, routing and 390px no horizontal overflow. Vue/Svelte source tests use actual compilers; browser tests hydrate real compiled bundles, exercise forms/keyboard/links/mobile and source acceptance. Their postaccept render uses explicit rebuild/reload, not HMR. Evidence JSON/PNG in `evidence/v03-{next,vue,svelte}-observed.json` / render.png.

The current Next application was also opened through native CUA: Add one → Count1; name fail → synthetic error; Recovered → successful status. The screenshot is a synthetic functional laboratory, **not the Protly portal redesign**.

Extension test loads a fresh copied extension in a disposable Chromium profile, actual MV3 worker and offscreen core under strict target-page script CSP. Nested-cards positive finding observed, raw synthetic input secret absent from result, malformed snapshot refused, capture/observer cleanup observed, external URL refused. **Test-only localhost host permission is added solely in the disposable copy.** Production manifest has no host_permissions. A separate native CUA journey now establishes production-manifest activeTab grant and popup use in a disposable headed Chrome for Testing profile, without host_permissions. Actual positive nested-cards result, keyboard Return, refusal on about:blank and recovery on the synthetic local page were observed. `evidence/v03-extension-gesture-observed.json` records the actual worker result; the screenshot and native action record provide complementary gesture evidence. Firefox remains unproven. The newer stale-positive-to-error-state repair was verified separately by the actual MV3 regression test.

Current root dependency audit reports zero known advisories, not zero security risk. Earlier Next/Svelte fixture dependency findings were repaired with exact version updates and affected tests rerun; historical logs are retained. Source was not deployed.

Controlled synthetic capture now verifies sampled pixel stability, declared source hashes, explicit viewport and initial-state browser settings. Regional pixel drift and explicitly specified luminance SSIM tested on identical/different images; bounded unique region workload enforced. This does not prove whole-app dependency freshness, animation fidelity, font matching or design approval. Package dry-run observed 130 payload files, expected licensed/runtime integrations and no private/generated paths; exact extraction hashes match.

## Audit-driven repairs and limits

- Context uses canonical project data without replacing corpus/decisions/assets. Only explicitly target-linked data is projected; ambiguity and deferred coverage are exposed.
- Operational detector failure is not an empty/clean result. Feedback/model writers use cooperative locks; JSX/Vue/Svelte acceptance normalizes project paths and refuses stale source.
- Template child source invariants, handlers/form routes and backups protected; dynamic IDs/spreads/raw HTML/duplicate associations fail closed.
- Snapshot tree validated before WASM; target-page CSP remains intact; mutation drift/cleanup and bounded fact loops explicit.
- SourceZIP excludes generated dependency/build/cache trees; licensed vendor/extension payload included. Package evidence must be refreshed after future payload changes.

Actual Codex CLI0.147.0 PreToolUse delivery is now established for one isolated session: a synthetic marker absent from the prompt was reproduced in the final model message after the actual hook and completed patch (`evidence/v03-codex-host-observed.json`). A separate actual PostToolUse session introduced a deliberate positive-tabindex fixture defect and the model reproduced the exact rule identifier and explanation absent from its prompt (`evidence/v03-codex-post-feedback-observed.json`). Only two project hooks were reviewed through normal trust UI; no bypass flag or global hook definitions were used. Final sessions ignored user configuration and inherited no shell environment. The initial interactive trust review inadvertently attempted ambient MCP startup refreshes that failed; this limitation is retained, not erased. The fixture hooks were disabled after proof. CLI skill-description context-budget warnings occurred: targeted receipt succeeds despite that, not because every corpus rule was sent. Other provider hosts, automatic repair and universal model understanding remain unproven. Live variants in a hydrated framework app, complete regional comp capture/build/font matching, all-platform native execution and full semantic audit remain open. Source test results and screenshots do not establish these. No publication, deployment, global activation, installed-plugin update or remote Git push performed.

## New affected checks and live bridge

After the baseline, `node --test tests/framework/picker.test.mjs tests/framework/extension.test.mjs tests/v03/hook-targets.test.mjs` passed six cases (four initial picker journeys, one MV3 regression and one patch-target regression). A subsequently added fifth picker regression reproduced an old-request replay after the 256-ID eviction window; the SDK now retains request IDs until a bounded 4,096-request limit then refuses new commands rather than forgetting replay protection. The five-case picker suite passed, followed by the strengthened actual Chromium replay/limit case passing. These targeted checks do not refresh the entire baseline regression.

The opt-in SDK preserves working controls outside explicit pick mode, validates parent/opener origin and bounded metadata, and supports current-document revision checks, Escape/keyboard/pointer cancellation and teardown. It conveys no text, HTML, form values or source capability. It is a bridge, **not** a finished hydrated variant/acceptance workflow. The client controller is being implemented separately; immutable real framework previews and integrated acceptance/HMR journeys remain open. See `FRAMEWORK-LIVE-PLAN.md` for the preserved full acceptance contract.

Latest full affected check executed through EI after correcting watch configuration: receipt `ev-c126d2b6b6e74177`, exit0, 24.14s, 33 Python +7 browser +25 v02 +24 v03 +25 framework = **114 distinct cases**. Recursive directory hashes now replace invalid literal glob watches, which previously produced null hashes and could incorrectly reuse stale evidence. No requirements were removed or weakened. A new client-controller module was in progress and had no included journey tests at that snapshot; these 114 cases are not validation of that controller or hydrated variant acceptance. New source changes invalidate this receipt.

## Hydrated Next integration (current source; pending full refreshed check)

The opt-in Next App Router webpack controller now maps a selected DOM node to a unique compiler-owned source target, renders immutable independent hydrated previews, cycles/discards without changing the working app, and requires a target-specific render witness before explicit acceptance. Actual Next tests exercise forms, synthetic error/recovery, keyboard, source drift and Fast Refresh preserving working count/name. Preview startup close fences publication and removes session-owned preview resources. An authorized incomplete request body test observes shutdown within its bounded deadline. These are functional synthetic-lab results, not Protly design approval or support for all apps.

Literal financial copy (amount/currency/rate/date and conservative English/French financial terms) cannot silently change during HTML/JSX/Vue/Svelte variant acceptance. Raw script/style/textarea and handlers remain protected. This deliberately conservative guard is not universal financial-semantic understanding. All four acceptance paths now use cooperative canonical-file plus legacy-name source locks; symbolic targets are refused. Noncooperating external writers still require hash checks and are not atomically excluded.

Next previews require trusted explicit synthetic code and existing local dependencies; the copied project and minimal environment are isolation measures, not an OS security sandbox. React/Vue/Svelte integrated variant preview and HMR remain open. Other model hosts are not covered by the actual Codex receipts. Main remains unmerged.

Refreshed whole regression receipt `ev-b98009985fe74a38`: exit0, 58.26s, inputs unchanged; 33 Python +7 browser +25 v02 +25 v03 +62 framework = **152 distinct cases**, none skipped. This includes all new Next controller, preview, witness, financial and lock checks. Local package receipt `ev-dfaef0b302574586` observed 137 payload files, pinned extraction hashes and no private/generated paths; it is not publication or proof on other platforms.

Native CUA additionally exercised the new controller in a disposable headed browser: ordinary click Count1, `fail` synthetic error then recovery, explicit selection without a second count increment, two proposed variants, interactive independent preview count/name, explicit acceptance, and `render-observed` after original Fast Refresh with Count1/name retained. The controller source hash display currently describes the selection baseline; after acceptance a new selection is required for a new editing round. Screenshots are evidence of this synthetic laboratory only.
