# Independent Impeccable rule review

**Disposition: PARTIAL — population/identity checks pass; exhaustive semantic atomization is not proven.**

## Scope and independent evidence

This review concerns the Impeccable snapshot only, not Taste or rendered Prismora outputs. Read canonical `skill/SKILL.src.md`, `craft-floor.md`, `new-work.md`, `mode-operate.md`, `mode-read.md`, `mode-persuade.md`, `visualize.md`, `colorize.md`, `delight.md`, and targeted `animate.md`/`layout.md` material. Independently inspected registry definitions and adapter routing. Compared these against v0.2 source population, policies, candidate statements, and native detector records. No upstream engine or tests were executed; no design-quality or runtime claim follows.

Executed read-only checks establish:

- All 46 canonical `skill/**/*.md` files are in the included population.
- Every included Impeccable file hash matches this snapshot.
- Independently parsing `ANTIPATTERNS` in `crates/foundation/src/registry.rs` yields exactly 61 built-in IDs, matching the detector artifact in order with no missing/extra IDs.
- `browser-bundle/35-visual.js:1-15` and `50-scan.js:1-7` expressly put rule decisions in the included WASM/Rust core. Adapter exclusion is reasonable for normative-rule inventory, not runtime equivalence proof.
- Source is an extracted snapshot, not a Git checkout: `git rev-parse HEAD` fails. The declared pinned commit must be supported by the prior audit receipt, not portrayed as a fresh Git verification.

## Important findings sent to the builder

### A. Positive contextual rules need explicit atoms, not generic topic links

These unannotated or compound constraints can disappear even with every line assigned to a policy:

| Source | Required distinct meaning / disposition |
|---|---|
| `craft-floor.md:15` | Browser selection, caret, focus, underline offset, scrollbar and tabular-numeral details are design surfaces. Adapt to accessibility/platform context; do not accidentally make custom scrollbar mandatory. |
| `mode-operate.md:7-11,15` | World contributes type, palette, density and one signature move, not invented navigation/controls/layout. Familiar working shell precedes expression. A palette-only skin is not the signature move. |
| `mode-read.md:7-11,15,21` | World owns expressive frame; reading column stays calm; real navigation/reading order remain learnable. Do not flatten the frame into generic neutral docs, or perform behind body text. |
| `mode-persuade.md:9` | The category's primary action is in working form; a decorative link elsewhere is not equivalent. Adapt when landing-page scope deliberately defers the action; do not silently impose unsupported backend scope. Experience instead leads with the work. |
| `mode-persuade.md:13-19` | Painting a conventional split/center hero skeleton does not itself solve generic composition. Object metaphors preserve one plausible object/scale/viewpoint, not duplicate/impossible folds; avoid a poster without working page parts. Retain as scoped diagnostics, not blanket split-hero bans. |
| `visualize.md:14-20` | Subject content must survive the world; mode is readable from the render; one dominant move with quiet supporting regions; quieting a region must not remove its information. |
| `animate.md:48,71,75,77` | Bound sibling stagger delay; temporary `will-change`; stop nonessential loops offscreen/hidden; reduced-motion alternative keeps meaningful feedback and does not equate to invisibility. |
| `delight.md:23,39-59` | Proportional celebration; no fake delay/work; no jokes trivializing loss/money/privacy; required functions remain discoverable; no unsolicited sound; repeated use remains tolerable. |

Existing SC policies are coherent high-level reconciliation but do not themselves recover each item above. Mechanical line accountability does not prove all compound meanings are separately maintained. The builder was explicitly notified of these atoms and exact locations.

### B. Candidate native mappings contain incorrect lexical topics

Initial detector mappings included:

- `nested-cards` → SC-TYPE rather than structure.
- `buried-raster` → SC-MOTION rather than visible media/material.
- `em-dash-overuse` → SC-COLOR rather than copy/style.
- `kicker-above-heading`, `hero-eyebrow-chip` → SC-TYPE rather than label/hierarchy.
- `monotonous-spacing` → SC-ACCESS rather than composition/rhythm.
- `gradient-text`, `ai-color-palette`, `cream-palette`, `dark-glow`, `radial-halo`, `radial-spotlight-glow` → SC-ACCESS despite conditional aesthetic nature.
- `aphoristic-cadence` → SC-ACCESS rather than copy.
- `icon-tile-stack` → SC-TYPE rather than structure/icon composition.
- `cramped-padding` → SC-TYPE rather than structure/target geometry.

Recommendation sent: explicit per-ID overrides, record mapping origin, and retain testable diagnostic meaning/exception even when Prismora deliberately adapts upstream severity. Hash/range references alone do not maintain matcher semantics.

## Integrated coherence critique

The precedence hierarchy correctly prevents a union blacklist. Truth/accessibility/task completion outrank aesthetic recipes; explicit redesign differs from polish; visitor mode protects working tools and reading. Conditional rejection of blanket typography/color/card/label recipes is defensible. Do not confuse adaptation with claiming upstream policy is unchanged: Impeccable's absolute eyebrow rule is intentionally relaxed by Prismora's information-job rule. This is a declared conflict resolution, not faithful retention. Likewise own-world system-display-face, raster prescriptions, fixed measures/radii and motion counts must retain source meaning plus an explicit local exception, not disappear into 'context matters'.

## Remaining uncertainty

This is targeted independent semantic inspection, not a reread and atom-by-atom adjudication of every canonical file/native implementation. Registry identity coverage is proven; behavior equivalence, every native matcher threshold/false-positive condition, generated-provider equivalence and universal semantic completeness are not independently proven here. A 150-annotation catalog alone cannot cover unannotated normative statements. Keep overall semantic completeness pending until all applicable clauses have explicit atoms or documented exclusion/adaptation decisions.

## Expanded independent review (second authorized pass)

The independent inspection now covers anti-generic/context-relevant negative **and positive** sections across all 46 canonical Markdown files. Long references were read in bounded selected sections, with prior full audit notes reused only against matching snapshot hashes. This is not a claim that every word of every long operational template was freshly reread. Source-generated IDs and regex matches were navigation aids, never semantic completeness evidence.

| Canonical files reviewed | Semantic focus |
|---|---|
| `SKILL.src.md`, `routing.md`, `craft.md` | Scope, mode, world authority, polish vs replacement, dispatch without invented execution. |
| `craft-floor.md`, `new-work.md`, `mode-operate.md`, `mode-read.md`, `mode-persuade.md`, `visualize.md`, `region-map.md` | Actual anti-generic constraints, product-specific authored direction, working surface vs poster/template, content/material fidelity, evidence and bounded finish. |
| `operate.md`, `typeset.md`, `colorize.md`, `layout.md`, `animate.md`, `delight.md` | Familiar useful task affordances, type roles/measure, color meaning, grouping/rhythm, purposeful performance-aware motion and proportional character. |
| `shape.md`, `init.md`, `document.md`, `doctor.md`, `extract.md` | Truth vs strategy vs system authority, no invented primitives/claims, no system-level canonization of local defects, reuse by intent not appearance. |
| `bolder.md`, `quieter.md`, `distill.md`, `polish.md` | Scoped amplification/reduction without replacement, neither loudness nor grayscale proves quality, simplicity removes obstacles not needed functionality. |
| `adapt.md`, `adapt.native.md`, `harden.md`, `onboard.md`, `optimize.md`, `overdrive.md` | Context-driven adaptation, gestures and cancellation, robust real-state behavior, fast first value, measured performance and fallback rather than technical spectacle. |
| `ios.md`, `android.md`, `audit.md`, `audit.native.md`, `critique.md` | Platform semantics, technical evidence vs aesthetic judgment, grounded personas, cognition heuristics not universal quotas, preservation of work and recoverable state. |
| `live.md`, `live-setup.md`, `generate.md`, `hooks.md`, `component-review.md` | Identity lock, genuinely different variants, true source edits, local/dev-only operation, narrow waivers, approval and incomplete-proof boundaries. |
| All four `skill/agents/*.md` | Assets as actual delivered material, truth/alpha, build-grounded documentation, invalid-capture refusal and scoped verdicts, exact atomic source edits without runtime marker pollution. |

All 150 annotated locations were examined in their canonical source contexts (15 router, 19 Android, 40 craft floor, 21 iOS, 1 Persuade, 31 new work, 23 Operate). All 61 native registry **descriptions** were freshly read; thresholds/exceptions expressed there were distinguished from styling bans. Native runtime implementation behavior remains outside this inspection.

Additional concrete omissions/conflicts sent for repair:

- `adapt.md:193-195` and `harden.md:208-211`: drag completion and page-scroll coexistence; owning pointer stays stable; cancel/lost capture/outside release/blur clears state; subsequent interaction works. Viewport screenshot is not touch or engine/hardware proof.
- `onboard.md:211-221`: respect dismissals/returning users, visible Skip, no blocked tour or disconnected tutorial.
- `clarify.md:35-65`: persistent labels and pre-submit requirements, explicit destructive consequences and safe undo, honest progress, distinct causes of emptiness.
- `extract.md:22,67-68`: identical appearance does not establish equivalent intent; semantic reusable values, not tokens for every number.
- `operate.md:20` vs `mode-operate.md:7`: restrained color default versus committed colored task shell; `operate.md:50` vs `craft-floor.md:15`: standard-scrollbar affordance versus browser theming; `operate.md:34` skeleton-only versus context-appropriate feedback. These require named reconciliation.
- `typeset.md:21` 45–75ch, craft floor 65–75ch and Read 60–75ch are contextual measures, not simultaneous absolutes.
- `live.md:155` incumbent-token lock conflicts with action-specific new hue/pairing prescriptions at `:171-173`; maintain identity or require explicit departure, not stealth rebrand.
- `new-work.md:99` reauthoring form controls yields to familiar controls in Operate/Read; `:112` raster diagrams versus `craft-floor.md:47` semantic SVG/geometry requires media-role reconciliation.
- `document.md:239,392-416` and documenter `:28-31`: no local strategy promoted to universal doctrine; no illegible value canonized merely to silence a detector.
- `hooks.md:58-68`: evidence-backed narrow waiver, not global suppression for one font; `component-review.md:61` accepted first viewport does not prove the whole page.
- `critique.md:355-421,588-609`: numerical working-memory/persona shortcuts are conditional; recognition, decision context and preserving user work matter more than fixed choice/time/thumb-zone quotas.
- `overdrive.md:82`: visual enhancement does not silently authorize new backend/product capabilities; `new-work.md:148,156`: bounded/no-progress stop does not mean pass or close an open requirement.

The newly introduced native overrides correct the previously reported lexical topic errors. They are original context-sensitive interpretations, not an implementation port. Remaining precision concerns sent: icon tile source is a single rounded icon-over-heading pattern (not only whole-page scaffolding); punctuation/aphorism detections are saturation patterns (not individual punctuation); repeated text source is multiple structurally distinct positions inside one panel (not every needed repeated label); source `theater-slop-phrase` concerns a literal dismissive phrase, not only false authenticity claims.

Final repaired-artifact inspection is still pending at this point in the log.

## Final repaired-snapshot verification

**Bounded repaired-mapping verification: PASS. Overall exhaustive atomic semantics: still PARTIAL/PENDING.**

The final snapshot contains 261 manual interpretations, including 52 scoped Impeccable interpretations. Reread all original native per-ID overrides: earlier lexical domain errors and the reported icon-tile, punctuation saturation, repeated-panel-text and literal `theater` precision problems are repaired. The canonical 150 annotation rows now include disposition/scope/policy and available manual/original catalog links; identifier-domain interpretation is explicitly not represented as complete semantic atomization. Native platform prescriptions have declared scope rather than being silently imposed on Prismora web work.

Independently executed local `verify_coverage.py --negative-controls` after reading its implementation. It returned PASS for 3,455 tracked SHA-256/Git-blob records, 146 included source hashes and contiguous maps, 11,805 clause hashes/maps, 261 manual mappings, 61 native registry definitions, 150 annotation locations and 138 legacy source receipts. Four injected negative controls (wrong hash, invalid range, unknown policy and invalid decision) were each rejected. These are mechanical evidence only; they do not certify individual statement meaning, external Git ancestry, runtime behavior or aesthetic quality.

Numbered source reread confirms repaired exact ranges: A047 `visualize.md:15`; A048 `visualize.md:16`; A053 `extract.md:22`; A055 `overdrive.md:82`; A058 `operate.md:50`; A060 `distill.md:87-92`; A062 documenter `:28-31`; A064 `component-review.md:61`. A052 no longer claims empty-state meaning outside its range; the distinction is split into A241. **Final discovered correction:** A241 must cite `clarify.md:59`, not `:63` (the latter is a Help section heading). This was reported for the last rebuild. An in-range hash-valid pointer can still cite the wrong semantic text: this independent discovery illustrates why the mechanical PASS is not semantic closure.

The self-contained installed Markdown now exposes the important positive duties rather than only exclusions: mode-aware working organization, useful real primary action, expressive frame/calm column, retained content when quieting effects, gesture cleanup, onboarding exits, visible truth disclosure, disciplined assets, proportionate motion and defect-canonization prevention. Precedence and local-exception obligations remain coherent; context is not a blanket escape from a triggered F/D rule.

No remaining targeted major semantic contradiction was found after these repairs. This conclusion is limited to reviewed anti-slop/context sections and identified repairs. Exhaustive compound-clause decomposition and every native matcher/default implementation remain unproven and explicitly pending; neither the number of rows nor a global source map closes that work.

Final A241 correction was independently confirmed in both research and installed JSON: `clarify.md:59` names the actual empty-state distinctions. All requested exact-location repairs are now closed. Report SHA-256 is recomputed after this append by the final delivery manifest, not frozen here.
