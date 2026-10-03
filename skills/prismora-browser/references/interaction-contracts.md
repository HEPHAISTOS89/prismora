# Interaction contracts for real browser use

Test the actual implemented control's semantics. The following is a coverage menu, not a requirement to test unrelated components on a tiny task.

| Component | Actions | Observe | Important failure state |
|---|---|---|---|
| Link/button | Pointer and keyboard activation | Correct destination/state, focus, feedback | No-op, wrong target, repeated action, disabled explanation |
| Disclosure/menu | Open/close, Escape, navigate | Expanded state, visible items, correct focus | Mobile trap, offscreen items, stale expanded state |
| Form | Empty, invalid, valid, correction | Specific error tied to field; pending/success from real contract | Invented success, duplicated submit, value loss, ambiguous retry |
| Select/filter | Change, clear, combine | Rows/count/URL reflect scoped filter | Empty filtering mistaken for empty database |
| Dialog | Open, close, Escape, keyboard traversal | Name, focus containment, return focus, reachable actions | Background action, hidden close, lost context |
| Tabs | All tabs, Arrow/Home/End as implemented | Selected state and corresponding panel/name | Decorative tabs with identical content or hidden active controls |
| List/table | Sort/filter/page/expand record | Correct record identity, preserved labels, horizontal container | Different currencies summed; stale page numbers; privacy leakage |
| Search | Type, no result, clear, keyboard select | Query scope and exact destination; loading/results | Global search claimed but only current page filtered |
| Async data | Loading, error, empty, partial, success | Guidance based on actual state and source provenance | Error shows "all clear"; stale data treated as current |
| Account/access | Signed-out/forbidden/expired as scoped | Safe return route and recovery | Flash of protected content or endless loading |
| Asset/motion | Decode/crop, pause/resume/reduced motion | Real plate dimensions, DOM controls, stable layout | Screenshot replaces controls; motion cannot be stopped |

For each journey record starting state, prerequisite, action, expected destination/state, actual outcome and evidence. A click event proves an attempted click, not success. A submitted request proves payload dispatch, not server persistence. A route heading proves that surface rendered, not every action on it.

## Error recovery is part of design
When data is unavailable, never infer zero, success or readiness from an empty fallback array. Separate unknown from empty. Retain safe user input when appropriate; explain what was not changed. Retry should retry the relevant operation and show its new result. Disable consequential actions only where the contract requires it; don't make everything inaccessible as a substitute for error handling.

## Visual-state inspection
Capture initial and changed states. Inspect target and related component groups, not just the hero. Use max-count diagnostics with truncation disclosed. Test dense/open/populated states at narrow width; a clean empty screenshot is weak responsive proof. Combine screenshots, DOM measures, source inspection and actions; none alone establishes the whole experience.

## Performance and access checks
Automated axe findings are diagnostics, not complete accessibility certification. Measure actual assets/network and inspect reduced-motion/focus. Use performance metrics only if genuinely measured in a declared environment; don't report plausible Core Web Vitals as results. Local desktop emulation does not prove hardware touch, browser matrix or live MFA/Store behavior.
