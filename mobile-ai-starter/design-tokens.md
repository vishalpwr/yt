# design-tokens.md — Mobile UI Single Source of Truth

Every screen and component MUST pull colors, spacing, radii, and typography from these tokens (`src/theme/tokens.ts`). Never hardcode raw hex values or arbitrary pixel gaps.

## 1. Color Palette

### Light Theme (Default)
| Token | Hex | Usage |
|---|---|---|
| `bg.primary` | `#F8FAFC` | Main screen background |
| `bg.surface` | `#FFFFFF` | Cards, sheets, tab bars |
| `bg.subtle` | `#F1F5F9` | Secondary pills, input backgrounds |
| `border.default` | `#E2E8F0` | Dividers, card outlines |
| `text.primary` | `#0F172A` | Headings & primary copy |
| `text.secondary` | `#475569` | Captions, metadata, placeholders |
| `accent.primary` | `#0891B2` | Primary CTAs, active tabs, links |
| `status.success` | `#059669` | Success badges, confirmations |
| `status.warning` | `#D97706` | Warnings, pending states |
| `status.danger` | `#E11D48` | Destructive actions, errors |

### Dark Theme
| Token | Hex | Usage |
|---|---|---|
| `bg.primary` | `#06080B` | Main screen background |
| `bg.surface` | `#0D1117` | Cards, sheets, tab bars |
| `bg.subtle` | `#161E2E` | Secondary pills, input backgrounds |
| `border.default` | `#222936` | Dividers, card outlines |
| `text.primary` | `#F8FAFC` | Headings & primary copy |
| `text.secondary` | `#94A3B8` | Captions, metadata, placeholders |
| `accent.primary` | `#22D3EE` | Primary CTAs, active tabs, links |
| `status.success` | `#34D399` | Success badges, confirmations |
| `status.warning` | `#FBBF24` | Warnings, pending states |
| `status.danger` | `#FB7185` | Destructive actions, errors |

## 2. Spacing Scale (4pt Grid)
| Token | Value | Usage |
|---|---|---|
| `space.xs` | `4` | Tight icon/label gaps |
| `space.sm` | `8` | Inline chip gaps, compact padding |
| `space.md` | `12` | Input padding, row item gaps |
| `space.base` | `16` | Standard screen horizontal padding & card gaps |
| `space.lg` | `24` | Section spacing |
| `space.xl` | `32` | Major layout breaks |

## 3. Border Radius
| Token | Value | Usage |
|---|---|---|
| `radius.sm` | `8` | Tags, badges, chips |
| `radius.md` | `12` | Buttons, text inputs |
| `radius.lg` | `18` | Cards, panels |
| `radius.xl` | `24` | Bottom sheets, modals |
| `radius.full` | `999` | Avatars, pill buttons |

## 4. Typography Scale
| Variant | Size | Weight | Line Height |
|---|---|---|---|
| `display` | `28` | `800` | `34` |
| `title` | `22` | `700` | `28` |
| `subtitle` | `17` | `600` | `23` |
| `body` | `15` | `500` | `22` |
| `caption` | `13` | `500` | `18` |
| `label` | `12` | `700` | `16` |

## 5. Layout Guardrails
- Minimum touch target size: **44×44 dp** (`hitSlop` if visual icon is smaller).
- Bottom tab bars and sticky footers must add `insets.bottom` via `useSafeAreaInsets()`.
- Keep screen content readable on tablets with a centered `maxWidth: 680` container.
