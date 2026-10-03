# Impeccable audit — tests-b

## Boundary and coverage

Pinned source commit attributed to the assignment: `e103efe779e2dd01274dabae83531fef00bf2563`.
**143 unique files, 622,344 bytes, 14,929 lines read in full**, across 30 visible batches. SHA-256, direct Git blob identity and `git hash-object --no-filters` match the assignment for every file. The source is a read-only tar snapshot, not a Git checkout; no local HEAD assertion.

`coverage.json` gives exact contiguous line ranges and visible batch numbers. `notes.json` contains an individual substantive note for every unique source. The empty `.gitkeep` has range `[0,0]` and no semantic payload. The explicitly generated `dist/generated.html` fixture was fully viewed for provenance/exclusion intent, not treated as authored implementation to copy.

**Upstream execution: NOT RUN.** No test, framework server, launcher, provider, model or cloud release was invoked. Local verification here only computed identities/counts, checked range coverage and parsed our report JSON. Test titles and source assertions below are specifications, never reported passing results.

## What the architecture actually provides

1. **Fixtures model adapter variation.** The assigned framework files exercise plain HTML, framework shells/mounts, CSS-in-JS/Vanilla Extract/UnoCSS/Tailwind modules, nested monorepo roots, hidden/modal content, repeated branches and dynamic Svelte collections. Their role is a controlled source input; a static fixture is not operational browser proof. The stateful expense fixture separates data bindings, list keys/links, mounts and count from the temporary preview shape.
2. **Protocol tests isolate the helper state machine.** `live-agent-target.test.mjs` uses a real-engine design with fake SSE overlay clients: authentication, action vocabulary, leases, stale holder/disconnect/reconnect, roll-call busy/no-match, resolution grace, target replay, duplicate fencing and CLI waits. Excellent temporal failure contracts, but the fake client can report DOM success without having a browser.
3. **Real-browser E2E design crosses source, UI and persistence.** `live-e2e.test.mjs` stages a synthetic repo, starts an engine/dev server, drives Playwright controls and checks actual computed styles, source scaffold/cleanup, DOM, app state and durable snapshots. Fake agent output is the default for deterministic adapter oracles. Provider-backed runs are separate and credential-sensitive. Retry/republish/orphan/foreign-project/missed-SSE tests are useful failure reproductions, not just happy-path screenshots.
4. **Creative decision UI is tested without pretending fake media is AI artwork.** `new-work-e2e.test.mjs` covers re-roll/steer/followup/comp-code choice, inspiration salience, text-only and broken-media fallback, zoom routing, dead-server and bounded heartbeat failures. Fake generation is explicitly deterministic and carries `SYNTHETIC`/`SYNTHETIC COMP`. These fixtures measure choice/provenance UX, not aesthetic superiority or sophisticated image generation.
5. **Behavior harness distinguishes protocol from quality.** It stages provider-neutral skill instructions and records tools, reads, writes, questions and outcomes. Unit tests use `MockLanguageModelV3`; provider workflow tests may make real calls when keys are available. Reference presence, denied reads, budgets, documentation boundaries and capture freshness are distinct contracts. The harness is explicitly not a host security sandbox.
6. **Distribution/release tests guard the delivered artifact.** YAML/frontmatter quoting, provider command paths, plugin relocation, root command bridges, shipped-agent names, known loader keys, executable package layout, hashes, signing privilege and release refusal-before-effects all have concrete assertions. Static manifests and dry-run output are not actual host installation, cloud signing or publication.

## Highest-value patterns for Prismora

| Decision | Pattern | Necessary adaptation |
|---|---|---|
| Adopt | Cross-source / computed DOM / durable state oracles | Assert the business outcome too; keep source hashes, artifact hashes and environment recorded. |
| Adopt | Isolated disposable fixture + browser context lifecycle | Explicit local-only origin boundary, source ownership and process-tree cleanup. |
| Adopt | Failed/denied operation remains observable | Never turn skip, checkpoint, output limit or step exhaustion into complete. |
| Adopt | Exact copy, typed data and coupled asset/count key checks | AST/contract validation where required; substring/regex is not general semantic proof. |
| Adopt | Source+style+asset capture freshness | Generalize dependency closure beyond standalone HTML, and preserve each capture instead of overwriting. |
| Adopt | Reference vs comp promise vs synthetic asset labels | Record actual provider/model reporting and usage rights; unknown identity remains unknown. |
| Adopt | Validate shipped package, not only authoring tree | Use verified Codex loader schema; missing subtree must fail the expected deliverable gate. |
| Adapt | Doc/prompt drift regex checks | Presence is an authoring invariant, not model adherence or successful invocation. |
| Adapt | Golden oracle + reviewed deltas | Separate compatibility from correctness and never autoapprove a changed golden. |
| Reject | Mandatory extra approval/question before every routine build | Respect direct user scope/authorization; ask only for material ambiguity or sensitive actions. |
| Reject | Popular font or familiar component = automatic slop | Assess contextual composition/content/contrast/hierarchy combinations and false positives. |
| Reject | Heavy provider/server harness transplanted into core | Prismora can use native Codex tools; optional benchmark harness is not its runtime. |

## Important inspection findings and limitations

### False coverage / weakened gates

- `live-e2e.test.mjs:118–120` makes an empty fixture matrix a successful no-op. A required Prismora coverage matrix should fail or report unavailable when empty.
- `live-e2e.test.mjs:746–750` converts **any caught core failure** into a skip when a fixture has `knownLimitation`; it does not match a bounded expected error signature. A new regression could disappear behind the documented limitation. Keep a scoped expected-failure matcher and report uncovered checks separately.
- Provider prerequisites differ: most engine/protocol groups skip without a binary, the main full E2E fails if a configured matrix cannot run, LLM replay requires explicit opt-in and keys, while the Svelte DeepSeek sweep throws without the key and forbids mock fallback. These are different evidence categories, not interchangeable pass results.
- `live-e2e.test.mjs:1826` manual auto mode falls back to fake if no key exists and can use a billed provider if a key exists. Running a generic test command in a credentialed environment therefore changes semantics/cost. Use explicit declared execution mode, never accidental capability discovery as consent.
- `skill-workflow/finish-handoff.test.mjs:57` seeds an assistant checkpoint claiming desktop/mobile/reviewer success as a **synthetic scenario premise**. This is honest in its documentation-only test scope, but must never be aggregated as observed browser/reviewer proof.

### Browser proof limits

- Real Playwright locator clicks coexist with DOM `.click()` via evaluation (`live-e2e.test.mjs:2293`; DeepSeek helpers at `467`, `484`, `495`, `509`). Direct dispatch is valid for a narrow clock/state-machine test, but does not establish hit-testing, reachability, obstruction, pointer or keyboard actionability.
- The main accept checks establish wrapper/source/DOM cleanup. Core fake mode checks computed weights before accept; generic post-accept DOM existence alone is not a complete visual persistence oracle. Several text helpers check `textContent`/substring, not necessarily visible content.
- `skill-workflow/browser.mjs:80–109` is a real desktop/mobile screenshot tool with optional one click and source freshness. It is not an arbitrary journey runner or complete form/reduced-motion/accessibility verifier. Context uses reduced motion only; normal-motion equivalence is not tested here.
- Missing asset/preview network requests are first-class in E2E, but console hygiene is fixture opt-in and benign-message regexes can hide unrelated messages. Require specific allowlists scoped to origin/resource/known framework warning.
- No assigned test establishes all-page/all-control keyboard accessibility, viewport320/390 robustness, performance budgets, business backend behavior or comparative taste superiority.

### Safety / evidence integrity

- `skill-behavior/harness.mjs:187` launches real `bash -lc`; its file tool canonical containment is useful (`safeResolve` at141), but **the shell is not constrained by that containment**. It can reach the host and login initialization. Secret suffix filtering is not a complete credential boundary.
- Workspace mutation snapshots ignore `.claude` and symlinks (`snapshotWorkspaceFiles` at60); a general shell could alter staged skill or escaped targets without these mutations appearing in project trace. Bash timeout kills the direct child, not necessarily descendants. Do not use this harness on untrusted generated commands outside disposable fixtures.
- Source capture hash (`skill-workflow/source-hash.mjs:11–15`) includes local HTML/CSS/JS/images/fonts but excludes hidden inputs, JSON, TSX, Svelte, Vue and symlinked dependencies. Useful for its stated text-only HTML fixture, insufficient for a general framework freshness certificate.
- Live failure/Svelte evidence writers copy raw HTML, sources, runtime session/status/storage and URLs; hash manifests and explicit truncation/redaction are absent. These are synthetic fixture artifacts here, not an acceptable default export of real authenticated portals.
- Model IDs in provider configuration are requested IDs, not independently observed returned model identity. Comments about economical/frontier tiers or cheaper-model floor failures are author statements, not findings verified by this audit. Dropping routinely failing lower tiers narrows benchmark coverage and may introduce survivorship bias.
- Template/package/SHA tests use fake binary buffers and local HTTP fixtures. SHA detects mismatch but is not authenticity when sidecar and binary share an attacker-controlled source. Signing/job trust is a separate contract.
- Claude loader and `require_escalated` guidance are host-specific. Porting them verbatim to Codex could violate current host permissions; the current host explicitly prohibits that escalation flag.

## Integrated critique / fix-or-kill

The useful alternative to copying this entire machinery is a lightweight native-tool Prismora loop: scoped brief, deliberate direction, implementation, actual user actions, source-bound capture and explicit outcome report. Adopt the strongest cross-layer checks and negative controls, but reject an all-purpose daemon/provider framework in the core unless a measured need justifies it.

A counterfactual failure is that Prismora becomes excellent at producing reassuring screenshots and passing fixture labels while real work remains broken. The mitigations are observable business assertions, actionability checks, explicit coverage/skips, current source/artifact identity and honest synthetic/remote boundaries. If the harness cannot distinguish **not run**, **mock**, **expected limitation**, **checkpoint** and **verified outcome**, its completion claim must be killed rather than polished.

This shard is a source audit, not a skill-on/off experiment and not a superiority certificate. File-level notes preserve concrete oracles and adaptation limits without converting source code into results.
