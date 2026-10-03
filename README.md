# Prismora
**A design language for creative initiative and accountable web delivery in Codex.**

Prismora transforms a vague request into a product-specific web direction, creates and integrates original assets, implements purposeful motion, then uses the page in a browser and repairs observed failures. A screenshot is not a user journey.

Private experimental 0.2 system, with source-reviewed design guidance and executed local laboratory checks. Web/landing pages/web applications first. Universal superiority over existing systems is a goal, not an established result.

## Use
Design-language shorthand: `/prismora create the landing page`, `/prismora audit checkout`, `/prismora assets hero`, `/prismora animate onboarding`, `/prismora repair the failed submit`.

**Codex skill invocation:** `$prismora:prismora <mode> <target>` or select Prismora through `/skills`/the picker. A custom slash spelling is not automatically registered by a plugin. Installation/discovery/execution evidence is reported separately.

Modes: init, explore, create, redesign, audit, repair, polish, assets, animate, typography, layout, responsive, verify, resume.

## System
One main skill + eight explicit capability skills; context-dependent visual knowledge; Node/npm CLI for owned resource lifecycle, preserved product/design configuration, source-bound inspection and declared journeys; legacy optional Python routing/inventory/session/evidence; Playwright runner for real safe local interactions; native browser and image tools preferred when available.

Image generation is first-class: original hero assets, illustration, texture and isolated raster layers animated in code. Real controls and text stay DOM. Requested image-model names are never presented as the actual backend without tool evidence.

## Anti-slop and observed results
The lazy visual floor combines **53 source-backed rules** from pinned Impeccable and Taste Skill audits: integrity/function refusals, strong visual defaults, and contextual choices. Exceptions need product-specific justification and current rendered/functional evidence, not the word “intentional”.

The [source-specific coverage](skills/prismora-direction/references/source-rule-coverage.md) adds pinned dispositions and contradiction handling. Five independently source-reviewed catalogs integrate 7,000 source occurrences across all46 canonical Impeccable texts and all40 Taste texts, with explicit support/native/excluded dispositions. These are not7,000 unique rules or a certificate of rendered quality; exact coverage, normalization and coherence receipts live in `research/anti-slop-v02/atomic/`.

See the [combined floor](skills/prismora-direction/references/anti-slop.md), [initial comparative pilot](https://github.com/HEPHAISTOS89/prismora/blob/main/benchmarks/RESULTS.md), [integrated decisions](docs/DECISIONS.md) and [current status](docs/STATUS.md). The four-arm pilot is one guidance-only landing task, not an overall ranking. Initial Prismora contrast defects and baseline product-clarity advantages are retained; a separate repaired example passed36real browser steps. The [v0.2 two-case comparison](benchmarks/v02/RESULTS.md) exercised eight frozen outputs with264 real browser actions/168 assertions. All arms passed the bounded journeys; initial Prismora contrast/overflow defects were separately repaired and retested. No universal ranking or full-engine comparison is inferred.

## Install and test
The intended public UX is `npx prismora install`, but **no public npm package has been published**. Authorized private-repository users can pack and invoke a local tarball:

```sh
npm ci --ignore-scripts
npm pack
npx --package ./prismora-0.2.0.tgz prismora install --project /absolute/project --dry-run
npx --package ./prismora-0.2.0.tgz prismora install --project /absolute/project
npx --package ./prismora-0.2.0.tgz prismora init --project /absolute/project --product "Your product"
```

Install provisions instructions/resources, not a browser, dependencies, model access or an AI run. Existing edits are not overwritten; uninstall keeps project documents and evidence. See the [v0.2 CLI guide](docs/v02/CLI.md), [acceptance specification](docs/v02/SPEC.md) and [current v0.2 status](docs/v02/STATUS.md).

See [installation](docs/INSTALL.md), [architecture](docs/ARCHITECTURE.md), [evaluation](docs/EVALUATION.md), [sources](docs/SOURCES-AND-LICENSES.md) and the `evidence` directory in the [private source repository](https://github.com/HEPHAISTOS89/prismora). Resource ZIPs intentionally omit detailed audit/QA records.

```sh
python3.13 scripts/prismora.py --help
python3.13 scripts/prismora.py route audit
npm ci --ignore-scripts
python3.13 scripts/check.py
npm run test:browser
```

No automatic production actions, hooks, model/API calls or dependency execution from upstream repositories. Preserve the existing project stack and other installed plugins. Tests and documentation explicitly separate local fixtures from live integrations.

## Targeted runtime development branch
The additional context/detection/feedback/live/fidelity commands are experimental source work, not a released upgrade. See [implemented boundaries and outstanding integrations](docs/v03/RUNTIME.md) before enabling any hook or extension. Run `npm run test:v03` for the new bounded runtime checks. No global hooks, extension installation or public release is implicit.
