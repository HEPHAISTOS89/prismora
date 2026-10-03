# Independent Prismora creation: Creator commission workspace

## Deliverable

`examples/creator-workspace-lab.html` is an original DOM-first standalone local prototype. It was created from the vague Creator commission brief after reading Prismora's entry/brief/build/direction/browser guidance and relevant technical/evidence references. It is not a screenshot reskin of the other asset lab, nor a change to the actual Creator portal checkout.

The work surface is a ledger with truthful synthetic verified/pending/unknown states, clearly separated USD totals, searchable/filterable/sortable records, evidence details, validated local review notes, real visible-record CSV downloads, and a contextual next action. Every navigation item reaches a section. No generated image was used: illustration would displace the operating task rather than explain it.

`DESIGN-CONTRACT.md` documents assumptions, scope and non-implemented integrations. The final source hash is in `checkpoint.json` and each final journey's source_files.

## Actual final checks

Real installed Chrome/Playwright, localhost4281, synthetic data only:
- Desktop1440×1000:22 recorded semantic steps passed.
- Mobile390×844:24 steps passed.
- Mobile320×800:24 steps passed.
- Six additional recorded checks passed: keyboard Tab order; all five records' dialog identity/status + Escape focus restoration; pending-only CSV contents; unknown CSV blank amount; reload clearing session notes; all three mobile navigation destinations.
- The valid-note path leaves commission status Pending. The invalid-note path exposes a specific useful error and recovers.
- Empty search offers Reset filters and disables export; reset restores all5 records.
- Actual downloaded pending CSV contains18.00 and16.20 in commission_usd; unknown export contains an empty amount, not zero.
- Extra network observation recorded only initial/reload local HTML GETs. No form, payout, or remote API request occurred.
- Actual full-page screenshots and DOM probes were inspected. No document horizontal overflow was observed at1440/390/320.
- Axe after fixes: zero violations in initial desktop390320 and320 dialog-open states. Automated color-contrast remained incomplete on the initial states. A separate rendered solid-background text diagnostic measured14 color/background role pairs; all met their applicable threshold (lowest normal-text ratio5.30). It does not cover every placeholder/pseudo-element/alpha overlay or certify complete accessibility.
- All four current evidence JSONs passed the Python evidence validator with matching final source/artifact hashes and structured interaction proof.

Current records: `journey-desktop/evidence.json`, `journey-mobile390/evidence.json`, `journey-mobile320/evidence.json`, `extra-evidence.json`. Preview images: `desktop-final.png`, `mobile390-final.png`, `mobile320-final.png`.

## Defects found and repaired

1. **Desktop mobile-menu visibility:** initial render showed Menu beside full desktop navigation because later `.button` display overrode the earlier `.menu-button` rule. Fixed with scoped `.button.menu-button` display rules. Final desktop has only the full navigation; mobile menu interaction passed at390/320.
2. **Filter target height:** initial filters were36px at desktop/mobile390. Increased minimum height to44px, preserving record density and narrow wrapping. Final mobile filter/search/reset paths passed.
3. **Boundary outside landmarks:** Axe reported the local/synthetic disclaimer outside page landmarks. Converted it to a named complementary landmark. Retested Axe at1440/390/320 and dialog-open: region violation cleared.

A forward-test harness error initially used browser.newPage with Axe's multi-page requirements; corrected the harness to explicit browser.newContext and re-executed. This was a test setup failure, not presented as an application defect or successful check.

Pre-fix screenshots/probes and superseded runs are retained under this directory/`before/`. Those old fingerprints are intentionally not current-source proof. No superseded pass is used to claim final completion.

## Limits

No live financial verification/auth/payout/backend, persistent notes, multilingual implementation, hardware-touch, full browser matrix, exhaustive accessibility, extreme arbitrary-length input stress, production usability study or aesthetic-superiority evidence. “Premium” is the chosen restrained composition/type/status treatment, not a certified score. Hash/schema validation checks consistency; it cannot authenticate arbitrary forged reports. Standalone fixture strings are trusted constants; a future real API integration requires appropriate validation/escaping and authorization.
