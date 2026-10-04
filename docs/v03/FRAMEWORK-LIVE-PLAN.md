# Hydrated framework live loop — implementation contract

Status: **implemented for explicitly declared synthetic Next App Router webpack and Vite React/Vue/Svelte fixtures; evidence in VERIFICATION.md. General app integration remains unproven.** Scope: isolated local synthetic React, Next.js, Vue and Svelte applications. No Production, installed-plugin replacement, global hook or user-profile extension activation. Existing source: `runtime/live.mjs`, `framework.mjs`, `component-frameworks.mjs`, `framework-owner.mjs`, `paths.mjs`, `scripts/browser/run.mjs`, Next laboratory and framework tests. Implementation language remains Node/browser JS plus the existing compiler adapters; Rust is not required for this control-plane gap.

## Decision and alternatives

**Observed:** the current live picker renders static HTML in `srcdoc` with scripts disabled; therefore it cannot prove hydrated application behavior. JSX/Vue/Svelte adapters already validate narrow source edits and refuse unsafe ownership. The owner resolver optionally observes an ID in a separate initial-state browser, but it disables all WebSockets and cannot represent the user's current application state. Next tests separately exercise real Fast Refresh; source adapters are not yet an integrated live editor.

**Inferred:** use an explicitly opt-in in-app SDK for selection and a separate trusted local controller for source decisions. The SDK observes the actual hydrated document and does not mutate application controls. Keep variant previews immutable with respect to the original project by rendering isolated variant copies as real apps. Commit only through the controller's explicit accept action and existing hash/lock APIs.

| Alternative | Consequence | Decision |
|---|---|---|
| Opt-in app SDK + trusted local controller + isolated real preview copies | Cross-framework picker without private internals; CSP/HMR remain native; app integration and isolated launch contract required | **Choose for supported fixtures.** One DOM bridge, existing compiler adapters, no universal framework engine. |
| Browser-only controller injecting scripts or directly replacing innerHTML | CSP/Trusted Types friction; lost handlers/state; framework reconciliation/hydration mismatch; browser access becomes mandatory | Do not use as default. Extension may be an explicit optional transport, never a CSP bypass. |
| Rewrite original source for every candidate, then restore on discard | User edits/state can be lost; original disk is mutated before acceptance | Reject. A backup does not make preview mutation immutable. |
| DOM-only class/text overlay | Can be useful visibly labeled visual sketch, but reconciliation and dynamic text invalidate parity | Optional later sketch mode only; not the promised compiler-backed hydrated variant. |
| Full forked Rust/backend/editor architecture | Maintenance before validated integration; does not fix receipt/source ownership alone | Not justified. Reuse reviewed upstream mechanisms selectively. |

**Strongest signal:** actual compiler ranges plus whole-file hashes already support conservative acceptance; the missing mechanism is a rendered session bridge and non-destructive preview lifecycle. **Weakest assumption:** arbitrary applications can be duplicated while retaining equivalent state/services. They cannot without explicit fixture/state adapters. **Unknown:** behavior on general authenticated applications, arbitrary runtime IDs, private framework owner internals, Turbopack/Pages Router and unregistered launch configurations. Successful tests on declared fixtures change support status only for those configurations.

## Minimum shipping slice

One session process, one controller UI, one framework-agnostic SDK, bounded isolated preview workspaces, and thin declared dev-server adapters. No database, LLM service, global install or auto-downloaded dependencies. Use a React fixture, existing Next App Router/webpack fixture, and synthetic Vue/Svelte dev fixtures. Reuse source adapters and ownership errors; do not introduce another acceptance parser.

Proposed modules (names are implementation-sized suggestions, not existing claims):
- `runtime/framework-live.mjs`: loopback controller/API, session/state, lifecycle, capability checks, acceptance dispatch.
- `runtime/framework-live-client.mjs`: controller UI behavior and typed postMessage protocol.
- `runtime/framework-live-sdk.mjs`: opt-in DOM selection/selection receipts; framework-independent, no source-write credentials.
- `runtime/framework-preview.mjs`: authored source snapshot, safe variant projection, pinned declared process launch and cleanup.
- `runtime/framework-live/adapters/{react,next,vue,svelte}.mjs`: entry/lifecycle and declared launch commands only; share the SDK/preview/acceptance logic.
- `tests/framework/live-{react,next,vue,svelte}.test.mjs`: real hydrated journeys and failure/recovery; plus shared protocol/process tests.

## Explicit opt-in and application integration

A session requires real project path, credential-free local URL, declared `local-fixture`/`local-mock` boundary, supported framework/dev command, allowlisted assets/mock services, SDK entry association and isolated-preview recipe. Localhost and a config label alone do not prove isolation: inspect the launcher/server/mock configuration before execution. Refuse unknown production/auth/billing dependencies.

SDK is imported as a normal same-origin module in the app's existing client lifecycle:
- React: existing client entry/effect with cleanup.
- Next App Router: a tiny opt-in client leaf mounted by the fixture layout; do **not** convert server pages/layouts wholesale to client components. SSR source remains server source; SDK attaches after client readiness.
- Vue: existing mounted/unmounted hook.
- Svelte: `onMount` return cleanup.

The SDK runs only with explicit local session configuration and records its own cleanup. If a consumer is not opted in, controller reports **bridge unavailable** rather than injecting into the page or editing unrelated entrypoints. A separate explicit enable command may provision a tiny fixture entry patch transactionally: created paths/backups/source hashes recorded, conflicts refused, never overwrite user config, uninstall only unchanged task-owned instrumentation. Build a first shipping fixture with the SDK already imported rather than inferring how arbitrary apps bootstrap.

Do not change application CSP, disable Trusted Types, add unsafe-eval/unsafe-inline to the app, intercept application fetches, replace React/Vue/Svelte roots or disable framework HMR. Controller CSP may explicitly allow only registered app/preview frame origins. If application `frame-ancestors` prevents embedding, open the real application as a paired separate window; do not loosen its policy. The SDK speaks through exact-origin `postMessage` to the registered parent/opener. No new cross-origin fetch permission is required in application `connect-src`.

## State and protocol contract

Session state is `idle → connected → picking → selected → proposing → previewing → accepting → accepted-awaiting-render → observed-render` with `discarded`, `stale`, `preview-failed`, `disconnected` and `closed` recovery branches. Source-write success is distinct from successful application render or functional verification. Every transition has a monotonic sequence and session revision; a stale message is not accepted.

Controller retains private 256-bit source-write capability in project-local mode-0600 session state and its own origin. The application SDK receives only a selection capability/session nonce and **cannot propose or accept source edits**. Browser-visible capability is not protection against a same-user hostile local process; state files and local controller are trusted within this limited boundary.

Messages are versioned, schema-validated, size-bounded and allowlisted; never arbitrary JS evaluation or source file paths supplied by the app:

| Message | Direction | Required facts / effect |
|---|---|---|
| `hello` / `ready` | controller ↔ SDK | protocol, session, nonce, exact origin/source window, route revision, bridge ready after hydration/mount |
| `pick-mode` | controller → SDK | enable/disable; Escape exits; normal mode does not cancel application events |
| `selected` | SDK → controller | literal ID, count in the actual current document, route path without query/hash, selection/route revision, bounded rectangle, visibility/focus facts; no text/form value/storage payload |
| `revalidate` / `selection-current` | controller ↔ SDK | repeat actual unique ID count, route/DOM revision and visibility immediately before preview/accept; exact current window required |
| `preview-status` | preview SDK → controller | variant ID, ready/error/disconnected, actual rendered uniqueness, revision; no original source permissions |
| `render-check` / `render-current` | controller ↔ original SDK | accepted revision, unique ID, actual readiness/errors; does not alone prove the business journey |
| `close` | controller → SDK | remove listeners/highlight/pick mode and clear transient selection data |

Check `event.origin` AND `event.source` against registered windows, plus session/nonce/version/sequence. Never use `'*'` targetOrigin. A route navigation or HMR remount invalidates the previous handshake/selection until a fresh SDK receipt. Keep capabilities out of URLs, referrers, logs, screenshots and app messages. Controller serves CORP same-origin, no CORS wildcard, no-store/nosniff, exact Host/origin and bounded content types. Unknown commands/origins fail closed.

Controller endpoints are local-only:
- `POST /api/session/state`: source-write capability; returns sanitized status, no token.
- `POST /api/selection`: controller-mediated validated SDK receipt, resolves source.
- `POST /api/variants`: agent/controller capability; 2–6 declared markup variants, selection revision and expected source hash.
- `POST /api/preview`: select next/previous variant; original project unchanged.
- `POST /api/discard`: close task-owned preview processes/workspaces, no original edits.
- `POST /api/accept`: trusted controller UI action, variant ID, current selection revision, expected hash and one-use approval nonce. App-origin requests are refused.
- `POST /api/close`: teardown only this session's resources; no unknown PID/lock deletion.

A controller button click plus the scoped trusted channel is the authorization design; the server cannot cryptographically prove a browser DOM event was human. Do not claim otherwise. CLI acceptance requires separately explicit declared authorization, not merely an agent receiving `selected`.

## Actual selection and source association

Normal app interaction remains untouched. Pick mode is an explicit temporary interaction: capture the intended selection click, prevent that one application action, identify the closest eligible literal ID, and return to normal mode. Do not block keyboard/form behavior globally. Keyboard picker uses a small SDK overlay and a reachable explicit select action/Escape; normal Tab order must be restored on exit. Highlight uses a pointer-events-none overlay with a scoped stylesheet, not invented attributes on financial controls. Handle scrolling/resizing and mount/unmount cleanup; never continuously rescan all controls.

Selection binds four distinct facts:
1. SDK receipt from the user's **current hydrated document**, including ID count exactly one and route/selection revision.
2. Complete bounded authored inventory; truncation remains unknown.
3. One compiler-backed candidate, no unresolved parser/dynamic ownership errors in inspected scope. Reuse `PRISMORA_ID_ABSENT` vs `PRISMORA_ID_AMBIGUOUS`; do not swallow invalid syntax.
4. Whole-file hash/range plus SDK revalidation immediately before acceptance.

Current `frameworkOwner({url})` launches a separate initial read-only page and blocks HMR. Add a resolver-only pathway accepting an authenticated SDK rendered receipt rather than using that separate page as current-session evidence. This is a declared literal-source/observed-node association, **not** a reconstruction of framework internal ownership. ID absent/duplicated, dynamic IDs/spreads/raw HTML, repeated components/loops, portals/shadow/frame boundary or route drift => clear unknown, no first-match write. Cross-file ownership remains bounded by complete inventory and compiler status; never guess from CSS classes.

## Immutable real variant previews

Do not write original source or mutate its live DOM to preview candidates.

For each approved candidate, construct an immutable preview descriptor: original inventory hashes, selected compiler range/hash, variant content/hash, framework/launcher revision, synthetic fixture/mock configuration and explicit independent-state policy. Store under ignored private `.prismora/framework-live/<session>/previews/<variant>/` with a manifest of task-owned paths/PIDs/ports.

Copy only declared authored source and required local assets from the validated synthetic fixture; exclude `.env*`, credentials, `.git`, `.next`/dist/build, auth storage, internal state and unrelated evidence. Use preinstalled dependencies from an explicitly declared trusted local dependency root; no implicit npm install, arbitrary shell string, external download or global cache mutation. Inspect/pin the executable dev-server entrypoint and allowed arguments; minimal environment allowlist, no inherited credentials. The server-side fixture/mock boundary must be established separately: browser request filtering cannot prevent server code reaching Production.

Apply the exact proposed source projection **only to the private copy**, reusing the same compiler/structural validator that acceptance uses. Launch a real application on a allocated loopback port, bounded startup time/process output; retain errors redacted. The preview runs its real handlers/forms/navigation and native HMR. Keep at most two preview servers active, bounded file/byte count and disk footprint; no unbounded worktree/worker pool. Reuse one validated snapshot where possible, but never share mutable source between displayed variants.

Variants use explicitly independent synthetic app state by default. The original app keeps its current state while previews are opened/cycled/discarded. Do not silently serialize React state, form values, cookies or storage across origins. Optional explicit fixture state adapter may reproduce a declared synthetic state for comparison; unsupported state transfer remains labeled independent/reset. This limitation is essential, not permission to call a screenshot a functional preview.

Controls show variant index, source/preview revision and independent-state label; ready/error/loading feedback is real. A failed compile/startup cannot replace the previous ready preview silently. Discard stops only manifest-owned processes, retains failure evidence where required, clears selection proposals and verifies original source hash unchanged. Unexpected PID/lock ownership requires recovery, not auto-kill/delete.

## Accept, HMR and recovery

Before acceptance: selected source still same whole-file hash, original SDK current-route unique receipt, candidate compiler validation, approved intent scope, and preview descriptor unchanged. Acquire the existing canonical per-target cooperative lock. Dispatch to `acceptJSXVariant` or `acceptComponentVariant` once; retain backup/receipt and final hash check. Class/text edits can change meaning/accessibility even when handlers are preserved: they still require product-specific visual/function review. No financial-copy correctness claim follows from an AST signature.

After source acceptance, leave the original dev server to update through its native framework pipeline. Do not reload to hide a Fast Refresh state-loss failure. Controller shows `accepted-awaiting-render` until a fresh SDK handshake/revalidation; then `render-observed`, not `journey-passed`. Perform the affected action and error/recovery independently. Next client Fast Refresh should preserve live client count/form state for compatible edits; Next server component update should render through the existing server/client boundary. Vue/Svelte/React HMR behavior must be tested separately, not inferred from Next.

On compile/HMR error: show explicit accepted-source-but-render-failed state, retained backup and recovery choices. Do not automatically overwrite source to “rollback” if another edit occurred. Explicit rollback uses current accepted hash plus lock and validates backup; source drift blocks recovery write. A disconnect closes previews safely while preserving accepted user source.

## Browser boundary and evidence

Fixture journey tests retain same-origin HTTP restrictions, service-worker denial, popup/download controls and declared mock-service origins. HMR is an explicit supported exception, not “allow every WebSocket on localhost”: Next uses the existing tested `/_next/hmr` rule; React/Vue/Svelte Vite-style dev sockets need observed launcher-specific endpoints/protocol/token handling and bounded matching. Tokens are not recorded. Unknown socket formats make HMR validation blocked, not a reason to disable HMR or allow all network channels.

For actual authenticated/user apps the present isolated-fixture scope is insufficient; SDK transport does not authorize production access. No universal safe-crawl claim, no host security weakening. Pairing a local UI proves only that UI bridge; the server boundary and post-write function need their own evidence.

## Required tests before declaring this capability integrated

For **each** supported framework/version/launcher:
- Browser opens the real hydrated app, fills synthetic form, exercises validation/error/retry and navigation before selection; normal functions remain active.
- Explicit picker selects current unique ID; controller exposes compiler file/range/hash, not a guessed owner; Escape and keyboard selection restore normal focus/actions.
- Two compiler-valid variants preview as real hydrated apps; their controls work. Original source hash and live app count/form state remain unchanged through propose/cycle/discard.
- Trusted controller accept writes exactly selected source variant; original handlers/routes/scripts/styles/siblings preserved. HMR updates actual original render without hiding state loss; relevant action/recovery remains functional.
- Concurrent source edit, duplicate runtime ID, ambiguous compiler candidate, invalid source, route change, stale nonce/hash/sequence, unsupported dynamic ownership, wrong origin/window and app-origin accept are refused without source writes.
- Preview compile/startup failure, timeout, disconnect, repeated requests, rapid cycle/discard and unknown process ownership produce useful recoverable states; cleanup contains no leaked PID/socket/task-owned working tree.
- Mobile dense/form-error state and keyboard flow; SDK listener cleanup and reduced-motion/static highlighting; application CSP/headers unchanged, no hydration/runtime errors introduced.
- Evidence binds source/compiler/SDK/controller/framework/launch revisions, exact viewport/state, semantic actions and resulting source/render. Redacted receipts/screenshots only; no credentials or arbitrary application DOM dump.

Acceptance is complete only when those actual rendered journeys pass and affected technical/packaging checks pass. Existing Next Fast Refresh or compiler tests cannot substitute for the integrated picker/preview/accept loop. Main merge, remote push, registry publish and installed-plugin activation are separate operations.

## Implemented Vite slice and preserved boundaries

Preview uses the existing bounded copy/launch/close factory with pinned Vite8, explicit index/config/source files and preinstalled dependencyRoot. Framework plugins remain normal project imports; SDK is mounted by each application entry, not injected across CSP. JSX and Vue/Svelte source adapters share the controller protocol, locks and protected-source validation. Vue/Svelte validation has a non-writing proposal path. Full static native subtree class lists plus tag/text bind render witnesses; dynamic classes/children fail closed. This is not a computed-style or aesthetic certificate; the class-only browser journey separately observes actual computed padding.

Vite generated cache names `.vite`/`.vite-cache` are excluded from authored inventory, preserving incomplete-inventory refusal for real authored overflow. Vue fixture uses explicit polling/atomic watcher settings because an actual experiment showed template-only in-place editing retained state while atomic replacement through the default macOS watcher reset it. Writer safety is not weakened to force HMR. Svelte5 local-state HMR reset is independently exercised as a limitation; the supported fixture retains application-owned reactive state in an unchanged `.svelte.js` module. No arbitrary form/state serialization or transmission to SDK/model is implemented.

Actual checks cover the three hydrated variants/discard/accept/form/error/keyboard/390px journeys, same-document identity and count/name preservation under those declared policies. Do not generalize to arbitrary local state, changed store modules, other plugin versions, Turbopack or authenticated services.
