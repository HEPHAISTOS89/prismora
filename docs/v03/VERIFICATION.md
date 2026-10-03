# Verification record — 2026-10-03

Local source branch `codex/prismora-targeted-runtime`, baseline `71f9935612408f5b3b8b984290fdd5e479d071b6`. Synthetic local fixtures only.

- New runtime suite: **15 passed, 0 failed, 0 skipped** (`npm run test:v03`, final run). This includes actual macOS ARM pinned native engine positive/negative execution; that particular test correctly skips on a checkout lacking the explicit engine cache.
- Existing runtime suite: **25 passed** (`npm run test:v02`, after lazy dependency loading fix).
- `python3.13 scripts/check.py`: structure pass; legacy Python and existing browser/runtime suites executed successfully. The command does not certify aesthetic quality. See its unchanged source for exact subcommands.
- Package dry-run inspected: 107 payload files, pinned vendor detector/native manifest, extension and LICENSE/NOTICE present; no project-local native binary or capability session file distributed.
- Native CUA inspection at localhost:4298: initial unavailable controls disabled; click the actual iframe component produced selection `lab-cta`, source `examples/runtime-lab.html`, line 1 and current SHA-256. Render visually inspected. Missing UTF-8 metadata reproduced, fixed and reloaded; separator then displayed correctly.
- Browser suite exercises mobile 390×844 geometry, keyboard Enter, variant cycling, source unchanged before acceptance, discard, accepted source and preserved sibling; source drift, unauthorized origin, duplicate IDs and concurrent writer rejected. These prove bounded static-HTML behavior, not a React/Vue/Svelte editor.

## Failures preserved and repaired

Initial shared-WASM fixture did not trigger nested-card detection: fixture classes did not satisfy upstream predicate. Revised synthetic positive fixture, no detector weakening; observed finding then passed. Native source positive fixture returned finding exit status **2** (upstream documented); bridge now parses only completed finding status 2 and continues to reject operational failure status 1. PNG dimensions are checked before decode; invalid session names rejected; live event IDs monotonic. Optional image/live dependencies are loaded only when invoked, so resource CLI help still works without browser/image dependencies (actual isolated bootstrap test).

## Not established

Actual host feedback receipt/consumption; loaded extension and live toolbar interaction; other four native platform execution; shared native/browser version parity; framework source mapping/live adapters; semantic rule applicability across all target products; full comp build/SSIM pipeline. No publication, deployment, installed-plugin update, global activation or remote Git push performed. See RUNTIME.md for the complete eight-capability status matrix.
