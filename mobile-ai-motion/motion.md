# motion.md — Mobile Animation & Spring Physics Guardrails

Read this file before implementing any transition, micro-interaction, bottom sheet, modal, or gesture in React Native / Expo.

## 1. Core Motion Rules
- **NEVER** use `withTiming` or linear easing for interactive UI elements (cards, sheets, drawers, tabs, press feedback). Always use **Reanimated `withSpring`**.
- **NEVER** chain animations with `setTimeout` or `setInterval`. Use Reanimated `withDelay`, `withSequence`, or worklet completion callbacks.
- **ALWAYS** run animations on the UI thread via `useSharedValue` + `useAnimatedStyle` worklets (or RN 0.89 Shared Animation Backend with `useNativeDriver: true`). Never trigger React re-renders per frame.
- **ALWAYS** forward gesture release velocity (`velocity: event.velocityY` / `event.velocityX`) into `withSpring` so flings and swipes feel physical.

## 2. Standard Spring Physics Tokens (`src/theme/motion.ts`)

```ts
export const SPRINGS = {
  /** Snappy taps, switches, pills, active tab indicators */
  snappy: { stiffness: 320, damping: 24, mass: 0.8 },

  /** Default interactive cards, expandable accordions, bottom sheets */
  interactive: { stiffness: 260, damping: 20, mass: 1 },

  /** Soft modals, hero reveals, gentle settle */
  gentle: { stiffness: 180, damping: 22, mass: 1 },
} as const;

export const MOTION_TIMING = {
  /** Stagger delay between list/card items (ms) */
  staggerMs: 40,
  /** Press-down scale feedback */
  pressScale: 0.96,
  /** Micro fade duration (ms) — only for opacity-only crossfades */
  fadeMs: 160,
} as const;
```

## 3. Interaction Checklist
- [ ] Touch-down gives instant tactile feedback (`scale: 0.96` with `SPRINGS.snappy`).
- [ ] Gestures track finger 1:1 on the UI thread and pass `event.velocity` on release.
- [ ] Staggered lists cap total stagger so items never feel sluggish (`Math.min(index, 6) * 40ms`).
- [ ] Respect `useReducedMotion()` for accessibility.
