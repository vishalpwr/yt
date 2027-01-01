# Mobile AI Motion — The 1-File Fix for Robotic AI App Animations

Stop getting stiff, lifeless `withTiming(300)` animations from your AI coding agent. Drop [`motion.md`](./motion.md) into your React Native / Expo repo so your AI writes 60 FPS Apple-level spring micro-interactions on prompt #1.

> Featured on **[@vishalpwr](https://www.youtube.com/@vishalpwr)** — *"Why Your AI App Animations Look Robotic (1-File Fix)"*

## Files in This Folder

```text
mobile-ai-motion/
├── README.md                 # Setup & 3-second video-to-code workflow
├── motion.md                 # Drop this into your repo root & reference in AGENTS.md
└── SpringCardExample.tsx     # Production Reanimated + Gesture Handler spring sheet
```

## Quick Setup
1. Copy [`motion.md`](./motion.md) into your repository root.
2. Add one line to your `AGENTS.md` / `CLAUDE.md`:
   ```markdown
   - Animations: Always read `motion.md` before writing any animated component or gesture.
   ```
3. **Pro Trick (Video-to-Code):** Drop a 3-second screen recording of any animation from Mobbin or X into your AI agent alongside this prompt:
   ```text
   Read motion.md first. Analyze this 3-second reference clip beat-by-beat (touch-down, drag tracking, release velocity, spring settle) and implement it in React Native Reanimated on the UI thread.
   ```

---

Star the repo and subscribe to **[@vishalpwr](https://www.youtube.com/@vishalpwr)** for more React Native, Android, iOS & AI mobile dev Shorts!
