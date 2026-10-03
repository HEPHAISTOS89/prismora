# Targeted runtime — development status, 2026-10-03

This is source work on `codex/prismora-targeted-runtime`, not a released 0.3 package. Existing 0.2 commands remain. The installed plugin, global hooks, user browser extensions and Production are untouched. No automatic model invocation or claim that a model receives every rule.

## Implemented and tested boundaries

| Requested capability | Actual implementation | Still missing / not proven |
|---|---|---|
| Target context | Nearest project-local PRODUCT/DESIGN, target/document hashes, operation-based policy candidates, dedup and explicit continuation pages; all nine skill entrypoints route to the bridge | Automatic rendered element → framework target resolution; semantic predicate filtering; actual model receipt |
| Executable core | Licensed pinned Impeccable generated WASM/browser bundle and 61-rule registry; optional checksum-pinned native 0.1.11 source detector; three original source candidates | Native/browser version parity and independent WASM audit; complete detector semantics validation |
| Post-edit hooks | Project opt-in, input path boundaries, native engine when explicitly fetched, provider payload adapters and bounded Stop feedback | Actual host installation/receipt; Cursor/GitHub compatibility only shape-tested |
| Source mapping | Unique HTML IDs mapped through parse5 source offsets; explicit selector associations refuse ambiguity/stale hashes | React/Next/Vue/Svelte framework-owned component/source-map adapters |
| Relevant feedback | Prioritized max-eight candidates, evidence fingerprints, suppression and deferred candidates; correction/retest loop | Full relevance/false-positive evaluation; emitted bytes are not read/applied proof |
| Live iteration | Static HTML picker, agent-proposed 2–6 variants, previous/next, accept/discard, private backup, stale-source refusal, exclusive local writer | Framework/HMR editor; scripts intentionally disabled, so this is not an app-function preview; no push/SSE agent loop |
| Fidelity | Equal-dimension PNG metrics per declared region, hashes, dimension/memory bounds, changed pixel fraction and absolute error | SSIM, image alignment, comp capture/build pipeline and font matching; no aesthetic/function certification |
| Distribution | Package includes licensed WASM, optional verified five-platform native download manifest, MV3 activeTab/scripting local-only extension prototype, printed provider hook templates | Actual extension activation, four other OS execution, live multi-provider host runs; no public release |

## Using the actual source CLI

Run `node bin/prismora.mjs --help`. All paths below are explicit, project-relative targets where required.

- `context --target examples/runtime-lab.html --mode polish`: emitted candidate packet. Continue declared pages if relevant; never assert all corpus rules apply.
- `detect --target examples/runtime-lab.html`: source candidates; native engine unavailable until explicitly fetched.
- `engine-fetch`: official pinned release into ignored project-local `.prismora/engine`, verified SHA-256 before writing and before execution. Does not run upstream installation/update commands. No network download occurs from hooks or detection.
- `native-detect --target tests/v03/fixtures/native-positive.html`: raw upstream source candidates. Exit 2 is findings; exit 1 is incomplete/operational failure and remains an error.
- `detect --url http://127.0.0.1:PORT/`: licensed WASM on initial local state, same-origin read requests only.
- `hook-manifest --provider codex --command /absolute/path/to/launcher`: PRINT ONLY. Project `.prismora/hooks.json` must contain `{"enabled":true}` and a bounded session ID is required. Do not overwrite another tool's manifest. Do not infer host support from a generated object.
- `live --target examples/runtime-lab.html --port 4298`: localhost-only static laboratory. Click unique ID → source line/hash; propose variants through `live-request --file REQUEST.json`. Acceptance requires an explicit user action or declared request and current source hash. Do not remove an unexplained lock: inspect its PID/owner first.
- `fidelity --reference /absolute/reference.png --render /absolute/render.png`: pixel drift only. Region API lives in `runtime/fidelity.mjs`; CLI region selection not implemented.

Native release hashes are separate from the pinned source commit of the generated browser bundle. Upstream code remains unmodified and Apache attribution is retained under `vendor/impeccable` and `extension`. These inputs are reviewable third-party code, not an implicit upstream quality guarantee.

## Verification

`npm run test:v03` covers synthetic context/hash/paging, path and session rejection, feedback/dedup, optional engine unavailable/tamper cases, mapping, PNG bounds, actual shared WASM positive detection, live browser clicking, keyboard Enter, mobile geometry, variants/discard/accept, sibling preservation, foreign-origin denial, concurrent writer/drift refusal and cleanup. The real native positive/negative test is skipped if no explicitly verified project cache exists; no fake platform pass.

Existing suites: `npm run test:v02`, `npm run test:browser`, and `python3.13 scripts/check.py`. Reusing unchanged test evidence is valid; reruns are not distinct additional coverage. Generated positive fixture initially exposed finding exit status 2, corrected against upstream source; native operational failure 1 is not accepted. Browser inspection found UTF-8 metadata missing in the laboratory, repaired and reobserved.

This is a useful partial implementation, not completion of the entire eight-part architecture request. Remaining integrations are visible above, not downgraded out of scope. No global activation, deployment, registry publish or remote Git push performed.
