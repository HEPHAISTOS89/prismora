# Senior-design system audit — R1

Status: **READY_FOR_INTEGRATION** (audit only, not implementation or quality certification).
Baseline inspected: `bc6b58f924ce9c75c5a08380cf470eb464f3864b`.
Scope: first-party skills, context/guidance/model-loop/project projection, check entrypoint, representative tests, previous comparative results, prior upstream-audit conclusions. No upstream code executed, no global installation, no production write. No repository test suite run by this audit. Files read are evidence for scoped findings, not an assertion that every repository file was semantically reviewed.

## Executive finding

Prismora already has strong execution-integrity infrastructure and sensible design prose. Its main weakness is not absence of rules: it is converting those rules into a small, positive, product-specific set of decisions that survives runtime delivery and is judged against the rendered experience. Add a compact creative operating layer, not another large catalogue or agent hierarchy.

## Observed strengths to preserve

- `skills/prismora/SKILL.md`: one implicit router, explicit specialists, real capability discovery, natural-language mode inference, product-preserving scope and browser correction loop. Avoid replacing this with nine overlapping autonomous entrypoints.
- `skills/prismora-brief/SKILL.md`: distinguishes facts/preferences/inferences; delegates reversible design choices to the model rather than asking nontechnical users for typography parameters.
- `skills/prismora-direction/SKILL.md`: positive guidance already covers type roles, optical adjustments, semantic colors and responsive transformations. It explicitly rejects universal bans on cards/fonts/gradients.
- `runtime/project-context.mjs`: bounded canonical store projection, explicit target associations, freshness labels and no silent winner for conflicting associations.
- `runtime/model-loop.mjs`: separate preparation/emission/caller acknowledgement, source freshness and target render evidence. Its final scoped status expressly does not certify whole-product aesthetics.
- `scripts/check.py`: structure and regression checks explicitly declare aesthetics not evaluated. `tests/v03/model-loop.test.mjs` exercises stale source/context, new critical defects, canonical-versus-legacy data and installed-CLI delivery. These are useful engineering tests, not visual creativity tests.

## Prioritized findings and concrete integration seams

### P1 — craft is absent from initial create/redesign runtime page

**Observed:** `runtime/context.mjs` unions common safety domains with operation domains, deduplicates exact rule tuples, sorts F before D before C then by ID, and paginates at 40. `runtime/guidance.mjs` requests only page 0 and spends its bounded character budget on whole documents and canonical data before those rules. Further pages are declared, not automatically prioritized by the actual design decision.

A read-only Python calculation over the baseline catalogue, reproducing the selected domains/dedup/order for create/redesign, found **3,656 distinct candidates, 92 pages**. Page 0 contained **20 integrity, 10 truth, 2 access and 8 behavior candidates; zero composition/type/color**. The first of those three craft domains appeared at zero-based position **286**, SC-TYPE IR0880. This is a measured routing property, not an observed model failure or test-suite result.

**Inference:** a model receiving the default bounded packet can obey a large safety preamble without receiving the positive craft guidance needed to create the intended visual result. Transparent omission is better than silent omission, but it does not solve attention allocation.

**Change:** keep authority/safety compact and unconditional; deliver an original, bounded, operation-aware positive craft packet before the archival candidates. Represent layout, typography, color, icon/media, content and state/responsive decisions at the appropriate level. Preserve explicit catalogue continuation and source dispositions. Do not pretend all 7,000 occurrences were read.

**Tests:** low-budget guidance still contains positive mode-specific decisions; docs/canonical truth are not silently overwritten; deferred data stays explicit; typography and motion do not receive irrelevant giant creation checklists; packet identity changes with the new craft source. Relevant seams: `runtime/context.mjs`, `runtime/guidance.mjs`, `tests/v02/install-context.test.mjs`, `tests/v03/model-loop.test.mjs`.

### P1 — protection against generic work is stronger than a constructive design method

**Observed:** direction has positive composition/type/color paragraphs, while the substantial-build path explicitly requires the combined anti-slop floor; `anti-slop.md` presents 11 F refusals, 28 D defaults, 14 C preferences. `skills/prismora-build/SKILL.md` says brief/direction “as needed” while always invoking the substantial-work anti-slop floor. Inspire contains a strong concept-spine paragraph, but explore is a separate route.

**Inference:** a compliant create path can receive exclusions more reliably than the mechanism for composing a distinctive alternative. The risk is safe but homogeneous output, or unusual ornament used only to escape a banned pattern. This is a coordination imbalance, not proof that all current outputs are bland.

**Change:** make substantial creation choose a product demonstration and dominant composition first; decide hierarchy, density, type relationships, palette roles, icon grammar and assets together. Use a few genuinely structural alternatives when uncertainty warrants them, not mandatory three-comp ritual for tiny fixes. Review exceptions by product outcome and rendered evidence, not a banlist count.

### P2 — domain ownership is implicit, and small-detail reasoning is uneven

**Observed:** motion and asset skills have concrete mechanism/provenance/verification checklists; typography/color live as short sections of direction; iconography appears primarily as an anti-slop warning and asset advice. The main router correctly avoids reading all specialists. No shared compact output contract currently guarantees that a create-mode choice ties type, color, layout, icons and responsive states together.

**Change:** a single canonical positive craft reference should name each domain's decision, its relationship to the composition and its rendered check. This need not be new skills, new agents, or a new persistent store. Include optical icon sizing/stroke consistency, text role/wrapping/fallback, semantic color-pair checks, focus/error/dense states, crop and reduced-motion choices. Avoid universal font/palette/spacing recipes.

### P2 — novice-facing intent is sound, but technical routing dominates entry prose

**Observed:** main skill spends substantial early space on CLI context, native engines, hooks, framework-live constraints and model receipt. It also clearly says no-mode natural language is valid; brief specifically forbids offloading font choices to users. Therefore “nontechnical users unsupported” would be false.

**Inference:** implementation vocabulary can leak into conversation before a useful design proposal. Actual novice usability has not been tested here.

**Change:** put user-intent translation and one concise working interpretation first. Resolve technical target/mode behind the scenes. Ask only for missing product/brand facts that materially alter the work. Give examples such as “calmer” → reduced visual competition while preserving actionable contrast, not an automatic beige recolor. Keep engineering instructions accessible below the interaction contract.

### P1 — existing benchmark evidence cannot establish current creative superiority

**Observed:** `benchmarks/RESULTS.md` reports N=1 per arm, one task, model-judge blind screenshots, and first-output Prismora contrast defects. `benchmarks/v02/RESULTS.md` reports eight frozen outputs, N=1 per task/arm, all arms passing bounded journeys, Prismora landing contrast/overflow and no functional superiority. It explicitly says the expanded atomic catalogue postdates the tested snapshot. Repairs are correctly separated from original outputs; timed-out calls are not relabeled successful generations.

**Change:** compare old/new guidance on unseen briefs with equal task/model/budget constraints and frozen first outputs. At minimum include contrasting landing/editorial and dense operational surfaces, narrow/wide captures, real primary journeys and a blind rubric for product clarity, composition, type/color/icon coherence and responsive finish. Report pairwise observations and defects rather than invented scores or universal wins. If only authored demonstrations are feasible, label them as integration demonstrations, not causal model-generation evidence.

## Contradictions and non-contradictions

- Important tension: “read only relevant modules / bounded context” versus 92 operation-candidate pages. The catalogue is useful archival provenance but the current route is not semantic targeting.
- Important tension: positive direction “as needed” versus mandatory substantial anti-slop floor. Resolve with a lightweight positive-first build contract, not removal of integrity constraints.
- Not a contradiction: D defaults versus conditional exception. `anti-slop.md` explicitly defines the trigger as damage/lack of rationale, not mere occurrence of a font/card/gradient.
- Not a contradiction: a source-candidates-resolved status without aesthetic approval. The model-loop scope correctly excludes whole-product judgment.
- Inventory is not integration: atomic `index.json` records 7,000 entries and bounded shard reviews, yet retains `PARTIAL_WHOLE_CORPUS_REVIEW`; individual source interpretation does not prove cross-source conflict resolution, actual model consumption or visual quality.

## Prior upstream research boundary

`research/impeccable/report.md` already distinguishes source review from executed upstream behavior and identifies concerns such as simulated-agent tests, actionability bypasses, 0/0 checks and stale-source coverage gaps. Reuse those limitations; do not rerun cloned upstream tooling simply to inflate this audit. This audit did not independently reread the full pinned upstream repository or verify all prior receipts.

## Fix-or-kill recommendation

**Keep:** one router, eight specialists, product truth, canonical projection, honest evidence boundaries, explicit permissions, existing runtime ownership/freshness machinery.

**Fix now:** positive craft delivery, natural-language interaction contract, cross-domain decision relationships, narrowly affected regression tests, fresh rendered demonstration/evaluation.

**Kill for this scope:** new mega-orchestrator, extra required agents, universal style quotas, aesthetic scores from DOM/regex, more catalogue ingestion without an observed decision gap, claims that catalogue size or transport acknowledgement proves a senior designer.

## Open evidence

- No newly generated comparison or novice user study from this audit.
- No current browser view or visual evaluation performed by this audit.
- No current full test-suite result supplied by this audit.
- Actual creative improvement remains unknown until the integrated change is rendered and compared on fresh tasks.
