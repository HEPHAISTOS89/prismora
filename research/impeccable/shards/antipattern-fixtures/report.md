# Canonical anti-pattern + mode-rule fixture audit

## Scope and evidence

Pinned assignment: `e103efe779e2dd01274dabae83531fef00bf2563`.
**117 exact canonical files, 372153 bytes, 9693 lines**, all read completely in 14 visible source batches. No fixture, upstream script, build or test was executed. No browser result is claimed.

`coverage.json` records full `[1,N]` ranges, SHA-256, Git blob, byte and line counts per canonical path. Independent `git hash-object` and direct Git-blob hash calculation both match all assignment blobs. Local source is an extracted tar snapshot, not a Git checkout: pinned commit provenance comes from the assignment, not a local HEAD assertion. `notes.json` contains 117 individually written semantic notes keyed by full canonical path, including intended defects, negative controls and limitations. Framework scaffolding/token files have no independent visual defect merely because they are in an anti-pattern directory.

The actual expected-results harness is outside this shard. Comments, `data-expect`, `data-case`, unique numeric snippets, flag/pass columns and filenames are **declared fixture oracles**, not evidence the detector passed. This audit has not established effective browser layout, asset availability, font loading, accessible interactions or conversion improvement.

## What makes this corpus valuable

The best contribution is not its list of alleged AI tells. It is the volume of **paired counterexamples and regression boundaries** that makes simplistic matching falsifiable:

1. Applied CSS versus prose mentioning CSS.
2. Effective cascade and token values versus any value found in source.
3. Rendered/painted content versus merely present DOM/source text.
4. Element, fragment, component, page and application-mode scope.
5. Accidental clipping/occlusion versus intentional crops, scroll regions and layering.
6. Functional status, focus, navigation, sequence and data versus repeated decoration.
7. Static analytic knowledge versus unknown image-backed paint requiring pixel inspection.
8. Linked/imported style and component closure versus an entry-file-only scan.
9. Default motion versus reduced-motion state, live keyframes versus similar animation names.
10. Scoped exact-rule waivers versus unchecked global suppression.

Those mechanisms can improve Prismora's diagnostic precision. The fixture labels are **not** universal definitions of good design.

## Architecture reconstructed from the fixtures

### Carrier and dependency layer

HTML styles/attributes, CSS standalone/link imports, JSX style objects/utilities, styled-components/Emotion, Vue/Svelte/Astro scoped styles, CSS modules, Sass/SCSS variable imports, Next Pages/App Router and Vite entry/config files constitute a parser/adapter matrix. `css-in-prose-*` demonstrates that documentation/code blocks are not applied styling carriers. Framework roots compose actual dependencies; config/token declarations alone are not rendered defects.

Static source closure must retain uncertainty: Tailwind utilities without compiled CSS predict rather than prove paint; props/conditional branches and default-empty component data differ from mounted output; unused selectors and absent hosts should not leak into live findings. A source-mode result and browser-mode result need separate status fields.

### Normalization and effective-style layer

Named colors (whole tokens), OKLCH/OKLab/Lab/LCH/HSL/HWB/P3, variables, currentColor/inheritance, shorthand resets, alpha, color-mix and layered gradients stress color/cascade resolution. Named-border #359 and var-border cases identify parser discrepancies, notably jsdom dropping var-containing border shorthands.

Linked URL cases stress selectors containing literal or escaped `::before`, hostless pseudo-elements, absent hosts, active media/supports/pseudo/container conditions, last same-name keyframes and cascade-layer priority. Broad regex matching is insufficient. Comments asserting browser-specific nested-keyframe behavior remain unexecuted here.

### Diagnostic layer

Local borders, nested containers, label/heading proximity, text repetition, effective type roles, geometric fit, transition properties and paint contrast provide feature-level findings. Page-level palette/font/copy/column dominance differs from component-level evidence. Partial fragments suppress whole-page inference. Operate/read/persuade mode fixtures are **synthetic section-parser tokens**, not real design rules; nested H3 remains Directions body and missing Comps must not fabricate content.

### Browser/evidence layer

Actual rect/range measurement, clipping chains, painted boundaries, scroll/reveal state, text occlusion and pixel-backed contrast need real browser execution. `script-error` versus `reveal-working` is a particularly strong paired functional invariant: healthy observer reveals below-fold content after scrolling, parse error leaves it invisible despite a convincing first viewport. Overlay-positioning covers transforms, containing blocks, sticky/fixed, details, offsets and combined contexts. Such fixtures are useful test designs, not proof of general journey completeness.

## Adopt / adapt / reject

| Decision | Mechanism | Prismora treatment |
|---|---|---|
| Adopt | Mentioned CSS excluded from applied carriers | Inspect styles and source bindings, not documentation examples as live defects. |
| Adopt | Precise dependency and selector reachability | Find imports, linked styles, CSS-module binding, active rules and actual hosts; preserve source-only findings explicitly. |
| Adopt | Role-aware geometry | Test visible text ranges, clipping chain, meaningful margins, boundary inset, occlusion and actual overflow at stated viewports. |
| Adopt | Error + reveal invariant | Scroll the document, settle observers/transitions, detect script failures and assert important content remains reachable. Restore state where relevant. |
| Adopt | Explicit uncertainty | Unknown image/color/cascade is UNKNOWN, not an accessibility PASS or invented white background. Record candidate limits/truncation. |
| Adapt | Typography heuristics | Normalize actual size/tracking/lineheight, weight meaningful roles and usage, preserve dense operational layouts; check language/fonts/zoom. |
| Adapt | Contrast analysis | Evaluate actual painted surface/alpha; image-backed pixels when analytic resolution fails; explain candidate and state coverage. |
| Adapt | Motion classification | Resolve keyframes/properties/iteration and actual trigger, compare reduced motion, measure interaction cost before performance claims. |
| Adapt | Visual trope aggregation | Multiple signals prompt contextual critique, alternatives and proof; semantic justification and brand intent can override taste preference. |
| Adapt | Waivers | Exact rule/self/ancestor/list scope with recorded reason; waived is not passed, wildcard cannot suppress objective accessibility/safety failures. |
| Adapt | Mode-conditioned extraction | Retrieve actual relevant references robustly; missing sections stay missing and partial source cannot invent recommendations. |
| Reject | Popular font = slop | Inter/Roboto/Geist/Montserrat/Lato/Poppins can be excellent brand/product choices. Loading and actual glyph fallback differ from declared family. |
| Reject | Single font = poor hierarchy | One family can create excellent hierarchy through weight, size, width, rhythm, contrast and role. Two families do not certify quality. |
| Reject | Purple/cream/black/serif italic/glow/SVG = bad | These are stylistic vocabularies, not intrinsic defects, model provenance or user-outcome evidence. |
| Reject | Named model tells | Image-hover scale, grid wallpaper, em-dash/theater copy or rounded stripes cannot establish which model authored a page. |
| Reject | Negative rule = good page | Inert buttons, missing labels, unimplemented navigation and synthetic social proof remain failures despite aesthetic detector negatives. |

## Combine visual exclusions without destroying creativity

A useful Prismora rule should emit an observation rather than a taste sentence pretending to be measurement:

`target + source/paint evidence + current viewport/state + semantic role + feature combination + impact hypothesis + exemptions + confidence + next check`.

Example: “Three feature cards repeat a generic icon tile, tracked category, left stripe and shadow while claims repeat; these boundaries compete with the only useful action. Investigate hierarchy and specificity.” This is stronger than “square teal icon or Inter is forbidden.” A justified warning rail, focus halo, data chart, editorial italic title or functional progress index remains valid.

Combine **positive features and negative controls**, not unrelated bans:

- Stripe candidate: edge thickness/chroma/painted extent **plus** repeated decorative role; exclude meaningful error/selection/timeline/quote/focus/hover use. Do not silently pass unresolved var as neutral or definitively fail it as colored.
- Micro-label candidate: measured tracking/size/proximity **plus** heading and mode; exclude date/taxonomy/breadcrumb/step/form/caption/legal/application-state roles. Distinct hero/general rules need ownership to avoid duplicates.
- Container candidate: actual nested visual boundaries **plus** redundant grouping; exclude fields, code, subcomponents, badges and media that need containment.
- Type hierarchy candidate: effective role sizes/weights/usage **plus** reading task; exclude dense app chrome and invisible/empty/unrepresentative elements without dismissing small essential metadata.
- Motion candidate: actual animated property and trigger **plus** user purpose/frequency; distinguish spinner/status/finite nudge/skeleton, and prove reduced-motion behavior.
- Occlusion candidate: actual paint order/opacity/clipped text sample **plus** visible important text; exclude transparent layers and scrolled-out lines, but do not exempt all fixed bars categorically.
- Contrast candidate: real foreground/background/alpha **plus** visible state; unknown paint or candidate-cap omission remains unmeasured. Decorative aria-hidden mockups need verified nonessential role, not merely an attribute.

Exclusions should be recorded and testable. They are not a bypass for observed broken interactions, inaccessible essential content or brand-contract drift. Aesthetic warnings should not be summed into a spurious universal quality score.

## Oracle inconsistencies and coverage risks to resolve before reuse

1. `border-baseline.html`: square-top/bottom cases named/described flag sit in the pass column. `external-styles.css`, `linked-stylesheet.html`, historical `should-pass.html` describe square top/bottom as negative. Reconcile rule version and executable assertions, not filename or column alone.
2. `numbered-section-labels.html` exempts per-card article indices; `numbered-section-markers.html` declares article-card indices positive. Different rule scope/ownership may explain it, but must be made explicit.
3. `astro-inset-shadow-stripe.astro` pass-labelled Important/CascadeOverride/ColorFirst can expose static parser limits despite actual stripe declarations. Parser limitation is not aesthetic absolution.
4. `pseudo-stripe.vue` template has no `data-case` attributes used by either style selector; this is a source-signature oracle, not rendered stripe evidence.
5. `nav-cta-constructions.html` v6 says inherited header text, but `.nav a` specifies color; v5 negative-z pseudo stacking requires actual paint inspection. Source commentary is fallible.
6. `pulsing-dot.html` many spans lack inline-block styling and Tailwind utilities are not compiled here. Declared sizes/animations do not guarantee intended painted dot geometry.
7. `cramped-padding.html` records a currently missed heading case; `image-backed-contrast.html` uses fourteen decoys before a twelve-candidate cap. Keep regression blind spots and honest candidate coverage rather than claiming exhaustive pixels.
8. `text-occlusion.html` explicitly first-viewport sampling misses below-fold coverage. Fixed-bar exclusion may hide real obstruction; opacity-zero scrubber is invisible but still interactive and lacks a label.
9. `undersized-ui-text.html` comments disagree on eleven/twelve-pixel floor; normalize exact comparator against detector and harness, not prose.
10. “Pass” motion cases include `transition:all`; “use grid-template-rows instead” and “GPU-safe transform” are not demonstrated performance facts. Trigger, layer promotion, paint cost and measurement matter.
11. Mock terminal/legal/tiny text, aria-hidden but visibly painted material and UA placeholder skips are exclusions, not accessible-reading certification.
12. Font CDN, Tailwind CDN and missing asset URLs add environment dependencies. Unmounted framework components, inert CTAs, hash links and POST cart fixture actions must not become claimed functional samples or be submitted during passive scans.
13. Generic marketing claims/testimonials/amounts in framework fixtures are synthetic test content. Never reuse them as product facts or social proof.
14. Fixture line-length/readability and monoculture claims are unsourced explanatory prose, not validated research or current industry measurement.

## Integrated critique and next action

A counterfactual system that simply minimizes every flagged signature would prefer generic safe cards and two uncommon fonts while retaining inert CTAs and fabricated proof. It would score lower slop yet deliver worse product design. A second failure mode would replace useful SVG/CSS art with expensive generated raster merely to evade shape heuristics. Neither is a valid goal.

**Fix:** transfer parser/cascade/visibility/regression techniques and paired negative controls; adapt role/mode/evidence boundaries; treat style tells as contextual questions. Require actual journey checks and content truth before aesthetic completion. Add fixture-specific browser assertions where useful, but this read-only review has not run them and is not a new implementation commitment.

**Kill:** universal font/color/primitive bans, model-authorship claims, unsupported “every pixel” coverage, screenshot-only functionality proof and negative-detector superiority certificates.

Licensing/attribution of any copied upstream implementation remains a separate integration decision. This shard contains analytical notes and does not import upstream scripts into Prismora.
