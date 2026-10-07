---
name: prismora-build
description: "Create or structurally redesign web experiences in the existing project stack, coordinating direction/assets/motion and browser-tested user journeys; use Prismora create or redesign."
---

# Build the intended experience, not a mock picture
Read project instructions, manifests, routes, tokens and similar components before modifying code. Preserve stack, architecture, data contracts, auth and permissions; do not scaffold over an existing application. Read version-matched local framework guides where the repo requires it.

## Define the authorized batch
Choose target routes/components and invariants. Redesign may change hierarchy, section sequence, navigation and interactions if authorized; cosmetic-only tasks may not. Preserve needed functions and truthful product content, not necessarily a flawed current arrangement. Protect unrelated work and Production; isolate experiment copies/branches.

## Shape and production path
Use brief + direction as needed. When creative direction is open, use direction’s [constructive creativity method](../prismora-direction/references/creative-direction.md) before repeating a layout. Select a concept by inspecting a representative rendered slice, not by collecting mood adjectives. For substantial new or redesigned surfaces, first use direction’s [senior craft method](../prismora-direction/references/senior-craft.md): choose the dominant object and test a representative content/action slice before scaling its relationships. Then apply direction's [combined anti-slop floor](../prismora-direction/references/anti-slop.md) before implementation and check its relevant findings in the actual render. Choose asset-led, code-first or hybrid according to what carries the experience. Generate original imagery through the assets skill if its role is material; a full-page raster comp is never the implementation. Establish canonical tokens, reusable patterns and specific exceptions. Do not mix unrelated design systems in each section.

Implement responsive states with real links, forms, semantics and honest outcomes. Every control has a defined effect, loading/disabled/error behavior and next step. No dead CTA, fake success/persistence, placeholder navigation or unlabelled mock. Make deterministic local fixtures explicit when backend access is absent.

## Verify incrementally
Run affected type/lint/build/unit checks and the browser workflow. Use a meaningful slice early (primary surface + action), then complete the target. Compare rendered composition against the selected direction and verify interactions across risk widths and states. A passing build does not certify appearance or usefulness.

Review the fullest real content state, empty/error paths and keyboard flow. Repair material defects, then recheck their affected shared components. Do not insert a generated illustration into an operational screen merely to demonstrate that imagegen worked; use a suitable onboarding, campaign or independent lab surface.

## Deliver
Provide actual changed surfaces, screenshots where helpful, observed journeys, local/mock/live boundaries, fixes and missing proof. Keep the source editable. No deployment, purchases, account changes or irreversible backend actions implied by creating a design. User-facing output stays concise; detailed coverage can be an artifact.

## Preserve invariants in a refonte
Keep authorized URLs/deep links, analytics semantics, consent, accessibility, data provenance, brand constraints and working business/auth contracts. Change them only if the user authorizes that scope. Separate surface improvement from backend migration. Before a large visual batch, state what survives and which structural design decisions change.

## Targeted runtime context
When the actual payload includes `runtime/context.mjs` and a real source target is known, invoke `context --project <project> --target <file> --mode <create-or-redesign-as-requested>` through its `bin/prismora.mjs` before relevant changes. Preserve rule scopes and dispositions; report explicit pending pages/deferred domains instead of claiming full receipt. This is operation-based candidate routing, not proof of semantic relevance or model obedience. Do not guess DOM ownership; missing source mapping remains unknown. See the main [runtime bridge](../prismora/SKILL.md).
