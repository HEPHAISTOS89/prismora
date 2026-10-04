# Installed runtime: ownership, dependencies and context

Project installation has two deliberately distinct owned copies:

- `.agents/skills/prismora*/`: host skill discovery.
- `.prismora/resources/skills/prismora*/`: the runtime-local reference corpus.

The installed CLI resolves its corpus relative to its own runtime modules. It must
not depend on the original development checkout or a host plugin cache. Both
copies are tracked by the install manifest; an edited or pre-existing unowned file
blocks update/uninstall instead of being overwritten. Updating a previous manifest
adds the missing corpus only when no unowned destination conflicts exist. Uninstall
preserves project documents, models, unrelated plugins and unowned files.

## Explicit prerequisites

The project-local Node resource installation does **not** install Node packages, a browser, hooks or a
model. Provision the pinned dependencies from the installed `package.json` through
your explicitly authorized dependency-management workflow. Do not treat resource
presence as a working runtime. Test dependency mounts are explicit, disposable
fixtures, not installer behavior. No global auth or plugin cache is changed.

`doctor` reports `installed` separately from `capabilities`:

- owned file hashes: current/missing/edited/invalid;
- supported Node version and CLI presence;
- readable runtime corpus index and every indexed policy;
- resolution of declared runtime dependencies, without importing them;
- separate `context_runtime` (Node built-ins only) and `runtime` readiness
  (`scope: all-declared-dependencies`), with `execution: not-attempted`.

Resolution is not an actual invocation, version attestation, browser launch or
model receipt. CLI help, installation management, doctor, context and guidance
bootstrap without third-party packages. Parsed framework and browser commands
load their dependencies only when requested; missing parser/browser packages are
not a blocker for core context delivery. Browser/native model access remains
unknown until exercised separately.

## Operation-specific context

Every advertised mode in `modes.json` can assemble context. All include access,
integrity and truth constraints. Typography selects type, copy and responsive
policies; layout selects composition, structure and responsive policies; verify
selects engineering, behavior and responsive policies; resume selects workflow
policies plus canonical project stores and product/design documents. Resume does
not silently broaden into redesign. Source predicates still require contextual
judgment; candidate rules and pending pages are explicit, not proof of application.

## Regression evidence

`tests/v02/install-context.test.mjs` invokes the actual copied CLI in a synthetic
project, both without packages for core bootstrap and with an explicit temporary
dependency mount for the full prerequisite check. It compares source/installed
context and guidance for all 14 modes, tests capability degradation, and exercises
old-manifest migration, unowned/edited conflicts and safe uninstall. These tests do
not attest receipt by a model, actual browser behavior or activation of hooks.

## Complete Codex installation
The separate `python3 scripts/install_codex.py` pathway automatically provisions production Node dependencies, Playwright Chromium, the pinned native detector and the bundled WASM detector. It executes browser/native/WASM smoke checks before reporting success. This does not install a browser extension, native Codex tool integration, model rights or global hooks. See [installation](INSTALL.md). Project-local resource copies are not an alternative complete host installation.
