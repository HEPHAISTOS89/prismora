# Svelte component / manual-edit transaction shard

## Evidence boundary

Four assigned canonical files at manifest commit `e103efe779e2dd01274dabae83531fef00bf2563`: **267337 bytes, 7662 lines**. All source was displayed and read in 13 contiguous ranges. SHA-256, direct Git-blob hashes and `git hash-object` match all four assigned blobs; byte/line/range checks passed. Extracted tar snapshot is not a Git checkout, so commit provenance is the assignment plus exact blob identity, not an independently observed HEAD.

No upstream code, compiler, browser, agent API, server or tests executed. Two inline AST tests were read, not run. Other modules invoked by these sources (bridges, CSS reconciliation, copy-edit agent, postchecks, source verification, buffer and routes) are dependencies, **not verified here**. Findings below distinguish local observed control flow from inferred failure modes and caller-validation unknowns.

## Per-file reconstruction

### `crates/live/src/svelte_ast.rs` — 1669 lines

- **1–560:** JSON compiler AST, UTF-16 offsets and source slicing; identifier/pattern scopes, reserved prop naming, global allowlist. Free expressions become typed contract entries, mixed loop/outer expressions fail closed to source-preview. Each collections receive item/key metadata.
- **561–1120:** Each/if/key/snippet scope and attribute walking; handler/class probes. Components, await/render/script/head/window/body, spread/bind/use/animate/transition and dynamic style are deliberately unsupported. Slot analysis distinguishes flat fields from nested/call/lossy content.
- **1121–1669:** Nested unsupported hydration rejection, root probes, descending replacements, contract restoration through free identifiers, generated Svelte5 `$props` defaults (empty strings/false/arrays/no-op handlers), two string-output tests.

**Strength:** preserves live bindings rather than hardcoding DOM snapshot text; explicit capability rejection is more honest than pretending a browser snapshot can reconstruct application logic. UTF-16 alignment is necessary for a JS compiler/Rust boundary.

**Limits:** this is a deliberately constrained AST interpreter, not a full lexical binding or semantic-preservation engine. Function parameters are handled; general function-body local declarations, catch bindings and wider JS semantics are not modeled. Expression-only contract deduplication keeps the first kind/probe even if the same expression appears in different roles. Restoration inserts expression text without precedence parentheses or object-shorthand expansion. Malformed offsets are clamped and UTF-16 conversion is lossy. These are credible adaptation risks, not executed failures.

The generated no-op handlers and defaults preserve a *visual-preview interface*, not operational parity. Raw HTML/browser globals are not sandboxed by this analyzer.

### `crates/live/src/svelte_component.rs` — 1886 lines

- **1–630:** optional app compiler, variants and helper/probe files under `node_modules/.impeccable-live`; manifest v2, route CSS seed extraction, insert scaffold, direct/legacy session lookup, lexical source path restriction.
- **631–1260:** accept-time variant/parameter/scope CSS rewriting, raw CSS scanner; root attribute/class merge; structural reindent, remove/merge/lost selector accounting and params reading.
- **1261–1886:** restore contract, replace source line range, bake params/reconcile CSS, protect outside-use classes, prune unused selectors, refuse unexplained selector loss; then write source, remove session, run source verification. Insert path has fewer reconciliation guards. Compile checks, revision directories, cleanup sweeps and authoring contract.

**Strength:** real component variants preserve source bindings; CSS seeding and accept reconciliation aim to make the accepted file reflect the preview. Outside-use and lost-selector guards recognize shared blast radius. Authoring instructions constrain edits to variants, not the route during exploration.

**Observed gaps within this file:**

1. Replacement validates numeric line bounds but does not compare current selected text/hash with manifest `originalMarkup`. Stale source line replacement is possible absent an external guard.
2. Source write and session deletion occur **before** `verify_accepted_source`. Verification findings do not roll back the write here.
3. Final source compilation is not an explicit failure gate in this accept function. Compiler-based pruning closures translate compilation errors to `None`; no compiler means simpler string substitution.
4. `compile_check_variants` emits `{ok:true,checked:0}` for absent manifest/compiler/directory. “Unchecked” must not become “compiled successfully” in Prismora.
5. Source containment is lexical; session ID/component directory/variant-number/params paths trust upstream callers. Symlink safety and caller validation are unknown, not established safe or globally exploitable.
6. Scaffold helper/directory/manifest/variant write errors are frequently discarded while returning a session object. Revision snapshots copy and remove old directories before manifest persistence completes.

Regex extraction handles a limited script/style/root-attribute grammar; class union can retain contradictory old classes. Selector token presence and selector-set survival do not establish cascade/value or functional fidelity. Scope stripping can broaden effects. The insert path's “visible content” is a source heuristic, not browser paint proof.

### `crates/live/src/manual_edits/apply.rs` — 1834 lines

- **1–615:** chat-routed evidence/event payload, default hard150s/soft120s deadlines, three-op chunks clamped1–20, compact text/nearby/candidate limits and reply-command contract. Leasing an event explicitly is not applying source edits.
- **616–1230:** structured result shape/status/membership checks, per-op chunk split/metadata, candidate snapshots, rollback helper and persistent transaction before-content via temp+rename.
- **1231–1834:** pending-entry transaction rollback, shared-state dispatch/channel, hard-timeout tombstones, sequential chunk aggregation and error abort, resolve/prune evidence cleanup, late-reply rollback, cancellation and activity recording.

**Strength:** workflow separates staging, dispatch, reported completion and transaction commit; bounded chunk work, per-entry aggregation, explicit failure states and timeout tombstones address agent latency and partial progress.

**Boundaries:** result validation is not source verification. It checks arrays/status/known IDs, but not complete disjoint coverage, duplicate reports or actual effects; single-chunk done can report only a subset. The later commit verifier compensates for several cases. Full source before-content and original/new DOM text/page URLs are not redacted here; compaction is not privacy protection.

Local rollback snapshots lossily decode bytes; unreadable candidates are skipped. New files reported later lack baseline snapshots. Restores blindly rewrite whole files; no expected-current hash/CAS protects concurrent edits. Transaction persistence errors are discarded; rollback clears the transaction even when individual restores fail. Hard timeout tombstones without immediate restore here; late-reply recovery depends on retained bounded state. Evidence files are removed on resolution/cancellation/timeout, so this is operational staging rather than an immutable proof archive.

### `crates/live/src/manual_edits/commit.rs` — 2273 lines

- **1–570:** provider/callback orchestration, result/failure helpers, repair limit3 clamped1–10, lexical path normalization/generated-file exclusion, plausible source hints.
- **571–1140:** source verification via exact/nearby lines and whitespace windows, tag/ID/class locators, coupled object-key checks, any-passing target rule, failed-entry leakage detection against snapshot.
- **1141–1710:** verified-only pending-buffer clear, scoped before/after file accounting, tree fallback (depth10/extensions/skipdirs/canonical dedup), rollback/no-snapshot handling, bounded repair invoking source verification and delegated postchecks.
- **1711–2273:** exhausted repair needs human decision; strict buffer/count/snapshot/apply flow; conflicting applied/failed IDs, unreported changes, missing IDs/files, verified operations, omitted entries, leaked failed effects, postchecks and only-verified clear.

**Strength:** does not simply believe an agent's “done”. It rereads source, checks affected reporting and failed-entry leakage, preserves pending unverified entries, retries boundedly and distinguishes “needs decision” from success. This qualifies as a stronger gate than apply's schema validation.

**Limits:** source verification remains approximate. A matching substring at any plausible location/window can pass without proving the intended element changed; preexisting text or comments can satisfy it. Deletion means original text absent—even an empty/out-of-range stale line can satisfy it. The coupled-key heuristic may require a UI-label string's object key to change without proving all consumers, and a nearby new key is enough for its local check. These are not browser/functionality proofs.

Unreported-change detection is scoped to candidate/reported files, not every mutation; tree fallback is depth/extension-limited. Canonical paths are used for deduplication, not a demonstrated realpath containment policy. Whole-file blind rollback risks concurrent-edit loss; unknown snapshot files produce explicit failures. Repair retries do not visibly rerun all initial conflict/unreported/leakage gates on each attempt. Buffer persistence errors are discarded while reporting a computed clear count. Postchecks are delegated and their actual capabilities are outside this shard.

## System view: what should transfer to Prismora

Two pipelines coexist:

`selected source → AST capability check → binding contract → component variants → browser preview → accept restoration/CSS reconciliation → source write/verification`

`staged copy changes → bounded apply event → structured reply → reread source/effects → postchecks/repair → clear only verified entries or preserve needs-decision state`

That separation is powerful. The second pipeline's commit boundary is **not** the same as an agent reply, a preview screenshot, source parse or compile success. Neither pipeline proves a real user journey merely because source contains new text.

| Decision | Mechanism | Prismora interpretation |
|---|---|---|
| Adopt | Explicit supported/unsupported capability and fallback | Report limitations; avoid fabricated execution or guessed application state. |
| Adopt | Binding/content source-of-truth preservation | Keep backend/data expressions and business meaning; do not paste snapshot text as real data. |
| Adopt | Reported vs inspected vs verified vs committed states | Evidence output should distinguish actual tool execution and observable results from model summaries. |
| Adapt | Small variants/reversible exploration | Use existing user stack/local branch and minimal patches, not an injected custom runtime by default. |
| Adapt | Source/CSS blast-radius guards | Inspect outside consumers, selectors, tokens and state; selector presence alone is insufficient. |
| Adapt | Stale source and concurrent edit ownership | Use source hashes/expected baseline, reject drift, write safely and refuse blind rollback of unknown work. |
| Adapt | Bounded repair + needs-decision | Stop unverifiable loops honestly; preserve recoverable artifacts and explicit residuals. |
| Adapt | Timeout/late result identity | Correlate action/run ID, current generation, source/environment; don't accept late result as current proof. |
| Reject | Missing compiler returns verified-looking success | Use unavailable/unchecked with checked-count and coverage boundary. |
| Reject | Full AST hydration/helper/backend wholesale import | Disproportionate for Prismora's skills + lightweight local probes; it adds framework-specific maintenance and privilege surface. |
| Reject | Schema or substring alone as execution proof | Require observable journey result, real tool artifacts and verified source identity. |
| Reject | Blind rollback and ignored durable writes | Protect shared edits and retain failed-recovery evidence. |
| Reject | Preview = real operation | No-op event callbacks, empty defaults and cloned content cannot validate live actions. |

## Integrated failure-first critique

**Counterfactual 1:** a good-looking Svelte variant has default empty collections and no-op handlers. Accept restores expressions and CSS, but a stale manifest replaces the wrong source region. Compilation or substring presence might look green while interaction is broken. Fix with baseline identity, AST/source semantic validation and actual journey—not more style scoring.

**Counterfactual 2:** timed-out agent A keeps editing while transaction B starts. Late A's rollback writes an old full-file snapshot over B/user edits. Fix with cancellation/lease ownership and expected-current CAS; reject rollback when ownership changed. A tombstone alone cannot cancel an agent's filesystem writes.

**Counterfactual 3:** “done” contains new text already present elsewhere, and deletion checks inspect an empty stale line. Local approximate verification can mark an entry verified without the intended DOM effect. Fix with explicit stable target/delta and browser observable outcome.

**Counterfactual 4:** durable evidence write fails but the controller returns a valid-looking transaction; cleanup runs and removes recovery. Fix with checked atomic persistence before mutation, retain failed-recovery record and show a blocker rather than pretend recoverability.

These are meaningful risks inferred from observed local implementations, not executed exploit reports. External routes/bridges could mitigate some; central audit should preserve that qualification. Prismora should extract the disciplined state/evidence concepts and *not* inherit the full server/runtime complexity or unsupported guarantees.

## Verification performed

- Four exact assigned files completely read.
- Counts:4 /267337 bytes /7662 lines.
- Every canonical Git blob matches both direct calculation and `git hash-object`.
- SHA-256 per source and full contiguous ranges recorded.
- Four JSON notes individually authored, parsed and matched to assignment.
- **Upstream runtime/tests/compile/browser: NOT RUN.**
