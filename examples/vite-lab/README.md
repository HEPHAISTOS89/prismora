# Synthetic hydrated Vite fixtures

These are authored fixture inputs for `tests/framework/live-vite.test.mjs`, not deployed applications or Protly portals. Run `node --test tests/framework/live-vite.test.mjs` from the repository after installing its exact lockfile dependencies and the locally required Playwright browser. The helper creates a disposable copy, adds the real `runtime/framework-picker.mjs` as `src/picker.mjs`, and mounts existing local dependencies. Nothing is injected into an unknown app. Do not run the authored fixture directly without provisioning that explicit SDK import.

React, Vue and Svelte exercise independent interactive variants, cycling, discard, explicit guarded acceptance and same-document HMR. Vue requires the fixture's explicit polling/atomic watcher configuration for the observed state-preserving atomic source replacement. Svelte retains application-owned state in the unchanged reactive module; the `svelte-local-state` negative control records native component-local state reset instead of claiming universal preservation. Arbitrary application/store edits are not certified.

Browser requests are restricted to owned app/controller/current-preview origins and declared methods; websockets are restricted to those origins. Source/config code is trusted synthetic code executing in a local Node process with a minimal environment, **not an OS or Node network sandbox**. Tests verify cleanup before emitting positive artifacts.

Pinned Vite8 requires Node20.19+ or22.12+; this batch ran with Node25.2.1 on macOS ARM. Framework/version/platform combinations outside these explicit fixtures require their own validation.
