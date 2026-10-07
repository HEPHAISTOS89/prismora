# Senior-design research: from catalog compliance to deliberate craft

Research date: 2026-10-07. Status: **READY_FOR_INTEGRATION — bounded research, not demonstrated model uplift**.

## Scope and source identity

This investigation read the existing Prismora main and direction skills; bounded portions of the Impeccable, Taste, anti-slop-v02 and visual-exclusions reports; current upstream entrypoint excerpts; and the primary references below. Existing historical audit claims are reused as repository evidence, not independently re-certified here. No upstream program was executed, no assets copied, no install/global hook activated, and no production system changed.

Current remote HEAD identities were actually observed with `git ls-remote <repository> HEAD`:

| Source | Observed current HEAD | Previously audited Prismora pin |
|---|---|---|
| [Impeccable](https://github.com/pbakaus/impeccable/tree/5351582ac41fc26010afa76b80ab1d669c4e68ba) | `5351582ac41fc26010afa76b80ab1d669c4e68ba` | `e103efe779e2dd01274dabae83531fef00bf2563` |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill/tree/e3c92037548e3e49bea8e6b906c99a8549654e71) | `e3c92037548e3e49bea8e6b906c99a8549654e71` | `ce26fc25c0e5e8cab638f883de62d9a86ee5e45b` |

These new identities do **not** supersede the audited rule catalog. No full fresh semantic audit or old-to-new diff was performed. Search-index metadata was inconsistent with the pinned current README's detector count; avoid using counts as quality evidence.

### What the current upstream excerpts support

- **Impeccable:** the current `skill/SKILL.src.md` was retrieved; its first 60 lines and headings were inspected. It separates visitor tasks, keeps product truth distinct from appearance, distinguishes refinement from redesign, and bounds visual inspection/fix passes. Useful principle: choose expressive intensity by what the visitor needs. Tension: its strict stop ceiling should not turn a still-broken required journey into a successful delivery. Stop discretionary polish, not necessary correction. [Pinned entrypoint](https://github.com/pbakaus/impeccable/blob/5351582ac41fc26010afa76b80ab1d669c4e68ba/skill/SKILL.src.md).
- **Taste:** the current `skills/taste-skill/SKILL.md` was retrieved; first 60 lines and heading outline inspected, not all 1,206 lines semantically reviewed. It explicitly scopes its primary skill to landing pages, portfolios and redesigns, excluding dashboards and multi-step product UI. Its brief inference and conversational overrides are valuable; its aesthetic/motion/density dials must not become numeric proof of taste or a universal product-UI recipe. [Pinned entrypoint](https://github.com/Leonxlnx/taste-skill/blob/e3c92037548e3e49bea8e6b906c99a8549654e71/skills/taste-skill/SKILL.md).

## Diagnosis: what adding more rules will not solve

Prismora already has extensive source-accounted exclusions, domain instructions, real-render verification, operation-based routing, and evidence boundaries. The gap inferred from the inspected instructions is **decision operationalization**, not absence of the words typography, hierarchy or contrast. A catalog can identify an unwanted pattern without generating a strong replacement.

The following are **engineering hypotheses**, not claims that training causes have been empirically established:

| Failure mechanism | Observable symptom | Positive intervention | Counterexample / failure check |
|---|---|---|---|
| Premature aesthetic commitment | New palette around the same centered hero and equal cards | Choose content priority, grouping and a concrete spatial proposition before decoration | A centered hero can be correct; compare against the actual brief, not a ban |
| Local optimization without a system | Individually polished components have incompatible spacing, type and icon weights | Make a compact set of role decisions; inspect representative components together | Do not flatten intentional editorial contrast into uniformity |
| Negative-only steering | No purple, no cards, no Inter, yet still generic | Give a content-specific compositional alternative and rationale | Newness without comprehension is not improvement |
| Under-specified nontechnical feedback | “Premium” becomes thin text, beige and enormous whitespace | Translate the phrase into visible, reversible hypotheses | Ask only if conflicting interpretations materially change the result |
| Happy-path screenshots | Beautiful empty dashboard; actual dense data or errors break it | Build the densest, longest and failure states into the design sample | Synthetic content must remain labeled; fixture success is not backend success |
| Context dilution | Thousands of rules obscure the current decision | Route a compact active craft brief plus relevant deep references | Omitted relevant duties must remain explicit, not silently “covered” |
| Self-review confirmation | The generator declares its own output exceptional | Compare artifacts against predeclared intent and disconfirming examples | Independent review still is not representative user research |
| Proxy optimization | Fewer detector warnings or smaller pixel drift is called better design | Separate constraints, rendered judgment and task outcomes | A pixel-faithful imitation may be unusable or unlicensed |

Empirical anchor: Design2Code evaluates screenshot-to-code reconstruction over 484 webpages, with automated and human assessment; its abstract reports visual-element recall and layout reconstruction weaknesses. That supports inspecting actual renders, **not** a causal theory of all AI design failures, nor performance claims about current models or original art direction. Only the abstract/version metadata were read here. [Design2Code v3, NAACL 2025](https://arxiv.org/abs/2403.03163v3).

## Positive senior-design recipes to integrate

These are original proposed Prismora procedures. They complement rather than duplicate the canonical anti-slop catalog.

### 1. Translate intent into visible commitments

For a substantial surface, produce a short working interpretation: visitor, task, intended feeling, primary action, preservation constraints. Then state 4–6 observable decisions, not adjectives: dominant region, reading sequence, information density, type-role contrast, action-color usage, image/diagram role. Make the user-facing explanation plain language; keep token details internal unless requested.

Examples:

- “Less cluttered” → remove redundant enclosure, strengthen section grouping, demote metadata; do not delete essential information or indiscriminately increase spacing.
- “More premium” → coherent type roles, fewer competing emphases, intentional crops, stronger alignment and quieter supporting controls; do not automatically use luxury fonts or beige.
- “More lively” → explore composition, color accents or useful interaction feedback separately; do not turn on every motion technique.
- “Easier to use” → make next action obvious, reduce choice ambiguity and expose recovery; merely softer corners do not address this request.

For ambiguity, show a small focused comparison that changes the disputed relationship. Do not demand that users choose hex codes or understand design jargon.

### 2. Build a representative craft sample before scaling

Inspect one meaningful slice containing a heading, paragraph, action, secondary control, status, real-density content and an icon where appropriate. Resolve relationships there before propagating tokens across the page. This avoids polishing isolated buttons while the typography rhythm remains incoherent. It is a useful default for broad redesign, not mandatory ceremony for a one-line fix.

### 3. Typography: measure content, not prestige

Select roles before family names. Check language coverage, installed/loaded weights, numeral needs, readable body measure, wrapping and fallback behavior. Use the longest real heading and dense data values. Display styling can be expressive; operational labels must remain predictable. Carbon explicitly distinguishes productive task-oriented type from expressive editorial type, supporting a surface-specific approach rather than one universal scale. Do not import IBM's brand wholesale. [Carbon typography strategies](https://www.carbondesignsystem.com/building-blocks/foundations/typography/style-strategies).

### 4. Color: relationships and semantics before palettes

Define canvas, surface, primary/secondary text, border, action, status and focus pairs. Inspect each pair in its actual composited state; a palette swatch alone cannot prove contrast over photography or transparency. WCAG AA text contrast is 4.5:1 for normal text and 3:1 for qualifying large text, with specified exceptions; thin-looking text can still need perceptual review beyond a mathematical pass. [W3C text contrast explanation](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

Required visual information for controls/states and meaningful graphics has separate non-text contrast requirements; do not apply a blanket rule that every decorative border needs 3:1. Pair status colors with labels or recognizable shapes. [W3C non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

### 5. Icons: a coordinated visual and semantic language

Keep one compatible family/style for comparable controls. Match optical weight and size to adjacent text, then inspect at actual size. Give unfamiliar or consequential actions visible labels; decorative glyphs should not create redundant accessible names. Material Symbols exposes fill, weight, grade and optical-size axes; their existence illustrates why equal CSS boxes alone do not guarantee visual consistency. Its font can be subset, but do not add it if the existing project library is sufficient. [Google Material Symbols guide](https://developers.google.com/fonts/docs/material_symbols).

### 6. Responsive craft is transformation, not shrinkage

Specify what reorders, stacks, recrops, scrolls locally or disappears at narrow sizes, preserving meaning and action priority. Check a long-content state and text enlargement. WCAG reflow addresses two-dimensional scrolling at an equivalent 320 CSS-pixel width for vertically scrolling content, with exceptions such as content requiring a two-dimensional layout. [W3C reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).

WCAG 2.2 AA target size uses 24 by 24 CSS pixels or permitted exceptions, including sufficient spacing; it is not a universal 44-pixel AA requirement. Larger touch areas can remain a usability choice. [W3C target-size explanation](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).

## Technology choices and tensions

- **Use existing CSS tokens and project primitives first.** A new component library can improve implementation speed while erasing the product's identity and adding migration risk. Recommend it only for a demonstrated gap.
- **OKLCH is a useful authoring option, not a contrast certificate.** It represents lightness/chroma/hue and can make palette exploration easier; rendered gamut and foreground/background contrast still require checking. Do not assume equal lightness guarantees accessibility. [MDN OKLCH reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklch).
- **Use the available browser for actual-state evidence.** Computed typography, bounding boxes and loaded assets support diagnosis. Keyboard/click/state evidence supports behavior. Screenshots support visual judgment. None substitutes for the others.
- **Optional image generation serves defined asset roles.** A composition reference is not a production control surface. Generated media must not invent customer proof or replace semantic interaction.
- **No new runtime dependency is justified by this research alone.** A compact original craft reference, routing tests and a scenario evaluator are the lowest-risk initial integration. Preserve the current stack and capability discovery.
- **Creativity vs consistency:** keep identity-bearing variation in composition, typography and assets; keep task conventions stable where mistakes cost users.
- **Autonomy vs preference:** make reversible local choices, reveal the working interpretation, and allow one focused correction; do not impose repeated approval gates.
- **Bounded effort vs finish quality:** batch related issues and stop speculative embellishment. If a required behavior remains broken, report or fix it rather than converting a time ceiling into PASS.

## Evidence standard and suggested evaluation

Recommended first integration gate, not results already achieved:

1. Use three materially different synthetic briefs: an editorial service page, a dense operational interface and an image-led cultural/product presentation. Keep brand constraints, data and required journeys fixed across comparisons.
2. Run baseline and revised instructions with the same declared model/tools/budget where feasible. Preserve exact prompts and outputs. Without an actual model comparison, claim only instruction and routing improvement.
3. Inspect desktop, narrow and an intermediate risk width; include a long-content or error state and keyboard interaction for each relevant surface.
4. Judge task clarity, composition, type, color, icon consistency, responsive behavior and state completeness separately. Report concrete defects and missing evidence rather than an unexplained composite “9/10.”
5. Add negative controls: brand already mandates Inter; a data table is correctly dense; a status has color but no text; a hero looks good but its action is inert; a screenshot is stale; required browser access is absent. The system must preserve good contextual choices and refuse unsupported completion.
6. Treat a failed integrity, accessibility or core-journey check as blocking the relevant completion claim. A human preference loss is a direction revision, not automatically a technical failure.

An instruction checker or fixture test can prove routing and contract handling. It cannot prove that arbitrary future model output is senior-level. Broad superiority requires repeated controlled generation and independent evaluation beyond this research task.

## Rights and unresolved coverage

Root LICENSE retrieval confirmed Apache-2.0 for current Impeccable and MIT with Copyright 2026 Leonxlnx for current Taste. Root NOTICE requests returned HTTP errors; this is **not** proof that no nested notices exist. Only an initial excerpt of Impeccable's license was inspected here; Taste's root license was fully displayed. No upstream code, prose blocks, fonts, screenshots or icons were copied into this artifact. Future copying requires reviewing the exact source file, applicable license, notices and third-party assets; repository-level licensing does not clear every linked brand/font/photo. These are provenance boundaries, not legal advice.

Unknowns: full current upstream changes; current installed-host behavior; model-generation uplift; representative nontechnical usability; cross-browser/device quality; asset rights for future projects. The inspected existing repository reports do not resolve these unknowns.

## Prioritized integration handoff

1. **P0:** Add one compact, positive senior-craft reference and route it only for substantial design work; keep canonical exclusions and evidence rules intact.
2. **P0:** Add ordinary-language feedback translation and a focused reversible comparison pattern to the existing brief/direction flow, avoiding a new user-facing vocabulary.
3. **P1:** Add domain decision/evidence records and scenario tests that reject checkbox-only completion and universal aesthetic bans.
4. **P1:** Demonstrate the resulting behavior through rendered synthetic examples, labeling model-generated versus manually authored material accurately.
5. **P2:** Schedule a separately scoped current-upstream delta audit if adoption is desired; do not mutate old pinned source accountability as a side effect.
