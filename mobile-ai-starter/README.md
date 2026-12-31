# Mobile AI Starter — 3 Guardrail Files for Vibe Coding React Native & Expo Apps

Stop letting AI coding agents turn your mobile app into spaghetti by prompt #10. Drop these 3 files into your React Native / Expo repo root before writing a single line of code.

> Featured on **[@vishalpwr](https://www.youtube.com/@vishalpwr)** — *"Stop Vibe Coding Mobile Apps Without These 3 Files"*

## Folder Structure

```text
mobile-ai-starter/
├── README.md
├── AGENTS.md                                      # Core architecture rules & hard bans (Cursor, Codex, Antigravity, Windsurf)
├── CLAUDE.md                                      # Claude Code entrypoint referencing AGENTS.md
├── design-tokens.md                               # Single source of truth for colors, spacing, radius & typography
└── .agents/
    └── skills/
        └── react-native-guardrails/
            └── SKILL.md                           # Drop-in Agent Skill for 60 FPS RN, Edge-to-Edge & verification
```

## Quick Setup (30 Seconds)

### 1. Copy the starter files into your project root
Copy `AGENTS.md`, `CLAUDE.md`, `design-tokens.md`, and `.agents/` into the root of your React Native or Expo repository.

### 2. Install community Mobile Agent Skills
```bash
# Official Expo Agent Skills (Expo Router, Config Plugins, EAS workflows)
npx skills add expo/skills

# Vercel Labs React Native Skills (FlatList/FlashList, Reanimated, native perf)
npx skills add vercel-labs/agent-skills --skill vercel-react-native-skills
```

### 3. Customize for your app
- Open [AGENTS.md](./AGENTS.md) and adjust the **Locked Stack** section to match your project (Expo vs Bare RN, NativeWind vs StyleSheet, Zustand vs Redux).
- Open [design-tokens.md](./design-tokens.md) and replace the brand primary/accent hex values with your app's palette.

## Recommended Prompt Pattern

Always reference the guardrails when starting a new screen or feature:

```text
Read AGENTS.md and design-tokens.md first.
Plan the <FeatureName> screen in 4 short steps before editing any files.
Reuse existing components from src/components/ and verify with `npx tsc --noEmit`.
```

---

If this starter saved you hours of refactoring, drop a **Star** on this repo and subscribe to **[@vishalpwr](https://www.youtube.com/@vishalpwr)** for more React Native, Android, iOS, and AI mobile dev Shorts.
