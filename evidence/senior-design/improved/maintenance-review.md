# Operational case: coordinator inspection

Source: `benchmarks/senior-design/improved/maintenance-desk.html`. This case was authored by the coordinator after the independent worker hit a usage limit. It is an integration demonstration, not a blind or independent generation comparison.

Observed the actual 1440px and 390px screenshots. The initial operational page used a two-line marketing-style slogan and oversized row spacing. Those choices displaced the work and did not fit the dense task brief. Preserved `maintenance-first.html`; replaced the heading with the actual task name and tightened desktop row spacing. The main specimen remains ordinary Inter as explicitly required; no anti-generic font substitution. The logo size was reduced to avoid awkward sidebar wrapping.

The task table preserves subject/location, priority, state and date. At mobile widths it becomes labeled records instead of removing columns. Priority includes a word; status has text, not color alone. Search and state filter precede records. A native modal exposes detail and state editing. Outcomes explicitly remain local and reset on reload.

`check-maintenance.mjs` executed at 1440/768/390/320 with no document overflow, actual keyboard open/Escape/focus return, state edit, focus recovery after rerender, filter, empty search and restored results. Inter was checked through document.fonts after fonts.ready. Axe reported no violations in the scanned state; its incomplete contrast result refers to the decorative aria-hidden house mark (non-text glyph), not a completed universal accessibility audit. The mark is not needed to identify the product.

Harness corrections are not product fixes: Axe initially required explicit browser.newContext(); focus after dialog close is asynchronous, so the assertion was changed to await the observed focus condition rather than assert before the close event.

Limits: local Chromium only; no real backend/persistence, real device, representative users, exhaustive state accessibility or independent aesthetic ranking. This deliberately calm operational design is not evidence of artistic superiority. The workshop/cultural examples must carry different visual propositions rather than reuse its table structure.
