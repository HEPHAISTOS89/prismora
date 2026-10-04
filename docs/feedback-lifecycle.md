# Bounded source-feedback lifecycle

`runtime/feedback.mjs` stores lifecycle version 2 in the opt-in project's private `.prismora/feedback-state.json`. It records target paths, rule identities and hashes, never source snippets, secrets or a claim that a model understood the output.

## Finding states

- An observed candidate emitted once remains active: a repeated identical successful scan does not emit it again.
- A successful scan retires absent candidates only in lanes actually scanned. A clean original source-rule scan does not retire a previous native finding if the optional pinned native engine is unavailable.
- A corrected issue followed by an identical reintroduction emits again. Deduplication is not a permanent session blacklist.
- Failed, skipped, unsupported, escaping, deleted or budget-deferred targets do not prove resolution. Failed confined scans emit a generic unverified warning without raw exception contents.
- Existing version-1 state is conservatively migrated by re-emitting currently observed candidates once, rather than silently inheriting an ambiguous blacklist.
- Only emitted candidate hashes become `seen`; candidates beyond the eight-item report budget remain eligible for a later scan. Up to 100 target paths, 500 candidate metadata entries per target and 500 emitted hashes are retained. Candidates outside the metadata bound may be re-emitted conservatively; truncation never proves resolution. Source inspection remains three targets / 2 seconds, native per-target 750ms, source file at most 1MB. This is not exhaustive project coverage.
- Stop remains at most two blocking reports between post-edit events. A later PostToolUse starts a new bounded feedback opportunity. No automatic modification is performed.

## Selected model packets

Before a targeted edit, PreToolUse prefers a current prepared selection packet from `model-loop.mjs`; otherwise it assembles canonical targeted guidance. Stale or invalid selected packets are not emitted; a bounded explicit association warning precedes the current canonical guidance. Packet fingerprints retain the existing context-emission deduplication. The pending read is side-effect-free; only a packet eligible for actual hook payload emission commits delivery state, so deduplication cannot falsely mark a prepared packet emitted. Emission is not acknowledgement or model receipt; model-loop owns its explicit acknowledgement challenge and subsequent verification.

## Host boundaries

Generated Codex and Claude manifests now include `Stop`, using the existing supported provider envelope and five-second command timeout. Schema evidence: pinned Impeccable `e103efe779e2dd01274dabae83531fef00bf2563`, `scripts/lib/transformers/hooks.js`, reviewed in `docs/v03/audit/impeccable-delivery.md`; the installed Execution Integrity plugin's hooks also declare the same nested Stop schema. Manifest generation is not dispatch or model-receipt proof. Existing isolated native receipt evidence covers Codex Pre/Post only; this change alone does not establish native Stop receipt or any Claude invocation.

Cursor and GitHub manifests intentionally contain no Stop event. `hookCapabilities(provider)` exposes this limitation explicitly without inserting unknown metadata into host settings. Their post-edit schema adapters remain unproven against native hosts; callers must not defer essential feedback to an unsupported Stop path.

## Verification

`tests/v03/feedback-lifecycle.test.mjs` executes actual opt-in handler cycles on disposable synthetic projects: unchanged-repeat suppression, exact regression re-emission, target isolation, failed scans, deferred scans, native-unavailable lane preservation, conservative migration, Stop output, supported/unsupported manifest events, selected-packet emission bookkeeping and stale-selection fallback. These prove local behavior, not receipt by another process or model.
