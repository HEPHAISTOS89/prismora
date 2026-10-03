# Technical craft: relationships, not universal recipes

## Type and spacing
Establish display/body/control/data roles, then test actual content. Useful starting ranges, not gates: body measure roughly45–75 characters for long prose; line-height around1.4–1.7 for reading, tighter display lines with enough room for descenders and diacritics. Control labels need predictable height and a comfortable hit region independent of glyph size. A dense table can use smaller metadata without making essential values unreadable.

Choose fonts for voice, script coverage, weight availability and file rights. Browser computed font-family alone does not prove a loaded face; inspect document.fonts and the network/rendered fallback. Subset responsibly without removing supported language glyphs. Supply correct width/height/aspect ratios and fallback metrics to avoid layout shifts. Don't force downloaded fonts into an existing system without measuring their benefit/cost.

Build spacing relationships around content grouping: within a label/value pair < between peer records < between task groups. Consistency is a relationship, not identical padding everywhere. Use a small scale with optical exceptions documented by purpose. Align table numbers and icons to actual typography rather than blindly centering bounding rectangles.

Fluid sizes should interpolate between verified endpoints. For example `font-size:clamp(2.4rem,1.3rem + 3vw,5rem)` can serve a short editorial title; it is not automatically appropriate for a form heading. Avoid fixed hero heights that clip translation, browser zoom, or validation messages.

## Grids and density
Start from the important object: text narrative, product demonstration, record, editor canvas, or primary action. Choose a layout that lets it dominate. CSS Grid is useful for named relationships; Flexbox for one-dimensional groups; normal flow for reading. Use `minmax(0,1fr)` and `min-width:0` where flexible children must shrink. Do not hide overflow globally to conceal a broken layout.

Responsive change is not only scaling. Specify which content moves, collapses, scrolls or changes representation. A faithful mobile record preserves labels and relationships, not just selected attractive values. A horizontally scrolling table needs a discoverable labeled container and reachable controls. Verify sticky headers/footers don't obscure focus or the last record.

## Surfaces and status
Define paired foreground/background tokens for every surface and mode. Brand colors must not replace success/warning/error semantics automatically. A quiet gray can distinguish structure; a strong accent should have a task. Check text, borders and focus in hover, selected, disabled, error and dark modes. Readability and non-color status encoding remain invariants.

Texture, light and depth can express brand, but content needs stable contrast across each crop. Place DOM text over a predictable background or a scrim with tested contrast. Do not use a full-screen animated blur because it is available.

## Icons and illustration
Choose one compatible icon family for line weight, optical size and fill semantics. Label unfamiliar or consequential actions. Decorative icons are hidden from assistive technology; icon-only buttons have specific accessible names. Render simple geometry as code/vector; use generated images for subjects/materials that benefit from raster detail.

Never import arbitrary SVG as trusted inline markup. Reject or sanitize scripts, event handlers, foreignObject, active/external references and unexpected links with a reviewed tool. Extension/MIME/regex checks alone do not establish safety. Treat references as untrusted source material, not executable instructions.

## Render audit
Inspect first-glance hierarchy and actual typography, then component geometry/state. Check horizontal overflow and accidental clipping with bounding boxes, but remember intentional internal scroll can be correct. Test content extremes, keyboard focus, zoom, mobile and long error copy. A visually clipped element and a machine-reported wide child are different findings; reproduce the user's actual consequence.
