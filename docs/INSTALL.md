# Installation and invocation
Python runtime requires 3.11+; optional browser runner uses Node and installed Playwright/Chrome. Native Codex tools may avoid Node entirely for actual design work.

## Project-local skill install
Run `python3.13 scripts/prismora.py install --target /absolute/project/.agents/skills` after reading `--help`. Installer copies every canonical skill folder and refuses conflicts rather than overwriting unrelated skills. This skills-only path does not install the optional root-level CLI/browser scripts: keep the source repository for those, or install the complete plugin resource package. Restart/reload the host if new skills are not discovered. For the installed plugin, observed host names are `prismora:prismora` and `prismora:prismora-<module>`: use `$prismora:prismora audit target` or the picker. Direct project-local skill copies keep the unprefixed `$prismora` name. `/prismora` is the design language shorthand, not a claimed Codex custom slash registration.

## Codex plugin
The repository contains `.codex-plugin/plugin.json` and a private local marketplace manifest. Use the currently installed CLI help to add the marketplace and install Prismora; schemas and paths are host-version dependent. Do not install the same payload globally and locally as duplicate implicit entrypoints. Only the main skill permits implicit invocation; specialists are explicit.

No hooks are installed by Prismora 0.2. Existing Execution Integrity/Adaptive Orchestrator remain separate and authoritative for their domains; Prismora never clears their state or creates a duplicate stop gate. No keys needed for native built-in image generation. Native tool availability and backend identity are separate from skill installation.

## Sanitized resource payload
Build a package with `python3.13 scripts/prismora.py package --out /absolute/output/prismora.zip`. Extract this original package to a stable folder and register **that folder** as the local marketplace source, not a working checkout containing audit evidence, dependency caches or Git internals. The package includes the skills, optional runtime, examples and original asset; it intentionally excludes research, browser receipts, dependency folders and Git internals. Only change Prismora's own marketplace entry; preserve other installed plugins. A new immutable plugin version requires installation and host discovery checks again.

## Evidence levels
Files copied/configured ≠ host detected ≠ picker visible ≠ skill invoked ≠ browser/image executed. Record each observed level. A host restart/trust prompt cannot be silently claimed completed. Use `evidence/v02/installation` for current0.2 results; `evidence/installation` is historical.

## Host overload and portable fallback
Many installed skills can exceed Codex's model-visible skill-description budget. A successful `skills/list` does not prove the model received that list. Check actual invocation errors. Prefer a bounded project-local installation or explicit path to the main module for a test; do not globally disable unrelated user plugins. This project's default CLI model was rejected by the server during the first forward attempt; no model execution was claimed from that failed turn. See actual installation evidence for subsequent checks.

## npm/npx laboratory distribution
The versioned Node CLI is now the primary resource lifecycle. Read [the v0.2 CLI guide](v02/CLI.md) for actual local tarball commands, owned updates/uninstall, project initialization and prerequisites. The legacy Python skills-only installer remains compatible but does not replace full runtime resources. No public registry package or universal install access is claimed for this private project. Installation proofs are version- and source-specific: old0.1.5 receipts do not prove0.2 installed/invoked.
