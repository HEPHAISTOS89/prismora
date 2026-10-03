# Impeccable — pinned source audit and Prismora adoption decisions

Pinned source: https://github.com/pbakaus/impeccable/tree/e103efe779e2dd01274dabae83531fef00bf2563

## Scope and evidence

All 3,389 tracked files were acquired from the pinned GitHub tarball, and each extracted byte sequence was verified against its tracked Git blob ID. There are 2,347 unique blobs. This proves source identity, **not semantic reading or runtime behavior**. `inventory.json` is the authoritative path/category/source-map/review-status record. `semantic-notes.json` contains explicit file-by-file reading notes; `unread.txt` is the remaining backlog. The meaningful canonical source/test/documentation queue is now closed; two generated build-provenance exceptions remain explicit, with no semantic credit. This is exhaustive tracked-file classification with bounded semantic/structural review, **not a claim that every data string or embedded binary was semantically read**. No upstream launcher, server, installer, detector, AI request, browser extension or release command has been executed.

1,176 tracked provider outputs were reproduced exactly with 19 provider factories and assessed plugin rewrites, after those compiler functions were read; zero compared output mismatches. A verified transformed file receives semantic coverage only when its canonical reference has actually been fully read. Exact-blob equivalents have the same rule. Mappings are explicit per file, including SKILL/agents/hooks/compiler outputs; unassessed residuals never inherit coverage. ui/component-review/vendor/kit-css.ts was also exactly reproduced as a literal serialization of three fully read CSS inputs via the reviewed generator.

## What the system actually is

Impeccable at this commit is not merely a pile of design prompts. Its canonical `skill/SKILL.src.md` is a single demand-loaded router with 24 subcommands. A native Rust engine supports it, with 16 workspace crates and a shared rule core delivered as native CLI, browser-rendered detector and WebAssembly extension. Provider builds transform paths, supported metadata, tool names, conditional blocks and agent formats. Canonical source uses `SKILL.src.md` deliberately so third-party skills discovery cannot install unresolved templates.

Product truth (`PRODUCT.md`) is distinct from durable visual truth (`DESIGN.md` plus `.impeccable/design.json`) and per-surface direction contracts. The four modes are **Persuade, Operate, Read, Experience**, classified by visitor success on the surface, not industry. A product's marketing site and authenticated dashboard can require different modes.

## Creative mechanism

New-work distinguishes extending an incumbent visual world from replacing it. Refinement must preserve identity/function/copy/out-of-scope neighbors; redesign preserves product truth/function/constraints but can replace visual identity. Candidate directions originate in the audience's cultural world rather than a category aesthetic. A seeded selection deliberately counters the agent's familiar-ranking default and introduces catalog challengers and an always-available conventional alternative. Each direction records thesis/world/story/first-viewport/form/finish.

**Adopt:** product/design/surface separation, mode by task, explicit scope semantics, concrete spatial thesis, illustrative material labeled honestly.

**Adapt:** seeded diverse alternatives, with user-delegated autonomous choice and cost budgets rather than copying mandatory interviews/dice/approval ceremony into every Prismora request.

**Reject:** the inference that creativity equals more effects; absolute aesthetic bans as universal rules. The floor bans every eyebrow even when the brief requests it; context-specific hypotheses are more defensible. Shared craft floor says theme custom scrollbars, while Operate depth rejects reinvented scrollbars. Mode-specific precedence needs an executable contract, not implicit reconciliation.

## Image generation and animation

Image generation is already central upstream, not a new capability Prismora can claim solely by adding an image instruction. When generation is available, comp-first is the default unless project/developer configuration selects code-first. Three real-surface north-star compositions are created before page code. The selected comp becomes a measured spatial contract: a region map identifies text/control/chrome versus plate/image/texture. Independently moving or swappable material must be separate layers; core text and controls remain semantic code. Transparent cutouts require native alpha and inspection on light/dark backgrounds.

Build phases persist on disk: comps → spec → plates → hero → sections → motion → responsive. Plates are generated before page code, at ≥1.5× rendered region dimensions, with exact prompt/origin provenance. Comp crops are reference evidence, not production assets. Gates measure region correspondence, palette, type/cap height and presence; human plan/asset review cannot be fabricated. A code-first path instead audits explicit composition/motion commitments.

`crates/context/src/generate_image.rs` defaults to **gpt-image-2.5-flare**, with model override, generation/edit endpoints and PNG transparent-background handling. This is a source default, not evidence of account entitlement. The native Codex image tool is preferred. `IMPECCABLE_IMAGE_GEN_FAKE` intentionally generates labeled synthetic test artifacts and makes no API request; do not count these as real generation. Mock HTTP tests prove contract intent only until run.

**Adopt:** role-based asset selection, native transparency, independent animation layers, provenance, loaded-asset/motion/performance checks.

**Adapt:** measured comp fidelity when valuable; functional product UI should not become an image-recreation exercise or expensive prerequisite for a small fix. One authored focal motion with state-oriented supporting feedback; default-visible content, interruption and reduced-motion handling.

**Reject:** copying synthetic test imagery as product proof; rasterized controls; decorative effects that slow tasks; unsupported model-availability claims.

## Browser verification: strengths and gap

The README explicitly distinguishes rendered DOM/computed layout/accessible stylesheets from full visual/accessibility proof. `audit`, `harden`, `adapt`, `animate`, `clarify` and `polish` contain meaningful interaction and edge-case instructions. `polish` tells the agent to use the feature and walk the complete path again with mouse/keyboard/touch; `adapt` and `harden` distinguish resized viewport from synthesized touch and physical-device evidence. It would be inaccurate to say Impeccable only asks for screenshots.

However, new-work's **separate finish reviewer explicitly has no browser**. Its five-part review depends on supplied captures, contracts and detector/diff evidence. It cannot independently click a control or prove a server write. The parent provides valid desktop/mobile/user-size captures; invalid/half-loaded evidence yields recapture, not a quality verdict. Finish disposition is recapture/rebuild/fix/ship; correction rounds are bounded and partial verdict scope must not be exaggerated.

**Prismora's defensible opportunity:** make route/component/state/journey coverage and actual browser actions first-class evidence. Each action needs expected outcome, observed result, reproduction steps and environment label; server-backed outcome needs persistence evidence, not merely changed pixels. Include real cancellation/interruption, filters, invalid forms, navigation/back, permission/empty/error states, zoom and keyboard. Resized viewport ≠ actual touch ≠ Safari ≠ physical device. Safe local mocks are useful but never live OTP/production integration proof.

## Build/install routing and hook safety

`build.js` compiles providers, preserves some project-specific script artifacts, syncs generated individual skills rather than destroying whole watched skill roots, emits native agents and degraded fallbacks, builds separate Claude/Grok, OpenAI, Cursor and VSCode artifacts, and checks version/count/manifest/frontmatter/prose/placeholder drift. Root sync can remove generated agents/deprecated stubs and replace plugin subtrees; never execute blindly.

Codex canonical repo/user skills are `.agents/skills`, with nested agent TOML and `agents/openai.yaml`; README documents `$impeccable` or `/skills`, not `/prompts:`. The public OpenAI plugin is staged separately under dist/openai and uses `${PLUGIN_ROOT}` hooks rather than Claude-transformed payload. Actual availability of `/prismora` in desktop UI must be observed, not inferred from a manifest.

Important discrepancy: tracked `.codex/hooks.json` calls `.codex/skills/impeccable/...`, whereas tracked root Codex skill payload is `.agents/skills/...`. Installer hook generation derives the correct path from install root. Copying the tracked hook alone can silently no-op because the manifest guards missing launchers. Codex project hook trust requires separate harness approval; do not manufacture it.

The shell launcher executes explicit/sibling/pinned cache candidates and downloads a versioned binary only if needed; downloads fail closed on missing/mismatching checksum. The checksum sidecar shares the release trust channel, so it is not independent authenticity. Project scripts/hooks and live manual-edit validators execute with user permission context; inspect before running. README limits live editing to trusted local development and forbids production CSP/security weakening.

## Source-level concerns discovered

These are static observations, not demonstrated exploits or runtime reproductions:

- Real generation branch ignores `std::fs::write` results for image and sidecar and can print success/return 0 even on a write failure. Prismora must verify file existence/format/output state before claiming creation.
- `scripts/lib/codex-plugin.js` long description says 23 commands, while canonical router contains 24. Marketing strings can drift outside count gates.
- `crates/cli/src/main.rs` CLI_VERSION is 4.0.0 while package.json is 4.1.0; engine version is separately0.1.11. Verify release version contract rather than assuming all versions match.
- `optimize.md` forbids lazy-loading above-fold content, but its sample sets a named hero image to lazy. Do not lift examples without context.
- `harden.md` example renders `error.message` directly, while `clarify.md` says avoid exposing internal technical details as primary messages. Domain/error mapping should be explicit.
- Hard-coded saturation/dosage advice in quieter versus context-first colorize shows evolutionary instruction inconsistency.

## Licenses and reuse

Root is Apache-2.0. Preserve LICENSE/relevant NOTICE and attribution, and mark modified copied files. `NOTICE.md` names MIT-derived native platform references; those are outside Prismora's initial web scope. Asset/font/vendor licenses require individual review; a root license is not blanket permission for third-party fonts/images. No code has been copied into Prismora implementation by this audit. Reuse decisions above refer to concepts unless separately approved and licensed source copying is recorded.

## Tests: current evidence boundary

The tracked tests include large oracle fixtures/vectors, Rust unit/integration contracts, browser/workflow/skill-behavior harnesses and provider install/release/security tests. All meaningful canonical test scripts and authored fixtures were fully read and individually noted. Their presence/readability is not a passing result: **none was executed in this audit**. Stored golden/vector data received full structural parsing, not semantic approval of all embedded assertions. The two delegated final test shards cover285 unique files /1,275,556 bytes /29,859 lines, with hashes and complete reading ranges independently verified.


## Coverage checkpoint and structural corpus audit

Final tracked-path statuses (inventory authoritative): **990 individually semantically read**, **1,251 exact/provenance-verified copies mapped to fully read source**, **1,073 full-file structurally audited data/locks**, **40 equivalent copies mapped to structural audit**, **33 binary assets individually structurally inspected but not visually approved**, and **2 generated exceptions**. These sum to3,389 tracked files. There are **zero unclassified tracked files and zero unread meaningful canonical source/test/documentation roots**. `integrity-verification.json` checks every pinned byte/blob identity, source mapping, structural error field and all518 completed delegated file readings against contiguous ranges/SHA256/blob/size/lines/notes. Empty files have no semantic payload. Mechanical verification does not substitute for reading; reading attestation remains in per-file notes and visible batches.

`structural-data.json` contains individual entries for every parsed data file: 862 behavior goldens, function-vector JSONL and remaining fixture JSON, Cargo/Bun locks and font data. Total 1,073 files / 10,695,803 bytes / 34,742 lines: full parse, duplicate-key/nonstandard-number rejection, named shape assertions, node-type/tag/row/output counts, zero parse/assertion errors. Structural validity **does not** prove golden correctness or that its embedded output/source strings were all semantically read. Historical vectors encode undef/nan/inf/negativezero/maps/sets and contain original developer paths; do not blindly republish them as Prismora customer data. Cargo dependency pins are not a vulnerability/license audit.

Fully read clusters include router/modes/references/agents, provider compilers/installers/launchers, all16 Rust crate source trees and embedded tests, every CLI/comp/comp-verbs/live/context/core/detect/html/foundation source, browser driver/editor/extension/detector source segments, component-review UI inputs and generators, CI/release/build/governance tooling, all authored fixtures/oracle case scripts/vector recorders/root tests/workflow harnesses, full CLI-CONTRACT, demos and modern-screenshot vendor text. No file received semantic credit merely because it was delegated. Per-file semantic observations live in semantic-notes.json; individual structural observations in structural-data.json and binary-data.json. The two generated exceptions are enumerated in generated-exceptions.json, not hidden in a coverage percentage.

## Native component review and extension: adopt/adapt/reject

**Adopt:** producer packet separate from trusted authority; content identity separate from review round identity; pinned preview dependencies; scoped invalidation and approval carryover; real error banners; same-scale comparison and prior/user feedback; semantic code controls separate from generated plates; reduced-motion stage movement; per-item/round decision receipts. UI draft/claimed reviewer name must never become authenticated human approval.

**Adapt:** standalone local review is optional expert-feedback aid for delegated autonomous tasks, not compulsory human bottleneck. Preserve user confirmation only for consequential choices. Native static capture refuses scripts/network/forms/canvas/frames/active animation and claims only the frozen state; it is not interactive journey coverage. Prismora needs a different browser evidence lane for actual click/fill/keyboard/persistence paths.

**Reject:** interpreting image comparison as functional proof, assuming a badge0 implies complete detector coverage, or equating resized desktop capture with mobile touch. The extension parses one top-level DOM snapshot with inaccessible/shadow/iframe scope limits; native browser has no general click/fill/touch journey API in the reviewed driver.

Static UI/extension findings (not reproduced): v3 plan review custom role-dialog does not trap focus/inert background; its second Space-key branch intercepts focused button/link native activation during asset-stage flipping. Generated image failures/alpha sampling fallback are not approval blockers. Missing-region drawing is pointer-only in v3, unlike legacy adjustable numeric box fallback. Legacy review uses native dialog/keyboard pan and stronger focus restoration. Extension DevTools panel ignores scan-failed while popup handles it; remove/reopen retains stale ui/uiPromise; SPA pushState/replaceState mutations lack explicit rescan; copied finding URL redacts fragment only. Some compact labels/targets fall below the system's declared11px/44coarse floor. No actual browser installation or runtime repro was performed.

## Supply-chain, CI and upstream omissions

Engine shell/Rust installers verify required release checksums; `scripts/fetch-engine.mjs` instead accepts a binary when optional checksum fetch fails. Signed Ed25519 skills bundles verify before extraction but cannot retroactively authenticate the engine fetched for packaging. Copy/install operations and executable permission preservation deserve transaction/symlink checks; strong hook edit preimages/debt caps coexist with unlocked cache race risk. No upstream download/install/release script was executed.

CI has Linux/Windows/source/Chromium integration lanes, while billed harnesses can fetch published engines rather than the branch source. The planner emits oracle changes but changes job omits that output; some oracle-only paths can skip intended checks. No-API-key billed jobs intentionally skip successfully: job green is not AI-behavior tested. remote-cli command list is empty. Public eval writeups admit extra cost, ignored gates and nonconvergence; external state enforcement matters more than prose compliance.

Private site/canon/catalog/world/font-index pipelines and commercial evals are absent; do not claim to have reverse-engineered missing internals. The committed `build-font-index` imports old absent JS modules after Rust migration. Product docs claim limited network traffic while real generation/catalog/download paths exist. Root structured dark-lacquer design versus newer light paper/instrument vendored kit show scope/epoch drift; use resolved authority rather than merging contradictory token systems. Root hook paths can point at absent .codex skills while tracked skill uses .agents.

## License update

Three UI font licenses were read in full: Albert Sans (2021authors), Alumni Sans (2015authors), JetBrains Mono (2020authors), all SIL OFL1.1. Bundling/embedding is permitted with copyright/license retained; no font-only sale, preserve OFL, respect any reserved names on modification and do not imply author endorsement. All three SFNT name tables were individually parsed: family/copyright and name13/14 explicitly match OFL1.1 and the supplied license files. This checks local metadata binding, not remote authenticity or modification history. All30 PNGs were decoded and dimensions/alpha/frame count/CRC checked in binary-data.json, not visually approved. Vendored UI site-kit source is available here with private-origin comments, but upstream private origin equivalence is unverified.

**Material license conflict:** plugin/.grok-plugin/plugin.json says MIT whereas root LICENSE is Apache2.0. Treat root+NOTICE as source authority and do not relicense copied release code from a conflicting manifest. Resolve upstream before redistribution. Impeccable name/logo/gold-slash identity should not become Prismora branding. No implementation source/assets were copied by this audit.


## Additional native live / safety findings

Static, not reproduced: source locks are lexical-path keyed with PID stale cleanup, so symlink aliases/panic cleanup/stale unlink races need review; security tokens should fail closed when OS entropy fails rather than time/PID fallback. Lenient pending-buffer parse errors returning empty must not imply no pending edits. Root/pointer persistence and several injector writes swallow IO errors and report desired state instead of verified state.

Nuxt's generated plugin includes an import.meta.dev guard; generated TanStack/Svelte adapters labeled dev-only do not. TanStack detects Solid Start but generates a React useEffect component. Svelte overwrite and adapter removals lack managed-file ownership rechecks. Generic tag injection relaxes meta CSP script/connect/blob and wasm-unsafe-eval, and later restores saved original CSP rather than preserving intervening edits. **Adapt only isolated Dev optional injection with preimage/ownership/runtime guard/cleanup proof; prefer host browser tools without source modifications.**

The provider smoke script was fully read and not executed: it affects global user plugins/caches despite explicit target repo, strips manifests destructively, bypasses Codex hook trust/approvals, and curl-pipes absent Cursor installation. Reject direct reuse; Prismora testing must isolate HOME/config/checkout, keep normal approvals and use inspected pinned tools. Sheriff governance is dry-run by default but --apply changes labels/comments and closes PRs; not a design-runtime dependency.

Color-mix helper accepts arbitrary interpolation-space prefix but mixes in RGB regardless; limited CSS parsing/compositing is not actual browser color truth. Snapshot model does not validate graph IDs/cycles, a hardening boundary for untrusted serialized input. Browser integration source includes CSP passivity, isolated execution-world freshness, original network-body capture and frozen-file routing tests; missing prerequisites early-return SKIP. No executed tests here, and legacy JS differential skips at this pin because the JS engine was retired.

Generated detector container assessment: all eight canonical browser segments match complete bytes and were fully read; all1,520 generated wasm-bindgen glue lines and the small assembly gaps were also fully read. Byte offsets were independently recalculated (initial Python character offsets explicitly corrected). The embedded1,558,842-byte WASM header/sections/51exports received structural inspection only; pinned Rust/WASM rebuild equivalence and runtime behavior remain unknown. The other exception is the181,398-byte component-review minified bundle: all26 canonical UI inputs and its Bun.build generator were read, but the bundle itself was not fully read/rebuilt. Both tracked containers are classified without false full-source semantic inheritance; generated-containers.json and generated-exceptions.json preserve exact boundaries.


## Durable completion and source transaction checkpoint

Further native sources were fully read. `live_complete` ignores the verifier’s missing-source flag and skips scans for absent/outside-root source metadata; its explicit force option bypasses scanning. `session` ignores journal write_all and snapshot write failures while returning success, validates snapshot freshness using journal byte length only, and calls renderState mounted after any one mounted variant even if others failed. These are static source observations, not reproduced failures. Durable phase and marker absence are therefore not browser-journey evidence.

`live_accept` protects source with locks/re-reading and operation receipts, but carbonize/discard writes and receipt renames swallow errors. Receipts are checked before locking, do not bind current source or changed knob values, and may report alreadyApplied without re-verification. Optional bake refuses uncertain component/knob/anchor cases, but writes CSS before source without a two-file transaction; a later failure can leave CSS mutated before falling back to carbonize. The owning CSS file is chosen heuristically, not by loaded import graph. Keep refusal and explicit transition ideas; harden IO, preimage/identity and rollback rather than importing implementation unchanged.

`instructions` contains useful identity/default-versus-departure/different-primary-axis planning, but forbids a screenshot when none was annotated and forbids reading back Svelte stubs. It also calls event instructions authoritative and infers unconditional Apply authority. These directives must not override host hierarchy, available browser verification, or actual user permissions.

The handwritten HTTP core has a useful whole-request deadline, capped head/body data, RAII arrival-order turnstile and distinguishing socket tests. Chunk metadata/trailer line reads occur outside the head budget and still need a byte bound; the subsequently reviewed server caps concurrent socket handlers at512; timer/poll/SSE helper threads and channel memory still need bounded quotas. Prefer a maintained HTTP parser to reproducing this complexity. No socket tests were executed here.

All foundation source is now read: CSS scans/lengths/var/color/shadow/clipping are deliberate static heuristics rather than complete cascade/grammar/browser truth. JavaScript parity helpers document UTF16-orphan and platform arithmetic differences; universal bit-for-bit claims must be bounded by actual vector coverage. `fdlibm_trig.rs` carries Sun1993/V8 derivation: resolve and retain the specific third-party license/notice before any source reuse; root Apache must not be assumed to settle it. Prismora does not need a bespoke numerical port to deliver design skill quality.

## Composition gates and live-client audit — static findings

Every CLI, comp and comp-verbs source is now read. The strength is measurable role-based composition: decoded image identity, region maps, semantic text/control versus material plates, crop/scale provenance, fresh asset/exclusion-policy receipts and explicit phase progression. This makes an image-generated reference an inspectable spatial contract rather than an opaque screenshot.

The boundaries matter: comp diff measures aligned pixel correspondence, not taste or functional usability; coarse alignment/top-cover normalization can conceal geometry variation. A missing optional threshold leaves exit0, and NaN threshold input can make a comparison false. Font matching can estimate or skip without a renderer; its short provenance stamp is not tied to comp/text/revision/browser proof. Some draft/PNG/spec/font writes ignore errors; raw IDs in output paths and raw scaffold HTML/CSS fields need hardening. One-pixel raster inputs accepted by spec parsing may fail fixed edge-band indexing. These are source inferences, not reproduced bugs.

Build has eight phases including review, but sections/motion/review are manual states. Agent-editable approval JSON and caller-supplied English force quotes are not evidence of human consent. Native-capture opt-in freezes/rerenders and checks material contribution, while the normal mobile gate can amount to file existence; rehashing a saved screenshot after inspection does not prove the current page. Repeated unchanged geometry findings may be downgraded to advisory rather than fixed. Receipt/state IO must fail closed; recorded gate history can mutate before a reported “state unchanged” refusal. Mechanical PASS must never replace actual current journey evidence.

Live generation has useful selector/count contracts and phased session creation, but may boot/inject before rejecting invalid requests or in dry-run. Polling maps wire events to local instructions yet may apply an accept event during a poll; it needs a trusted local authority contract, not host-override prose. HTTP2xx/printed errors can yield exit0 despite acceptance/acknowledgement failure. CSS acceptance replaces rule bodies, normalizes selector whitespace and stages new rules before conditionals: cascade/quoted selectors/comments require a real parser or fail-closed narrow operations. Compiler validation absent/failed must never produce an unqualified successful apply.

**Adopt:** measured roles, fresh immutable evidence, honest staged/applied counts, causal reproduction and explicit refusal when uncertain.

**Adapt:** comp fidelity as optional expert workflow, accessible semantic scaffold, maintained parsers and transactional preimage-aware writes; verify desktop and mobile in the real current browser.

**Reject:** universal raster/no-SVG mandates, fake quoted consent, approval bypass, success from missing compiler/output, pixel similarity as quality or tests as observed passing proof.

## Detector oracles and differential harnesses

All117 anti-pattern fixtures were individually read. They use meaningful actual paint/cascade/alpha/color-mix/currentColor, role, density, documentation versus applied CSS, viewport clipping and intentional-carousel exemptions. Unknown-image/unknown-background abstention is safer than declaring accessibility PASS. Fixture expectations have contradictory border pass/flag baselines, missing Vue selector hooks, display/cascade ambiguities and numbered-label/article-card rule conflict; preserve these as oracle defects rather than inventing a consistent golden truth.

All five WASM verification tools were read, not run. Same-browser A/B and positive-control waiver checks are valuable. However, empty fixture selection can succeed0/0; two extension scans with null/failed findings can compare identical; unknown computed properties/page errors may only be logged. Fixed settling windows are not a proof of no later asynchronous findings. Fixture server path containment/listener binding, cleanup and nonzero denominators need hardening. Equivalent engines can share the same bug: parity is not user success or design superiority.


## Final native live-server and copy-applier boundary

All meaningful Rust runtime source, except the explicitly generated UI bundle, is now semantically read. The local server is bound127.0.0.1, validates tokens and canonicalizes the source route to prevent symlink/sibling escape. It caps512 concurrent connections and imposes a ten-second whole-request deadline; these materially reduce the earlier HTTP-core unknowns. Token-bearing trusted development pages can nevertheless read any in-root file, including sensitive files; token/log/query exposure,64MB pre-auth request budget and unbounded timer/channel resources require explicit privacy and quota contracts. Starting the server also recovers/rolls back pending transactions and applies legacy accepts: startup is not read-only.

The copy applier unconditionally bypasses Codex approvals/sandbox and Claude permissions. **Reject these runner flags outright.** CLI installation is not authentication; auto mode equates Codex --version with authenticated access, while Claude probes an actual model request. Missing Node/Babel/file validation can remain warning/skip, and mock writes can report applied IDs without real edits. Preserve literal-data prompts, coupled-key/typed-data semantics and source verification ideas, not authority or false-success behavior.

The server removes a pending reply before its Svelte compile check; compilation failure can therefore arrive after acknowledgement. Missing compiler can return checked0/oktrue upstream. Journal/revision writes and cleanup may be ignored despite broadcast success; these are not durable completion proof. Manual asynchronous202 means started, not completed. Current commit/source reread and failed-entry leakage checks are stronger than a model summary, but substring windows and absence of old text do not prove rendered DOM effects. Browser re-render, actual interactions and fresh persistence checks remain indispensable.


## Final integrated critique: what to take, what not to transplant

The strongest counterfactual is not that Impeccable lacks creativity or browser work: it already has both. It is that an agent can satisfy **prose, source regexes, a synthetic checkpoint, a pixel score or a daemon acknowledgement** without the user's real journey working. Prismora's useful differentiation must be demonstrated on current pages and tasks, not asserted from a longer skill set. More agents, effects or detectors are not inherently better.

| Decision | Concrete reusable principle | Prismora condition / failure boundary |
|---|---|---|
| Adopt | Product truth, visual direction and per-surface visitor mode are separate | Landing conversion, dense admin operations and creator workflows cannot share one blanket aesthetic. |
| Adopt | Redesign vs refinement semantics, spatial thesis and divergent directions | Preserve explicit constraints and real task capability; do not invent permission to ignore the user. |
| Adopt | Generated comp → semantic regions → independent material plates | Account/model capability must be observed; real controls/copy remain code; generated illustrations never fabricated product proof. |
| Adopt | Actual UI → computed DOM/CSS → source → durable state oracle | Require browser actionability, current artifact identity and expected user/business outcome, not just synthetic helper state. |
| Adopt | Scoped invalidation, immutable snapshots, preimage-aware writes and refusal on ambiguity | Missing compiler, missing output, skipped checks or ignored IO must not become success. |
| Adopt | Shipped-provider artifact checks and negative controls | Verify current Codex loader/invocation and package, not only an authoring SKILL.md. |
| Adapt | Detector rules with actual paint/cascade/roles and unknown abstention | Static CSS is not full browser cascade/accessibility; hard bans on popular fonts/cream/purple/glow are unsupported. |
| Adapt | Comp-fidelity and north-star gates | Optional for valuable creative work; not compulsory for a one-control repair or proof of taste/function. |
| Adapt | Local review/injection/daemon workflow | Native Codex browser/tools first; optional isolated Dev adapters with ownership/rollback/privacy proof. |
| Adapt | Golden/vector compatibility harness | Require nonzero denominators, explicit not-run/mock/expected-failure lanes and reviewed oracle deltas. |
| Reject | System-priority downgrades, inferred subagent/user approvals, fabricated quotes | Host instruction hierarchy and human authorization remain authoritative. |
| Reject | Approval/sandbox bypass flags and credential-triggered paid tests | Routine local work is authorized; sensitive external/billed action still requires explicit scope and cost bounds. |
| Reject | Adopting a large custom engine as a prerequisite for design quality | Use simpler native-tool loops until measured failures justify added runtime machinery. |
| Reject | “Best in the world” from a single example, pixel diff or shared buggy engine parity | Comparative superiority requires fair repeated task/model/budget-equivalent independent evaluation. |

### Tests and evidence findings that shape the acceptance contract

The real-browser E2E source has valuable Playwright clicks, DOM/computed CSS, source cleanup, app state and durable snapshots. Its fake agent mode is a deterministic adapter oracle; provider-backed execution is a separate credential-sensitive lane. New-work E2E explicitly labels synthetic comp/media and distinguishes inspiration from a comp promise. Protocol tests instead use fake SSE overlay clients: excellent leases/reconnect/replay/fencing failure specs, **not mounted browser proof**.

Source-level risks (not executed reproductions): broad knownLimitation catches can skip any new core regression; optional/empty fixture and vector loops can pass0/0; DOM evaluate.click bypasses hit-testing/actionability; missing compiler can produce oktrue/checked0; merely attempting a named skill read can satisfy loadedBefore counts; marker presence is weaker than out-of-scope immutability; synthetic documentation-only checkpoints are not finish evidence. Source freshness based on only HTML/CSS/JS/images/fonts omits TSX/Svelte/Vue/JSON/hidden/symlink dependencies. Shell-capable behavior harnesses are not security sandboxes, and timeout of a direct child does not prove process-tree cleanup. Raw HTML/session/storage/source/URL exports need redaction and artifact identity before use on authenticated portals.

Further tests-a findings: user-journey helpers hide annotations/dev toolbars or use forced/DOM clicks, so their “exact user” claim is narrower than physical actionability. The shader noRetry path correctly refuses a reload that would conceal the defect. The shared fake/LLM test agent carbonizes minimal stubs without CSS migration shown in that branch; clean source/completed therefore needs a fresh post-accept/reload rendered-style check. Steer's first textual find and broad numeric/coupled-key fallback can target the wrong item; lexical containment does not defend symlinks. These are source observations, not reproduced failures. Keep the principled negative controls and specific state checks, not the bypasses or generic text editor.

The vintage CLI-CONTRACT is a fully read historical f88b2837 JS contract retained through a Rust migration, later amended with native/comp/review paths. Where its claims conflict with the pinned actual routing (including currently unimplemented Rust install/help/link/update/check paths), pinned implementation is the source of truth. The source-level default image model is not entitlement, public eval prose is not our measured result, and modern-screenshot DOM rasterization is neither faithful interaction evidence nor browser-compositor truth.

### Delivery and remaining material unknowns

**READY_FOR_INTEGRATION** for concept/architecture/reference decisions and the file-level source audit. All tracked files are classified; all meaningful canonical source/test/documentation is read. Remaining explicit limitations: two generated containers not rebuild-provenance verified; all golden/vector/dependency payload semantics not reviewed; PNG visual quality not judged; no exhaustive dependency vulnerability audit; private commercial sources absent; no upstream test/runtime/browser or billed model execution; no current Codex installation proof from this audit; no comparative Prismora superiority claim. Source copying requires individual license/notice rights review. No upstream implementation code or assets were copied into Prismora by this audit.

Final machine-readable authority: inventory.json, semantic-notes.json, structural-data.json, binary-data.json, generated-containers.json, generated-exceptions.json and integrity-verification.json. Shard reports preserve additional exact-source risks. The pinned tar snapshot is not a local Git checkout; source identity comes from all tracked Git blob matches, not a fabricated clean-HEAD assertion.
