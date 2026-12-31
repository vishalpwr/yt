# CLAUDE.md

Follow all project rules, architecture constraints, hard bans, and verification steps defined in [AGENTS.md](./AGENTS.md) and [design-tokens.md](./design-tokens.md).

## Quick Reminders for Claude Code
- Read `AGENTS.md` and `design-tokens.md` at the start of every new session before editing files.
- Check `src/components/` before creating any new UI component.
- Never run `npm install` / `yarn add` / `npx expo install` without confirming the package first.
- Run `npx tsc --noEmit` after every multi-file change and fix all errors before finishing.
