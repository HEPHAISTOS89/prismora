# Prismora
**A design language for creative initiative and accountable web delivery in Codex.**

Prismora transforms a vague request into a product-specific web direction, creates and integrates original assets, implements purposeful motion, then uses the page in a browser and repairs observed failures. A screenshot is not a user journey.

Private experimental 0.1 system. Web/landing pages/web applications first. Universal superiority over existing systems is a goal, not an established result.

## Use
Design-language shorthand: `/prismora create the landing page`, `/prismora audit checkout`, `/prismora assets hero`, `/prismora animate onboarding`, `/prismora repair the failed submit`.

**Codex skill invocation:** `$prismora:prismora <mode> <target>` or select Prismora through `/skills`/the picker. A custom slash spelling is not automatically registered by a plugin. Installation/discovery/execution evidence is reported separately.

Modes: init, explore, create, redesign, audit, repair, polish, assets, animate, typography, layout, responsive, verify, resume.

## System
One main skill + eight explicit capability skills; context-dependent visual knowledge; optional Python CLI for routing/inventory/session/evidence; optional Playwright runner for real safe local interactions; native browser and image tools preferred when available.

Image generation is first-class: original hero assets, illustration, texture and isolated raster layers animated in code. Real controls and text stay DOM. Requested image-model names are never presented as the actual backend without tool evidence.

## Install and test
See [installation](docs/INSTALL.md), [architecture](docs/ARCHITECTURE.md), [evaluation](docs/EVALUATION.md), [sources](docs/SOURCES-AND-LICENSES.md) and [lab evidence](evidence/README.md).

```sh
python3.13 scripts/prismora.py --help
python3.13 scripts/prismora.py route audit
python3.13 scripts/check.py
npm ci --ignore-scripts
npm run test:browser
```

No automatic production actions, hooks, model/API calls or dependency execution from upstream repositories. Preserve the existing project stack and other installed plugins. Tests and documentation explicitly separate local fixtures from live integrations.
