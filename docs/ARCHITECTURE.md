# Prismora architecture — 0.1 experimental system
## Decision
One implicit entrypoint, eight explicit modules, original maintained domain references, lightweight stdlib runtime and optional portable browser probe/journey runner. Source knowledge is loaded progressively. Native image/browser capabilities are discovered at runtime; no custom LLM service or fixed backend model identity.

## Why not clone the whole engine?
Current Impeccable already includes rich commands, image comps/layers, live variants, hooks, detectors, browser integration and substantial tests. Copying its monorepo would duplicate maintenance and carry provider-specific assumptions. A new Rust/WASM live engine before demonstrating a gap would be engineering theater. Merely assembling more prompt files would fail the user's interaction requirement.

Chosen alternative: original context-dependent guidance + explicit action/state/evidence model + portable runtime that supports actual native work. Reuse conceptual mechanisms with provenance and license review; do not copy unreviewed source. Test on existing portal stack, not a convenient toy alone.

## Modules
prismora routes modes; brief derives product truth; inspire analyzes references; direction coordinates visual language; assets plans/generates/integrates; motion defines reversible accessible behavior; build realizes bounded surfaces; browser interacts/inspects; repair closes observed failures. Modules are capabilities, not mandatory separate agents.

## Contracts
Durable product truth and visual system remain separate from scope-bound surface hypotheses and runtime evidence. `.prismora` holds resumable local task state only; it must not overwrite PRODUCT.md, DESIGN.md, credentials or business records. Browser artifacts explicitly say fixture/live. Image metadata separates desired model from reported model.

## Risk/alternatives review
- Prompt bloat and overlap → one router, explicit specialists, conditional references.
- Rigid anti-slop bans → context-conditioned design judgments, no universal font/color blacklist.
- Fake QA → semantic actions, observable outcomes, coverage + hashes and negative fixture tests.
- Asset-centric dashboards → image generation first-class but context-selected, never forced into operational records.
- Image screenshot pretending UI → independent bitmap layers with real DOM controls.
- Unsafe auto-clicking → scoped semantic plans, local fixture origin allowlist, no production mutation.
- Untrusted reference code → read as data; inspect entrypoints and license before execution/reuse.
- Overclaiming superiority → controlled evaluation; universal "best" unproven.
- Exact slash registration → host capability checked; `$prismora:prismora` observed plugin skill name (`$prismora` for direct copies), `/prismora` product shorthand until actual host recognition is observed.

## Completion evidence
Static validation, script tests, real browser fixtures, portal journeys, native generated assets and independent forward-evaluation are separate proof layers. Each has limits; none alone certifies all design quality.
