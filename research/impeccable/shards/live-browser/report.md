# Impeccable — exhaustive live-browser shard

## Boundary and strongest evidence

Read-only semantic audit of exactly four assigned canonical files, **629,430 bytes / 15,082 lines**, pinned assignment commit `e103efe779e2dd01274dabae83531fef00bf2563`. All lines actually shown and read, not a grep inventory masquerading as review. The large JS was split into visible contiguous ranges; clipped output portions were explicitly reread. `coverage.json` records those ranges, SHA-256, Git blob hashes, sizes and line counts. `notes.json` contains file-by-file and range-by-range notes and decisions. Independent local `git hash-object` results match every manifest blob.

The local source is an extracted tar snapshot, not a Git checkout: `rev-parse HEAD` failed. Commit attribution is assignment provenance plus exact canonical blob matching, **not an independently checked local HEAD**. No upstream script or test executed, no upstream source modified or copied into Prismora. The assigned main JS is handwritten classic browser IIFE, not a generated bundle; no generated-container exclusion was applied.

| File | Bytes | Lines | Review | Execution |
|---|---:|---:|---|---|
| `skill/scripts/live-browser.js` | 547,395 | 13,510 | complete semantic source | none |
| `tests/live-browser-source.test.mjs` | 66,253 | 1,185 | complete semantic source | none |
| `tests/live-browser-ignores.test.mjs` | 13,879 | 336 | complete semantic source | none |
| `tests/live-browser-session.test.mjs` | 1,903 | 51 | complete semantic source | none |

## What this subsystem actually does

It is an **interactive local development overlay**, not merely a prompt library and not an autonomous end-to-end QA runner. Injected token/port/app-root, session and DOM helper globals, vocabulary and UI contracts bootstrap a closure-owned state machine. Browser DOM selection, contextual annotations, inline copy staging and insertion placeholders produce requests to a local helper; helper events and framework HMR supply preview variants. A compact configurable bar exposes generation/cycling/parameters/accept/discard, with a secondary page-level steer chat, optional speech input, optional detector and design-token viewer.

### Lifecycle and source of truth

1. Pick/configure gathers actual rendered element context, references, anchor match count, CSS/layout/type facts, text/HTML, comments and strokes. Insert uses a sized placeholder, neighboring anchor and before/after placement.
2. Go creates an ID and immediately shows generating state. **Plain generation is dispatched before screenshot capture and does not forward that screenshot to the agent**; the image powers loader animation. Only annotated requests capture/upload first so annotations are semantic input. Capture failure still permits generation without the image. This is a deliberate avoidance of reference fixation, not proof of always-vision-assisted design.
3. A creation Promise gate prevents checkpoints overtaking the event that establishes the durable helper session. Progress phases move monotonically. DOM observers find populated wrappers, including repeated `.map()` render instances, instead of blindly using the first empty scaffold.
4. Source-preview progress yields to framework HMR; final done uses a delayed bounded source fallback. JSX is never parsed/injected as HTML. Compiled Svelte/Vue component previews use manifests, dynamic imports and reconstructed live props, acknowledging a variant only after actual mount succeeds.
5. Accept waits for variant selection, records actual visible variant and tuned values, then asks the helper to durably accept/fence generation. Foreground picker releases early while source promotion/carbonize may continue. A separate awaited-result marker retains late failure feedback; its language carefully says “may not have been saved.” Durable intent is **not** source-write completion or functional verification.
6. Framework-owned DOM is not eagerly unwrapped/replaced during acceptance/discard. Grace windows/reloads respect HMR ownership; static fallbacks unwrap every applicable wrapper. Interaction-revision fences prevent old cleanup timers from destroying newer configuration. Async loader epochs prevent shader resurrection after state moves on.
7. Cache/localStorage and handled-ID ledger support reloads; helper journal remains durable authority. Project app-root/path checks reject foreign cache. Server adoption requires a known matching route, preview/source, expected variants and adoptable phase, not any server session. Completion markers recover missed SSE/HMR publication; capped per-session reload stamps limit loops.

### Copy-edit lane

Save modifies visible text but stages an edit buffer rather than writing source. Per-leaf/container/nearby context and optional source hints inform the agent. Empty/code-like edits are rejected. Apply starts asynchronous commit, tracks completed operations, verification and repair attempts through SSE; it reports actual applied/cleared counts, not original optimistic totals. Retry/rollback is an explicit user decision. Discard restores only safe pure text leaves matching staged values, or identified mixed-content text nodes, and communicates failures rather than wiping a parent subtree.

### Design and detection lanes

Detector scan IDs reject stale results; project waivers are forwarded through a separate resolver. Zero findings produces an empty-result toast, not a formal quality certificate. The DESIGN.md viewer presents canonical parsed tokens and richer sidecar metadata/components/narrative, distinguishes missing versus unstructured/stale data, and groups coherent specimens. Styling lives in shadow roots but component HTML/CSS is still live same-document content.

## File-by-file test interpretation

### `tests/live-browser-source.test.mjs`

Mostly source-regex/substring contracts, plus selective extracted functions run in VM/new Function. A useful regression catalog covers source ownership, creation ordering, actual counts, async superseded/failure outcomes, accept/carbonize, handled-wrapper/reload races, shader epochs, mapped wrappers, centralized resolver calls, target leases/replays, JSX orphan source evidence and final-only source injection. Six loop-generated async capture scenarios span annotated/plain × created/failed/superseded. The source definitions are **not executed in this audit**. Even a future passing source-contract run would not prove complete Chrome HMR behavior, source commit, accessibility or design quality; regexes pin implementation shape more than integration semantics.

### `tests/live-browser-ignores.test.mjs`

24 declared cases evaluate a separate resolver in the same Node realm, permitting strict array equality. They specify normalized/deduplicated rules and values, malformed config handling, scoped wildcard and unscoped wildcard rejection, suffix/glob/index mappings, file skips, common-root/pageFiles disambiguation and conservative ambiguous framework source-to-route mapping. This is strong **intended waiver scope**, not proof that arbitrary route URL identifies a unique source file or detector result is correct. Resolver implementation belongs to another shard; it was not read or executed here.

### `tests/live-browser-session.test.mjs`

Two desired revision invariants: read the persisted ahead revision before a new checkpoint, and do not reset it when a stale instance saves. Sequential in-memory shared-storage VM tests do not establish simultaneous cross-tab atomicity/linearizability, malformed/quota/storage failures, full route/project identity or HMR recovery. Session helper implementation belongs to another shard; no execution here.

## Integrated critique and adoption decision

| Decision | Keep or change | Why / acceptance boundary |
|---|---|---|
| **Adopt principle** | Dispatched → durably accepted → mounted → source committed → journey verified are separate facts | Prevent optimistic overlay success from masquerading as a finished application. |
| **Adopt principle** | Creation-before-progress, monotonic phases, actual-mount acknowledgment, revision/epoch fences | Concrete race-resistant patterns directly relevant to browser evidence and resumable work. |
| **Adopt principle** | Explicit staging/apply/repair/rollback with actual outcome counts | Honest, reversible, locally scoped mutation interface. |
| **Adopt principle** | HMR/framework ownership and conservative ambiguous target/source matching | Avoid DOM corruption and false uniqueness. |
| **Adapt** | Context capture, annotations, parameter exploration and token viewer | Add privacy redaction, origin policy, semantic accessible controls, structured coverage and real journeys. |
| **Adapt only if needed** | Compiled framework adapter preview | Needs data/handler fidelity contract, source-backed post-accept interaction tests and exact adapter coverage; never a prerequisite for all sites. |
| **Reject transplant** | 13.5k-line custom overlay/local model-dispatch helper as Prismora default | Large closure state machine and source promotion pipeline exceed lightweight Codex skills/probe needs; costs/risk are not justified by aesthetics. |
| **Reject trust assumption** | Shadow root as untrusted snippet security boundary | CSS isolation is not a sandbox; raw HTML/CSS and links need validation/sandboxed origin/CSP. |
| **Reject completion shortcut** | Detector zero or attractive mounted variant as real-product quality | No button/form/mobile journey executor in this file; models need actual interaction verification beyond this overlay. |

### Material risks from source, not reproduced exploits

- **Privacy/trust boundary:** selected/nearby text and outerHTML have runtime-marker stripping, not comprehensive secret/PII redaction. Full URL goes to steer and its checkpoint (`11194`, `11201`); query/hash persist (`9701–9702`). Helper tokens use URL queries. Font capture may fetch external CSS/font files and browser speech may use cloud services. Local-helper server authorization/retention and path containment are outside this shard; they must not be inferred safe from this browser file.
- **Untrusted live snippets:** sidecar `container.innerHTML = c.html` (`13159`) and injected CSS do not become safe through shadow DOM. Minimal Markdown reinserts href with no scheme policy (`13418–13434`). `cssSafe` is only character stripping, not a safe CSS grammar or network allowlist (`13302–13307`). Potential security risk depends on upstream sidecar trust/sanitization, not verified here.
- **Detector integrity:** `onDetectMessage` checks source strings and scan ID, not sender-window/origin (`12206–12228`); wildcard postMessage and loaded-before-success/no-onerror detect script (`12197–12204`) can mislead results/retry state. Requires schema/origin validation and failed-versus-empty result separation before reuse.
- **Accessibility/focus:** clickable swatches/dots/non-native toggles, tune/design closed panels without inert, limited tab/accordion semantics, transient toast without live-region, some suppressed focus outlines (`4688–4693`). Global bar does have custom focus-visible, so the issue is inconsistent implementation, not uniformly absent focus styling. Steer autofocus guards host editable fields and text selection, yet aggressive recovery remains a possible ordinary navigation collision. Test, do not simply assume.
- **Resource disposal/performance:** steer guard/debug flags/listeners outlive overlay teardown and design host is not visibly removed by teardown. Reinitialization could retain old closures while flags prevent fresh guard installation. Reduced-motion shader uses fixed time but still schedules every RAF. These are source-derived risks requiring a real lifecycle/performance reproduction, not confirmed runtime findings.
- **Preview functional parity:** live-DOM prop reconstruction and handler no-op defaults cannot prove behavior. Accepted clone-based previews may lose listeners until authoritative refresh. Broad class/tag matching and fallback selectors need integration fixtures to avoid wrong-anchor cleanup. Mount acknowledgment means mounted, not working form/auth/payment.

## Missing proof / next strongest check

Upstream runtime tests, authenticated/live integrations, server path/token security, browser re-init disposal, reduced-motion CPU, keyboard and mobile chrome, and accepted-source functional parity remain **NOT_RUN / UNKNOWN**. For any adopted mechanics, write smallest local fixtures exercising failed/delayed publication, two tabs, refresh, superseding edit, vanished anchor, copy restore ambiguity and actual button/form journey; hash current source and artifacts and validate semantic outcomes. Do not import an unexecuted test inventory as a proof receipt. Licensing and provider/blob derived mappings remain central auditor responsibilities.
