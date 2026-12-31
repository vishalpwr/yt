---
name: react-native-guardrails
description: Senior React Native & Expo production guardrails — enforces design tokens, 60 FPS lists & animations, Android 15-17 Edge-to-Edge safe areas, and verification before completion. Load whenever creating or editing mobile screens, navigation, or native modules.
---

# React Native & Expo Production Guardrails

Apply these rules on every screen, component, and refactor in this mobile repository.

## 1. Before Writing Any Code
1. Read `AGENTS.md` and `design-tokens.md` in the repository root.
2. Inspect `src/components/` and `src/theme/` so you reuse existing primitives and tokens instead of creating duplicates.
3. State a concise 3–5 step plan before modifying multiple files.

## 2. Android 15–17 Edge-to-Edge & Safe Areas
- **Never** import `SafeAreaView` from `'react-native'`.
- Wrap the root app once in `<SafeAreaProvider>` from `react-native-safe-area-context` (`^5.0.0`).
- **Never** wrap the entire root navigator in a global `<SafeAreaView>` (creates black/white letterbox bars).
- Inside custom bottom tab bars, floating buttons, and scrollable screens, read `const insets = useSafeAreaInsets()` and apply `paddingBottom: insets.bottom` (or `insets.top` for custom headers).

## 3. 60 FPS Lists & Animations
- Wrap list item components in `React.memo` and pass stable `keyExtractor` and `renderItem` callbacks.
- Avoid inline `style={{ ... }}` or default `[]` / `{}` literals inside render loops — hoist constants to module scope.
- Animate layout & transform properties off the JS thread using `useNativeDriver: true` (supported for layout props via RN 0.89 Shared Animation Backend) or `react-native-reanimated`.

## 4. Modern React Native APIs (0.89+)
- Use the built-in `useAppState()` hook instead of manual `AppState.addEventListener` inside `useEffect`.
- Use global `structuredClone(obj)` for deep cloning instead of `JSON.parse(JSON.stringify(obj))`.
- On iOS, prefer Swift Package Manager (`npx react-native spm`) for new setups unless a required native dependency still needs CocoaPods.

## 5. Verification Checklist (Mandatory Before Finishing)
- [ ] Zero hardcoded hex colors or arbitrary spacing numbers outside `src/theme/`.
- [ ] Zero new npm packages installed without explicit user approval.
- [ ] `npx tsc --noEmit` exits with `0` errors.
- [ ] Both Light and Dark modes render cleanly with no clipped text or nav-bar overlaps.
