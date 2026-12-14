# Design System Master: Nadia Portfolio ("Modern Whimsical & Storybook Editorial")

Generated using `ui-ux-pro-max` design intelligence (`Portfolio/Personal`, `Editorial Grid / Magazine`, `E-Ink / Paper`, and `Soft UI Evolution`).

## 1. Visual Direction & Pattern
- **Product Type**: Personal Portfolio (`Portfolio/Personal`)
- **Pattern**: Storytelling-Driven + Portfolio Grid (`Hero (Profile & Bio) > Experience Timeline > Skills Stickers > School Projects (2-col) > Postcard Contact & Footer`)
- **Theme Mood**: Modern Whimsical & Storybook Editorial — warm paper texture, crisp ink borders, tactile polaroid & postcard motifs, balanced editorial restraint (refined, readable, never childish).

## 2. Color Palette & WCAG Contrast Verification
| Token | Hex / Value | Role | Contrast vs Text |
| :--- | :--- | :--- | :--- |
| `--color-bg` | `#FDF8F2` | Warm Cream / Paper White canvas | `14.16:1` with `#2B2623` (AAA) |
| `--color-surface` | `#FFFFFF` | Elevated paper cards, Polaroid & Postcard | `14.95:1` with `#2B2623` (AAA) |
| `--color-surface-soft` | `#FAF3EA` | Subtle tinted editorial blocks | `13.4:1+` with `#2B2623` (AAA) |
| `--color-ink` | `#2B2623` | Soft Espresso / Charcoal primary ink | Primary foreground |
| `--color-ink-muted` | `#5E554F` | Secondary metadata, dates, captions | `6.89:1` on `#FDF8F2` (AA+) |
| `--color-blush` | `#F5C6CE` | Primary pastel highlight & Live Demo CTA | `9.86:1` with `#2B2623` (AAA) |
| `--color-butter` | `#F9E79F` | Pastel badges, tags, sticker variant | `12.08:1` with `#2B2623` (AAA) |
| `--color-sage` | `#BFD4C3` | Secondary pastel accents & sticker variant | `9.56:1` with `#2B2623` (AAA) |
| `--color-border` | `rgba(43, 38, 35, 0.15)` | Thin structural card & divider borders | Soft hairline precision |

## 3. Typography System (`next/font/google`)
- **Display / Headings**: `Fraunces` (Variable serif, optical size `opsz`, `SOFT`, `WONK`, weights `400–700`, with authentic *italic* emphasis on key editorial words).
- **Body & UI**: `Plus Jakarta Sans` (Humanist geometric sans, weights `400–700`, clean legibility at `16px+` mobile/desktop, `line-height: 1.65`).

## 4. Accessibility, Interaction & Next.js Guidelines
- **Skip Link & Sticky Header Offset**: Keyboard skip link to `#main-content` and `scroll-padding-top` so focused elements and anchor targets are never obscured.
- **Reduced Motion**: Wrap decorative hover tilts, float, and smooth scroll in `@media (prefers-reduced-motion: reduce)` / Tailwind `motion-reduce:*`.
- **Touch Targets & Spacing**: Interactive links and buttons preserve `>= 44px` comfortable hit height and `>= 8px` (`gap-3`) separation.
- **No Emoji Icons**: Exclusively `lucide-react` icons and custom minimal inline SVGs (`aria-hidden="true"` when decorative, `aria-label` on icon-only social links).
- **Chip Semantics & Reflow**: Skill stickers and tech stack pills use semantic `<ul>`/`<li>` static tags with `flex-wrap` so labels never clip or masquerade as buttons.
- **Next.js 16 Optimization**: Server Components by default (`page.tsx`), isolated Client Components only for interactive copy-email toast / mobile menu, `next/image` with reserved aspect ratios, and `next/font/google` variable fonts.
