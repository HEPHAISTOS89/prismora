---
name: prismora-motion
description: "Create purposeful web animations and interactive generated-asset compositions with reversible state, reduced-motion and performance verification; use for Prismora animate."
---

# Motion expresses a relationship, not a quota
Define purpose first: clarify a transition, acknowledge action, establish spatial continuity, direct attention or express brand. A quiet operational app and an immersive campaign have different motion budgets. No automatic per-letter waves on every label, scroll hijacking, cursor tricks or parallax everywhere.

## Specify the mechanism
For each moving element record trigger, initial/final states, duration/easing, amplitude, sequencing, interruption behavior, inverse path and reduced-motion/static equivalent. Use the existing animation system where it fits. CSS/WAAPI can cover many transitions; a JS library is justified by orchestration, gestures or complex animation—not habit.

## Assets + code
Assign independent image layers clear coordinate anchors, transform origins and crop bounds. Reserve element dimensions to prevent shifts. Animate transforms/opacity when possible; verify the real repaint/frame behavior for filters, masks, canvas or 3D. Do not assume hardware acceleration or frame rate merely because `transform` is used.

Clip moving plates inside the intended surface without clipping focus rings or functional popovers. A focal subject must stay inside desktop and mobile crops throughout movement. Static text stays readable over the darkest/lightest relevant frame. Code-native accents can interact with raster plates while the actual controls remain DOM.

## Interaction correctness
Opening a menu/dialog must maintain correct roles, focus placement, escape, close control, focus return and background interaction. Test rapid reversal, repeated clicks, navigation during animation, keyboard and touch. Disable or deduplicate async submits appropriately, show meaningful progress, surface errors with recovery. Animation completion is not server operation completion.

## Reduced motion and lifecycle
Respect `prefers-reduced-motion` from the start, not after first animation. Remove decorative motion while retaining state feedback. Pause autoplay/offscreen work where relevant and clean up observers/listeners/RAF loops on route changes. Prefer no animation over a blocking or nauseating effect. No essential action should depend only on hover.

## Verify
Use the browser to exercise the trigger and inverse. Inspect post-interaction/dense state, narrow viewport and reduced-motion setting. Measure animation positions/state changes when useful and inspect artifacts, focus loss, clipping and console errors. Screenshots alone cannot establish fluidity or reversibility; DOM time samples alone cannot establish aesthetic quality. Record both relevant types of evidence.

Read [motion recipes](references/recipes.md) when the corresponding decisions need deeper guidance.

## Targeted runtime context
When the actual payload includes `runtime/context.mjs` and a real source target is known, invoke `context --project <project> --target <file> --mode animate` through its `bin/prismora.mjs` before relevant changes. Preserve rule scopes and dispositions; report explicit pending pages/deferred domains instead of claiming full receipt. This is operation-based candidate routing, not proof of semantic relevance or model obedience. Do not guess DOM ownership; missing source mapping remains unknown. See the main [runtime bridge](../prismora/SKILL.md).
