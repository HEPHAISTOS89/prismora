# Selected context and repair loop

This is an explicit local, synthetic framework integration. It keeps Prismora's
canonical PRODUCT/DESIGN/config/model data, atomic corpus and existing compiler
acceptance guards. It does not invoke a model or install global hooks.

## Connected path

1. Framework controller selection resolves a unique parsed owner and current
   source hash. It prepares a bounded packet with element ID, document revision,
   selection epoch, canonical associations (unknown/ambiguous stay explicit),
   relevant context, source diagnostics and coverage/deferred rules.
2. Trusted controller displays the packet, not the application frame. Source
   write capability and acknowledgement challenge never enter app SDK messages.
3. Opt-in project PreToolUse prefers the current selected packet for that exact
   target. It marks emission only when the packet is eligible for output. Stale
   associations produce an explicit notice and current canonical fallback.
4. A caller can echo packet ID, fingerprint, nonce and the actual emitted
   session/provider via `model-ack --file JSON`. This is explicitly
   **caller-acknowledged-not-independently-proven**, not comprehension. The host
   probe separately observes an actual model response containing identifiers it
   was not given in the prompt.
5. Existing explicit variant acceptance verifies source and target rendering.
   Alternatively, after an agent edits the source, **Verify model repair** maps
   the same unique source owner, gets the current SDK render witness, rechecks
   source/authority hashes and reruns source diagnostics. New technical candidates,
   unresolved originals, incomparable native lanes or deferred original candidates
   prevent the scoped verified status. It does not authorize an edit.

## Commands

From the actual package/resource root:

- `node bin/prismora.mjs model-prepare --project PROJECT --id ELEMENT_ID`
- `node bin/prismora.mjs model-status --project PROJECT --id PACKET_ID`
- `node bin/prismora.mjs model-ack --project PROJECT --file ACK.json`

ACK.json contains `id`, `fingerprint`, `nonce`, `session`, `provider`. Only a
matching previously emitted session/challenge is accepted. An acknowledgement
may arrive after a patch: it records reading the **original** packet and marks
its freshness stale; it never reauthorizes stale context.

The pending index holds the latest selection only. Packets are owner-local under
`.prismora/model-loop`, bounded and written under a cooperative lock. Identical
preparation reuses an immutable packet/challenge rather than losing receipts.
No automatic network upload, clipboard copy, token collection or model request.

## Proof boundaries

- A file, a hook output and a caller acknowledgement are three distinct states.
- Source diagnostics concern the target file, not proven selected-element scope.
- `source-candidates-resolved-and-render-observed` means only that original emitted
  candidates cleared, no current technical candidates were found, and the trusted
  controller observed its bounded target text/class/tag witness. Not full CSS,
  finance, auth, accessibility, aesthetic or journey approval.
- Actual Codex receipt/source repair and real browser repair/journeys are exercised
  separately; this does not claim one model-controlled browser run or other hosts.
- Existing Next App Router webpack / Vite fixtures are the supported test surface,
  not arbitrary authenticated applications. Source edits outside acceptance are
  not guaranteed to preserve handlers; exercise affected journeys separately.
- Legacy surfaces.json is retained on disk but excluded as authoritative guidance;
  canonical explicit associations remain the only role/surface projection.

Tests: tests/v03/model-loop.test.mjs, tests/framework/model-loop-browser.test.mjs.
Optional real-host test: tests/v03/host-model-loop.py requires explicit
`--authorize-model-test --out FILE`, uses normal quota and process-only trust for
three reviewed project-local hooks. It does not persist host trust/config changes.
