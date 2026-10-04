# Installation and invocation
Python runtime requires 3.11+; optional browser runner uses Node and installed Playwright/Chrome. Native Codex tools may avoid Node entirely for actual design work.

## Project-local skill install
Run `python3.13 scripts/prismora.py install --target /absolute/project/.agents/skills` after reading `--help`. Installer copies every canonical skill folder and refuses conflicts rather than overwriting unrelated skills. This skills-only path does not install the optional root-level CLI/browser scripts: keep the source repository for those, or install the complete plugin resource package. Restart/reload the host if new skills are not discovered. For the installed plugin, observed host names are `prismora:prismora` and `prismora:prismora-<module>`: use `$prismora:prismora audit target` or the picker. Direct project-local skill copies keep the unprefixed `$prismora` name. `/prismora` is the design language shorthand, not a claimed Codex custom slash registration.

## Codex plugin
Run `python3 scripts/install_codex.py` from an authorized clean clone. Python 3.11+, Node 20+, npm and current Codex plugin CLI are required. The script builds a sanitized stable `dist/prismora-codex-VERSION` marketplace, installs via the official CLI, verifies every owned cached file, and provisions locked production Node dependencies with lifecycle scripts disabled. It leaves other marketplaces/plugins alone. `--skills-only` deliberately skips runtime dependencies. Never use an edited same-version payload: bump the version instead.

After pulling updates, repeat the command; keep the clone in place because it owns the registered local marketplace. If prerequisites are missing, installation stops before registration changes. A failed marketplace replacement restores its former source. If dependencies fail (offline/network/registry), the script exits nonzero with “Installation incomplete”; the plugin may already be registered. Fix the cause and rerun. No success is claimed for that partial state.

Reload Codex or start a new chat, then check the picker for `prismora:prismora`. `codex plugin list --marketplace prismora-private --json` verifies registry state, not model receipt. Native browser/image/model availability remains host-dependent. The optional extension and native engine require separate explicit setup; global hooks are never enabled by this installer. Only the main skill permits implicit invocation; specialists are explicit. Avoid duplicate project-local/global copies.

No hooks are installed by Prismora 0.2. Existing Execution Integrity/Adaptive Orchestrator remain separate and authoritative for their domains; Prismora never clears their state or creates a duplicate stop gate. No keys needed for native built-in image generation. Native tool availability and backend identity are separate from skill installation.

## Sanitized resource payload
Build a package with `python3.13 scripts/prismora.py package --out /absolute/output/prismora.zip`. Extract this original package to a stable folder and register **that folder** as the local marketplace source, not a working checkout containing audit evidence, dependency caches or Git internals. The package includes the skills, optional runtime, examples and original asset; it intentionally excludes research, browser receipts, dependency folders and Git internals. Only change Prismora's own marketplace entry; preserve other installed plugins. A new immutable plugin version requires installation and host discovery checks again.

## Evidence levels
Files copied/configured ≠ host detected ≠ picker visible ≠ skill invoked ≠ browser/image executed. Record each observed level. A host restart/trust prompt cannot be silently claimed completed. Use `evidence/v02/installation` for current0.2 results; `evidence/installation` is historical.

## Host overload and portable fallback
Many installed skills can exceed Codex's model-visible skill-description budget. A successful `skills/list` does not prove the model received that list. Check actual invocation errors. Prefer a bounded project-local installation or explicit path to the main module for a test; do not globally disable unrelated user plugins. This project's default CLI model was rejected by the server during the first forward attempt; no model execution was claimed from that failed turn. See actual installation evidence for subsequent checks.

## npm/npx laboratory distribution
The versioned Node CLI is now the primary resource lifecycle. Read [the v0.2 CLI guide](v02/CLI.md) for actual local tarball commands, owned updates/uninstall, project initialization and prerequisites. The legacy Python skills-only installer remains compatible but does not replace full runtime resources. No public registry package or universal install access is claimed for this private project. Installation proofs are version- and source-specific: old0.1.5 receipts do not prove0.2 installed/invoked.
