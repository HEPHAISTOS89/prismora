---
name: prismora-assets
description: "Generate and integrate original web raster assets with native image tools, crop/layer/motion planning and provenance; use for Prismora assets or asset-led design, not simple vector edits."
---

# Generated imagery is a first-class production capability
Prismora can make image generation central to web direction: atmosphere, product presentation, illustrations, textured plates, cutouts and independently animated layers. Use it when those assets add expressive or explanatory value. Do not force decorative imagery into dense operator screens. Real product data/UI must stay faithful.

## Discover before promising
Inspect actual image tools and their documented arguments. Use built-in native generation/editing by default when available, without asking for an API key. The user's desired "image 2.5" is a requested capability, not proof of the backend identity. Record `requested_model`; set `reported_model` only from actual tool metadata, otherwise null/unknown. Do not silently select another paid API/model or invent unsupported size/path/mask controls.

Read the host's imagegen skill for the chosen tool. Preserve its transparency/edit-reference rules and wait until real completion. Use the official CLI only when explicitly authorized and available, never a one-off secret-bearing runner. A generation attempt is not a generated artifact.

## Design the asset before generating
Specify role and consuming component, subject/metaphor, style/material/light, palette relationships, desktop ratio, mobile crop/focal point, negative space for DOM content, alpha needs, independently moving parts, maximum display scale/weight, invariants and avoid list. Set exact text only when text genuinely belongs inside the image; UI labels/buttons and most headings remain DOM.

A concept comp guides composition but is not the shipped interactive page. Extract or generate separate assets for implementation. A flattened picture cannot animate its subjects independently; plan foreground/midground/background plates, masks or native vector/code elements. Never mislabel a raster as editable 3D. Prefer code/SVG for simple geometry and existing coherent icons.

## Inspect and integrate
Actually view generated output: subject, unwanted artifacts/text, alpha edge, visual coherence, crop flexibility, focal point and repeat seams if texture. Iterate a specific failed property rather than endlessly regenerating. Keep selected outputs in the project, not only an ephemeral host cache. Use stable versioned filenames and relative consuming paths; never overwrite user assets without scope.

Record provider/tool result, requested/reported identity, prompt/provenance (no secrets), file hash, dimensions/alpha, consuming path, crop positions, alt/decorative semantics and layer/motion role. Preserve original and create optimized derivatives through authorized media tooling; image editing uses the native image tool unless the user requests another method. Check actual network size, decode, layout stability, mobile crop and static/reduced-motion render.

If native generation fails, keep the task honest: show the failure and either use an already-authorized alternate medium or report the capability blocker. Do not replace a requested raster with a CSS placeholder and call generation done.

Read [asset planning](references/asset-plan.md) for layer and integration examples.

## Targeted runtime context
When the actual payload includes `runtime/context.mjs` and a real source target is known, invoke `context --project <project> --target <file> --mode assets` through its `bin/prismora.mjs` before relevant changes. Preserve rule scopes and dispositions; report explicit pending pages/deferred domains instead of claiming full receipt. This is operation-based candidate routing, not proof of semantic relevance or model obedience. Do not guess DOM ownership; missing source mapping remains unknown. See the main [runtime bridge](../prismora/SKILL.md).
