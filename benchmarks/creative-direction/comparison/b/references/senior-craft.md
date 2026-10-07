# Senior craft: compose, then resolve the relationships

Use this method for substantial new surfaces and redesigns, or when several design domains conflict. A bounded fix uses only the affected relationship. The compact domain recipes in [craft.json](craft.json) are canonical runtime guidance; this reference explains how to use them together. Neither is a style template or a certificate of quality.

## 1. Make a proposition that belongs to the product

Start with the visitor's task, actual content and constraints. Choose the object that should dominate: a story, a product demonstration, a record, a workspace, an image or an action. Write one internal sentence connecting it to the intended experience:

> A repair workshop should feel like a useful neighborhood noticeboard: the reader meets the activity, then compares sessions and books locally; the calendar is not buried beneath an unrelated technology hero.

This is a hypothesis, not a required noticeboard aesthetic. An operational review queue needs a different proposition: comparison, status and next action can dominate before brand expression.

If direction is genuinely uncertain, compare a small number of structurally different hypotheses. Vary reading order, dominant region, narrative, density or image role; a palette swap is not a new direction. Choose using task clarity, identity, content fit and feasibility. If the user has already selected a direction, refine it instead of reopening the decision.

## 2. Resolve one representative slice before scaling

Use actual content in a slice containing the primary heading, a paragraph or record, primary and secondary actions, relevant status, and a representative icon/media element. Include a long label or dense state. Inspect the slice at narrow and wide widths before repeating its patterns across routes.

Keep a short working decision set in the existing authorized design notes (or in chat for small tasks):

| Relationship | Decision must specify | Observation that can disprove it |
|---|---|---|
| Hierarchy | Dominant object, reading order, subordinate information | First glance follows decoration rather than task |
| Type | Roles, family/weights, size/leading/measure relationships | Real heading wraps badly; fallback or numerals break alignment |
| Color | Canvas/ink, action and status pairs, intended accent role | Actual hover/image/error surface fails contrast or semantic clarity |
| Rhythm | Grouping distances, alignment anchors and density | Peer records feel unrelated; a label sits closer to the wrong value |
| Icon language | Family/style, optical size/weight and labels | Equal boxes contain unequal visual weights or unclear meanings |
| Media | Semantic role, rights, crop/focal point and text relationship | Mobile crop loses subject; asset competes with the primary action |
| Adaptation | Meaning-preserving reorder/disclosure/scroll behavior | Mobile preserves colors but loses identity, labels or action priority |
| States/motion | Outcomes, focus/recovery, trigger/inverse/reduced motion | Polished initial view conceals a broken or ambiguous journey |

Do not create another mandatory store or ask the user to fill this table. It is the designer's compact reasoning contract. Preserve existing product/design documents; no duplicate source of truth.

## 3. Tune details in relation to their neighbors

### Typography

Test a proposed family with the actual language, accented capitals, longest title, body paragraph, labels and numerals. Select for voice and legibility, not prestige. A single family with meaningful role contrast can be stronger than an arbitrary serif/sans pairing. If pairing, define who leads and who supports; avoid two faces competing in the same role.

Tune line height and tracking after the size/weight choice. Inspect rag, widows and awkward wraps at content breakpoints; avoid brittle manual breaks. For data, test tabular numerals and currency/date alignment. Inspect both loaded and fallback fonts; a CSS family declaration is not loading proof. Preserve any mandated brand font.

### Color and material

Develop color as paired roles, not a swatch list. Test ink on canvas, text on raised surface, action text on action fill, status text on status fill, and focus against neighboring surfaces. The accent should have a job. A calmer direction can reduce the *area and number* of accents without reducing required contrast.

Check composed colors after transparency and image cropping, not just token values. OKLCH can help explore relationships, but equal lightness and attractive swatches do not prove accessibility. Use the project's supported color syntax; adding a color library is not necessary to choose a palette. Keep status labels/shapes independent of hue.

### Space, edges and icons

Compare a record's internal distances with the distance to the next record. Align actual content anchors rather than every outer box. Examine border weight, radius and shadow together: each should clarify grouping or depth. Remove a redundant enclosure before inventing a fifth surface treatment.

For icons, inspect actual glyph weight at the rendered control size. Equal 20px boxes do not guarantee optical equality. Reuse the existing coherent family; adjust supported stroke/weight/optical-size parameters rather than mixing libraries. Align with adjacent cap/x-height as appropriate. Check hit area separately from icon dimensions. Label consequential or unfamiliar actions; a tooltip is not the only discoverable name.

### Imagery and motion

Use imagery where subject, material or atmosphere contributes to the proposition. Choose aspect ratio and crop from the layout, not from an arbitrary generator output. Keep text and controls semantic. Use original vector/code for simple diagrams and real image generation for appropriate raster roles; do not call CSS shapes a generated photograph.

Motion should explain a relationship or carry a focused expressive idea. Tune one transition in context, including interruption and the inverse, before propagating it. Reduced motion preserves state and comprehension. Do not add motion to satisfy a domain checklist.

## 4. Translate ordinary feedback without moving design work to the user

| User says | Working hypothesis to try | Preserve / falsify |
|---|---|---|
| “More premium / more polished” | Reduce competing emphasis; resolve type hierarchy, crops and optical alignment | Do not assume black/gold, thin text or empty space; verify task remains obvious |
| “Warmer / more human” | Adjust language, image subject/material, rhythm or palette temperature in a focused slice | Do not invent testimonials, people, photos or trust signals |
| “Less cluttered” | Remove redundant enclosure and repetition; group related information and demote metadata | Do not remove required data or make repeated work slower |
| “More lively” | Try a stronger composition/accent or useful interaction feedback | Do not activate every animation or sacrifice reduced motion |
| “Too plain” | Strengthen the product-specific dominant idea or a quieter second-read detail | Ornament without product meaning is not specificity |
| “Easier to use” | Clarify next action, labels, choices and recovery | A softer palette or bigger radius alone does not address usability |

Show the focused before/after when the meaning is uncertain. Explain in ordinary language what changed and why. Ask only for unknown facts/preferences that materially affect the outcome; do not require users to choose kerning, easing, icon libraries or hex codes.

## 5. Judge the render in three passes of attention, not three ceremonies

Use one integrated inspection:

1. **First glance:** identify what leads, what the page is for and what to do next. Does this fit the proposition?
2. **Reading and work:** follow actual content and the primary journey; inspect dense/long/empty/error states, keyboard and responsive transformations.
3. **Close craft:** check typography, color pairs, spacing/alignment, icon weight, crops and state transitions where they affect the result.

Record concrete defects, fix a coherent batch and retest affected paths. A detector can locate a candidate; the rendered context decides whether a visual choice harms this surface. No sum of checkbox ticks or rule counts becomes an aesthetic score. Stop speculative embellishment when the intended experience is established and material defects are resolved; do not stop necessary repairs because a discretionary polish limit was reached.

Delivery names what was actually inspected, what changed, what worked and what remains unproven. A good synthetic specimen demonstrates integration, not universal model superiority or backend success.
