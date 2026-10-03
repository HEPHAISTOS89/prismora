# Creator workspace: bounded creation contract

## Brief interpreted
“Refais mon portail de commissions créateurs, je veux un rendu premium et plus clair, où on sait ce qui est vérifié et ce qu’on peut faire ensuite.”

This is a private standalone local creation exercise, not an edit/deployment of Protly's real Creator portal. Preserve a sober teal/green identity. Make record/evidence interpretation and next actions dominant; avoid decorating an operational surface as a marketing poster.

## Decisions
- Three distinct summary scopes: verified USD86.40, pending USD34.20,1 unknown-amount record excluded from money totals.
- A commission ledger is the main work surface. Status filters, text search, sort and record review support work rather than decorative metrics.
- Evidence-first next action points to two pending records. Verified does not promise payment or eligibility.
- Detail modal separates attribution from receipt evidence and offers a local-only review note. Note saving does not change verification status.
- CSV contains only visible records, numeric USD values and explicit status. Unknown amounts remain blank—not0.00.
- Mobile retains every record field as a labeled record layout, rather than hiding date/source/status/action columns.
- System sans typography and tabular numerals keep operational data readable. Semantic surfaces/statuses use teal, warning brown and unknown gray with explicit text and symbols, not color alone.
- No generated image: imagery would compete with evidence/ledger work. The image-generation capability is intentionally not exercised on this surface. No claimed model identity.
- No gratuitous animation. Reduced-motion CSS preserves static behavior; modal and focus paths use native semantics.

## Explicit assumptions
Sample period September2026; USD only; five synthetic records;30% illustrative commission rate. These are fixtures, not current Protly business rules, balances or eligibility. English UI is a declared prototype locale choice consistent with the English portal-lab vocabulary; production localization was not implemented or decided by this exercise. Synthetic sample identity is Alex / SAMPLE-ALEX. There is no authenticated user.

## Observable acceptance
Inspect desktop1440×1000/mobile390×844/mobile320×800. Filter/search/sort real records; recover empty state; inspect every record; reject/accept review notes; prove session-only retention/reset; complete both dialog close paths; keyboard Tab/Escape focus; mobile navigation destination/reversal; download and inspect CSV; no external browser requests or backend writes. Observe text/positions/overflow in the actual render. Accessibility diagnostics are bounded, not exhaustive.

## Not implemented
Real auth, OTP, RevenueCat/Supabase integration, live attribution/receipts, persistence, support submission, payouts, payment scheduling or eligibility rules. No production account data, API calls or deployment. This is not a Prismora-versus-baseline comparison.
