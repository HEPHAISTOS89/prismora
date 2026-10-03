---
name: prismora-repair
description: "Reproduce and minimally repair observed visual/interaction failures, then retest affected web journeys and shared components; use Prismora repair."
---

# Specific failure → specific repair → observed retest
Do not immediately restyle the whole page. Recover a reproducible failure and its source of truth: rendered state, interaction, request contract, timing, viewport, role and fixture/live boundary.

For each issue record user impact, reproduction, expected/actual, likely source and falsifiable fix. If a detector flags a brand choice, inspect context before treating it as a defect. Preserve user intent and functional contracts. Separate inherited baseline failures from new changes; do not attribute an existing defect to this session without before evidence.

Trace from control to state/handler/service when functional; from DOM/computed layout to component/token/asset when visual. Check schema/status mismatches, stale disabled state, misleading success, inaccessible errors, overflow, focus loss and pending async operations. Test a hypothesis rather than blindly replacing components.

Apply the smallest coherent correction. Shared tokens/components need affected-route regression checks. Visual changes must be re-rendered in the failing viewport/state. Functional changes need the original action and its recovery/inverse path. Backend-sensitive defects may require safe integration evidence; mocked success cannot resolve a live backend claim.

A repair is proven only by the relevant observed retest; changed code or passing unrelated tests are insufficient. Track residual issues and exact blocked proof, then continue authorized useful work. Do not suppress errors, weaken tests or globalize accessibility exemptions merely to make results green.

## Targeted runtime context
When the actual payload includes `runtime/context.mjs` and a real source target is known, invoke `context --project <project> --target <file> --mode repair` through its `bin/prismora.mjs` before relevant changes. Preserve rule scopes and dispositions; report explicit pending pages/deferred domains instead of claiming full receipt. This is operation-based candidate routing, not proof of semantic relevance or model obedience. Do not guess DOM ownership; missing source mapping remains unknown. See the main [runtime bridge](../prismora/SKILL.md).
