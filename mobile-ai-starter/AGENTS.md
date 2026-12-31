# AGENTS.md — Mobile App Engineering Guardrails

Read this file completely before planning, creating, or modifying any code in this repository.

## 1. Locked Tech Stack
- **Framework:** React Native (0.89+ / Expo SDK 54+)
- **Language:** TypeScript with `"strict": true` (zero `any`, zero `@ts-ignore`)
- **Navigation:** Expo Router (file-based) or typed React Navigation — never mix both
- **State & Storage:** Zustand for global state + MMKV / AsyncStorage for persistence
- **Styling:** `StyleSheet.create` (or NativeWind if configured) reading exclusively from `src/theme/tokens.ts` (see [design-tokens.md](./design-tokens.md))
- **Safe Areas:** `react-native-safe-area-context` v5+ (`<SafeAreaProvider>` at root, `useSafeAreaInsets()` inside screens/tab bars)

## 2. Folder Architecture
Keep every module separated by responsibility:
- `src/screens/<feature>/` — thin screen orchestrators only (no business logic)
- `src/components/common/` — atomic reusable UI primitives (`Text`, `Button`, `Card`, `Header`, `IconButton`)
- `src/components/<domain>/` — memoized feature components
- `src/store/` — Zustand stores with typed actions and explicit persistence
- `src/services/` — API clients, analytics, storage, and native integrations
- `src/theme/` — theme provider + design tokens matching `design-tokens.md`
- `src/utils/` — pure TypeScript helpers (zero React / RN imports so they stay 100% unit-testable)

## 3. Hard Bans (Never Do These)
- **NEVER** install new npm packages without asking first and verifying React Native / Expo compatibility.
- **NEVER** hardcode raw hex colors, random spacing numbers, or unscaled font sizes inside screens or components.
- **NEVER** duplicate an existing component (`Card2.tsx`, `NewButton.tsx`) — check `src/components/` first and extend cleanly.
- **NEVER** use core `SafeAreaView` from `'react-native'` (broken bottom insets on Android 15–17 Edge-to-Edge) or wrap the whole app in a global `SafeAreaView` (causes letterbox bars).
- **NEVER** hardcode API keys or secrets inside client source files.

## 4. Performance & Mobile Craft Rules
- Memoize list/grid row components with `React.memo` and keep inline object/array props out of `FlatList` / `FlashList` `renderItem`.
- Use `useNativeDriver: true` (or Reanimated worklets) for animations — keep heavy work off the JS thread.
- Use `useAppState()` and global `structuredClone()` (built into RN 0.89+) instead of manual `AppState.addEventListener` boilerplate or `JSON.parse(JSON.stringify())`.
- Support both **Light** (default) and **Dark** themes cleanly via `useTheme()`.

## 5. Agent Workflow & Verification
1. **Plan First:** For any non-trivial feature, outline the exact files to create/edit in 3–5 bullet points before touching code.
2. **Scoped Changes:** Keep edits focused on the requested screen/feature — do not silently refactor unrelated files.
3. **Verify Before Done:** Run typechecking and tests before reporting completion:
   ```bash
   npx tsc --noEmit
   npx eslint .
   ```
4. **Visual Check:** Confirm the screen renders cleanly on iOS Simulator / Android Emulator (including status bar, bottom tab bar insets, and dark mode).
