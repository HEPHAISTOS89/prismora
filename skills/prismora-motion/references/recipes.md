# Purposeful motion recipes

Choose the simplest existing-stack mechanism. Native CSS/Web Animations are often enough; GSAP is useful for coordinated timelines when already available or justified. A motion library is not art direction.

## State transition
Trigger: actual user action. Change: clear connection between old/new state. Duration: short enough not to delay the task; tune on the real page. Animate opacity/transform, with a stable accessible DOM state. Never communicate success with movement before the underlying outcome is confirmed.

## Generated plate composition
Keep each moving plane as a separate asset or code layer with reserved dimensions. The actual picture's internal subjects are not independently editable merely because JS moves its outer element. Use restrained translation/rotation/opacity for a raster plate; avoid elastic warping or fake3D claims. Verify seams/crops and overlapping hit regions at narrow width. Decorative plates don't intercept pointer input.

A bounded original Web Animations pattern for a decorative supplied plate:

```js
const media = matchMedia('(prefers-reduced-motion: reduce)');
let animation;
function sync() {
  animation?.cancel();
  animation = undefined;
  if (!media.matches) animation = plate.animate(
    [{ transform:'translateY(0)' }, { transform:'translateY(-8px)' }, { transform:'translateY(0)' }],
    { duration:7000, iterations:Infinity, easing:'ease-in-out' }
  );
}
media.addEventListener('change', sync);
sync();
// Wire a real pause/resume control; preserve chosen state when rebuilding.
function dispose() { animation?.cancel(); media.removeEventListener('change', sync); }
```

The snippet is a mechanism, not a complete accessible feature. Implement persistent pause state, its label/pressed state, lifecycle cleanup and static initial render in the consuming component; test them. SSR must not access matchMedia before mounting.

## Scroll narrative
Only use when progression genuinely helps explain a subject. Preserve reading and normal scrolling; scroll-scrubbed content must remain understandable without animation. Reserve layout space and avoid hidden content if initialization fails. Do not scroll-hijack a dashboard. If a timeline or observer is used, remove it on unmount/navigation.

## Drag/direct manipulation
Feedback should track the user's object rather than play a cinematic sequence. Provide an equivalent keyboard/control path, explicit bounds, reversible state and canceled-interaction behavior. Test pointer capture loss and mobile scroll conflicts. Don't use a decorative animation as evidence that drag functionality exists.

## Verify motion
Record trigger, state, geometry/amplitude, actual duration/easing, pause/reversal, reduced-motion result and lifecycle. Inspect at least initial, changed and settled states, not only final screenshot. Watch CPU/network where it matters, but report performance numbers only from observed measurements. Novelty without clarity, delight or explanation is a reason to remove motion.
