# Mobile AI MCPs — 4 MCP Tools That Turn AI Into a Senior Mobile Dev

Stop letting your AI coding agent code mobile apps blind. Connect these 4 MCP servers so your agent gets live docs, safe Expo installs, real Simulator/Emulator eyes, and production mobile UI references.

> Featured on **[@vishalpwr](https://www.youtube.com/@vishalpwr)** — *"4 Free MCP Tools That Turn AI Into a Senior Mobile Dev"*

## Files in This Folder

```text
mobile-ai-mcps/
├── README.md      # Setup guide & verification prompts
└── .mcp.json      # Copy-paste MCP server configuration
```

## 1. Copy-Paste `.mcp.json`

Drop [`.mcp.json`](./.mcp.json) into your project root (works with **Claude Code**, **Cursor** at `.cursor/mcp.json`, **Windsurf**, and **Antigravity**):

```json
{
  "mcpServers": {
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp"]
    },
    "expo-mcp": {
      "url": "https://mcp.expo.dev/mcp"
    },
    "mobile-mcp": {
      "command": "npx",
      "args": ["-y", "@mobilenext/mobile-mcp@latest"]
    },
    "figma": {
      "url": "https://mcp.figma.com/mcp"
    }
  }
}
```

## 2. What Each MCP Gives Your AI Agent

| # | MCP / Plugin | What It Solves |
|---|---|---|
| **1** | **Context7** *(Upstash)* | Injects live, version-exact React Native, Expo, Kotlin & Swift docs straight into your prompt—eliminates deprecated API hallucinations. |
| **2** | **Official Expo MCP** | Connects directly to official Expo SDK guidelines, runs version-matched `npx expo install`, and diagnoses EAS build errors automatically. |
| **3** | **Mobile MCP** *(+ **Radon IDE**)* | Gives your AI real eyes and hands on your local iOS Simulator & Android Emulator—reads Metro logs, takes live screenshots, and fixes UI bugs itself. |
| **4** | **Figma MCP** *(+ **Mobbin MCP**)* | Feeds real production mobile screen patterns & exact design tokens so your app doesn't look like a generic AI template. |

> **IDE Bonus:** Install **[Radon IDE](https://ide.swmansion.com/)** (by Software Mansion) in VS Code or Cursor for an embedded Simulator/Emulator pane + built-in AI MCP tools, and connect **Mobbin MCP** for real-world iOS/Android UI references.

## 3. Quick Test Prompts

Once connected, try these in your AI agent:

- **Context7:** `"Implement AppState handling and MMKV storage in React Native 0.89 — use context7 for up-to-date docs."`
- **Expo MCP:** `"Install expo-camera cleanly for my current Expo SDK version and configure the iOS/Android permissions in app.json."`
- **Mobile MCP:** `"Take a screenshot of the running Android Emulator, check if the bottom tab bar overlaps the system nav bar, and fix it."`
- **Figma / Mobbin MCP:** `"Inspect this mobile checkout screen and build the React Native layout using our design-tokens.md."`

---

Pair this with [`../mobile-ai-starter/`](../mobile-ai-starter) (`AGENTS.md`, `design-tokens.md`, and Agent Skills) for the complete senior mobile AI workflow. Subscribe to **[@vishalpwr](https://www.youtube.com/@vishalpwr)** for Part 3!
