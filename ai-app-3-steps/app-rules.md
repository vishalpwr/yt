# My App Design Rules (`app-rules.md`)

> Drop this plain-English file into your project folder and tell your AI: **"Always read `app-rules.md` before building any new screen."**

## 1. Brand Colors (Keep It Simple)
- **Primary Button / Accent Color:** `#2563EB` (Clean Royal Blue)
- **Success / Positive:** `#10B981` (Fresh Green)
- **Light Mode Background:** `#F8FAFC` with pure white `#FFFFFF` cards
- **Dark Mode Background:** `#0B0F17` with slate `#131B29` cards
- **Rule:** Never use harsh neon backgrounds or random rainbow colors.

## 2. Clean Spacing & Corners
- Keep **16px breathing room** on the left and right edges of every screen.
- Give all cards soft **16px rounded corners** and subtle borders.
- Leave comfortable space between cards (at least **12px–16px**) so nothing feels cramped.

## 3. Clear, Readable Text
- **Screen Titles:** Bold, large (`24px–28px`)
- **Card Titles:** Semi-bold (`16px`)
- **Helper Text / Dates:** Muted gray (`13px`)
- Never overlap text or cram more than 3 pieces of info inside one small card.

## 4. Mobile-First Quality Checks
- Support both **Light Mode** (default) and **Dark Mode** cleanly.
- Make every button tall enough to tap easily with a thumb (at least **48px height**).
- Keep the bottom navigation bar clean with **3 to 4 tabs maximum**.
- Build **one screen at a time** and keep the exact same style across every screen.
