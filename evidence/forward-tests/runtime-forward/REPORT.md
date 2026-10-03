# Independent forward-use evaluation: asset lab

Executed against `http://127.0.0.1:4281/examples/asset-lab.html` in installed Chrome with Playwright, after reading the completed Prismora entry, browser and asset modules. Expectations came from the observed page and its actual local functionality; no expected defect list was supplied.

## Observed coverage

16 recorded interaction steps passed:

1. Desktop 1440×1000 load: supplied raster decoded at 1240×1268 and displayed separately from DOM headings/controls.
2. Pause and resume: `aria-pressed` and computed raster animation-play-state changed together.
3. Dialog opened; Escape closed it and restored opener focus.
4. Dialog close button closed it and restored focus.
5. Four tabs switched selected state and panel accessible label.
6. ArrowRight, End and Home changed tab focus/selection coherently.
7. Empty form submission: native valueMissing blocked success.
8. Short submission: native tooShort=true, valid=false; no success emitted.
9. Valid synthetic brief: explicit local-only success; no additional browser request.
10. Populated mobile at390×844: no document horizontal overflow.
11. Mobile menu opened, first link focused; Escape closed it and restored menu focus.
12. Mobile Try the lab navigation reached #lab and closed navigation.
13. Mobile dialog width350px fit390px viewport and restored focus.
14. Mobile320×800: no document horizontal overflow.
15. Reduced-motion: raster computed animationName was none.

The numbering groups the 16 individual recorded steps into related outcomes; `evidence.json` contains the exact records and references. Screenshots and DOM probes were inspected, including the desktop composition and mobile stacked layout. No functional defect was found in these covered states. No page errors or HTTP400+ responses were observed. Axe reported zero violations in the tested final mobile/reduced-motion state, not a claim of complete accessibility.

## Design/asset observations—not superiority proof

The sculpture is a supplied, decoded image with empty alt appropriate to its decorative role; real text, links, dialog, tabs and form remain DOM. Desktop places typography and raster in separate columns; mobile puts the explanatory text/actions before the image. The asset's intrinsic dimensions and reserved aspect ratio were observed. The raster is animated as a whole plate, not independent internal 3D geometry. Backend image-model identity was not verified by this exercise.

## Evidence and limits

`evidence.json` passed the local Python validator with SHA-256 checks for the page/asset sources and cited before/after DOM probes/screenshots. `interaction-log.json` retains sanitized request paths and executed actions. Probe truncation indicators are retained rather than presenting complete DOM capture as exhaustive product coverage.

Excluded: live backend/persistence, actual AI generation from form, generation-provider identity, hardware touch, browser matrix, full accessibility, long-term performance, and comparative aesthetic quality. Local-only behavior is stated in the UI and independently confirmed by no additional request for the successful synthetic submission. This is a forward-use exercise of the skills, not proof that a fresh Codex session has discovered/invoked the installed plugin, or that Prismora outperforms another system.

## Runtime integrated critique and repairs

Real tests exposed/covered these runtime risks:
- Interaction pass without `executed:true`: now rejected.
- Arbitrary JSON such as `{}` used as interaction proof: now rejected; typed DOM probes or a matching browser-interaction-log are required.
- Malformed top-level data/environment/coverage/artifact references: invalid, not a false pass.
- Source or artifact changes: stale/hash mismatch rejected.
- Screenshot-only interaction claims: rejected.
- Installer collision: all-or-nothing preflight, no existing skill overwritten.
- Package omission: plugin/marketplace manifests, examples and assets now included.
- Symlink package directory/manifest/dangling output link and obvious embedded key signatures: rejected.

Hash/schema validation checks consistency, not authenticity of arbitrary hand-authored reports. It cannot make forged records impossible. Secret checks are conservative heuristics, not a comprehensive DLP/security audit. Localhost alone cannot guarantee an application server has no Production effects; fixture/mock integration must be independently established.
