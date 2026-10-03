# Coverage without pretending omniscience
1. Inventory all routes/components requested. Use source route declarations and observed links to cross-check; aliases/dynamic templates/auth utility pages are explicit categories.
2. For each surface list regions and controls; each meaningful control needs a behavior expectation. Hidden disclosure contents and dialog-open states are separate rows. Externals may be destination-inspected rather than submitted.
3. Define state families: initial/populated, empty, pending, recoverable error, success, disabled, unauthorized and signed-out when applicable. Do not label impossible/not-applicable states as tested.
4. Pick viewports based on actual layout risks: narrow touch, regular desktop, intermediate navigation transition; content zoom/orientation when relevant. Report exact dimensions. Do not claim every device tested.
5. Primary task gets end-to-end action proof. A dashboard read-only metric may get read/inspect/filter evidence instead of a fabricated submit. Forms get rejected/accepted input and recovery, isolated if sensitive.
6. Use actual browser semantic actions and assertions. Collect visual proof after interaction, in the densest state, at mobile widths. Portable DOM probes complement—not replace—judgment.
7. Findings include repro + source + fix + retest. Coverage gaps remain visible; checks fail for missing required evidence, not for unimplemented optional aesthetics. No fake zero-error certificate if console/network were not collected.

For Admin/Creator portal fixtures: use synthetic identities and intercept data endpoints before navigation. Reject unmocked external requests. Financial mutations are fixture payload assertions, never actual payouts. OTP/MFA fixture UI does not prove delivery/security/auth production. Preserve all baseline roles/permissions.
