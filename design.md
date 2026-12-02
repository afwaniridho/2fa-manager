---
version: alpha
name: Anthropic
description: Anthropic's brand system is warm, editorial and calm — a near-black ink (#141413) set on soft ivory paper (#FAF9F5) with a subtle oat surface tint (#F0EEE6) for cards and the header bar. Typography pairs a humanist serif for reading and headlines with a clean sans for labels, nav and UI, giving a considered, publication-like feel. The single accent is a muted clay-terracotta (#D97757) used sparingly for interactive emphasis, while hairline borders and layered muted grays keep the surfaces quiet and restrained. Rounded corners and soft, low-opacity shadows finish the friendly, understated tone.
colors:
  primary: "#D97757"
  ink: "#141413"
  body: "#5E5D59"
  muted: "#73726C"
  muted-light: "#B0AEA5"
  muted-faint: "#87867F"
  surface: "#FAF9F5"
  surface-tint: "#F0EEE6"
  surface-sand: "#E3DACC"
  border: "#D1CFC5"
  on-dark: "#FAF9F5"
  black: "#000000"
  accent-sage: "#788C5D"
  accent-blue: "#6A9BCC"
  accent-mist: "#BCD1CA"
typography:
  display-lg:
    fontFamily: Anthropic Sans
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: normal
  title-md:
    fontFamily: Anthropic Sans
    fontSize: 19px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: normal
  serif-display:
    fontFamily: Anthropic Serif
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: normal
  body-serif:
    fontFamily: Anthropic Serif
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: normal
  body:
    fontFamily: Anthropic Serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: -0.16px
  body-sans:
    fontFamily: Anthropic Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: normal
  body-sm-serif:
    fontFamily: Anthropic Serif
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: normal
  body-sm:
    fontFamily: Anthropic Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: normal
  caption:
    fontFamily: Anthropic Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0.15px
  nav-link:
    fontFamily: Anthropic Serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: normal
  micro:
    fontFamily: Anthropic Sans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: normal
  label-caps:
    fontFamily: Anthropic Sans
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: normal
rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  2xl: 24px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  base: 16px
  lg: 20px
  xl: 24px
  2xl: 32px
  3xl: 48px
  4xl: 64px
  gutter: 40px
components:
  navbar:
    backgroundColor: "{colors.surface-tint}"
    textColor: "{colors.ink}"
    height: 68px
    position: relative
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.nav-link}"
  footer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dark}"
    columns: "4"
    position: relative
  footer-link:
    textColor: "{colors.muted-light}"
    typography: "{typography.micro}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-sans}"
    rounded: "{rounded.md}"
    padding: 12px 24px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.border}"
    borderWidth: 1px
    rounded: "{rounded.md}"
    padding: 12px 24px
  card:
    backgroundColor: "{colors.surface-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: 24px
    boxShadow: rgba(0, 0, 0, 0.05) 0px 4px 24px 0px
  card-elevated:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.2xl}"
    boxShadow: rgba(0, 0, 0, 0.04) 0px 1px 1px 0px, rgba(0, 0, 0, 0.06) 0px 4px 4px 0px, rgba(0, 0, 0, 0.08) 0px 16px 24px 0px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.border}"
    borderWidth: 1px
    rounded: "{rounded.md}"
    padding: 12px 16px
  badge:
    backgroundColor: "{colors.surface-sand}"
    textColor: "{colors.ink}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
  link:
    textColor: "{colors.primary}"
    typography: "{typography.body}"
  divider:
    borderColor: "{colors.border}"
    borderWidth: 1px
---

# Anthropic

## Overview

Anthropic's website reads like a research publication that happens to be a product site. The system is warm, editorial and deliberately calm: a near-black ink (`{colors.ink}` — #141413) set on soft ivory paper (`{colors.surface}` — #FAF9F5), with an oat surface tint (`{colors.surface-tint}` — #F0EEE6) carrying the header bar and quieter cards. It pairs a humanist serif for reading and nav with a clean sans for headlines, labels and UI — the inverse of the usual tech convention, and the source of its considered, manifesto-like voice.

Density is generous and unhurried. Large left-aligned headline blocks sit against short supporting paragraphs, content repeats as card-and-list patterns, and whitespace does most of the separating. Hierarchy is built almost entirely from three levers: type (serif vs. sans, size, and the narrow weight range of 400/600/700), tonal surface layering (paper → oat tint → sand), and a single restrained accent. There are no loud dividers or heavy chrome — the page trusts spacing and contrast.

Color emphasis is rationed. The one true accent, a muted clay-terracotta (`{colors.primary}` — #D97757), appears only on interactive emphasis; everything else is ink, paper, and layered warm grays. The footer flips to a full-bleed black band, the strongest contrast move in the system.

**Key Characteristics:**
- Warm ivory paper (`{colors.surface}`) rather than pure white, with an oat tint (`{colors.surface-tint}`) for cards and header
- Serif-for-reading, sans-for-headlines type pairing (`Anthropic Serif` + `Anthropic Sans`)
- A single rationed accent, clay-terracotta (`{colors.primary}`), for interactive emphasis only
- Only three font weights exist: 400, 600, 700 — 500 is deliberately absent
- Depth from tonal layering, not shadows — the system is near-flat
- Soft, moderate rounded corners (`{rounded.md}`/`{rounded.xl}`) with pills reserved for buttons
- Editorial grid: headline-left, supporting-copy-right, collapsing to a single column on mobile
- A dark ink footer band (`{colors.ink}`) as the one high-contrast anchor

## Colors

The palette is a warm, restrained editorial set: ink on ivory, warm grays for hierarchy, and exactly one interactive accent. There are no gradients anywhere in this system — depth and emphasis come from flat tonal shifts.

### Brand & Accent
- **Clay Terracotta** (`{colors.primary}` — #D97757): the single accent, used sparingly for interactive emphasis — primary buttons, links. Evidence shows it almost exclusively in an interactive role. Never use it for large fills or decoration.
- **Sage** (`{colors.accent-sage}` — #788C5D): a rare tertiary surface tint, seen on a single page. Decorative only.
- **Sky Blue** (`{colors.accent-blue}` — #6A9BCC): another rare decorative surface accent, single-page usage.
- **Mist** (`{colors.accent-mist}` — #BCD1CA): pale green-gray decorative surface tint, single-page usage.

### Surface
- **Ivory Paper** (`{colors.surface}` — #FAF9F5): the primary page background and the fill for elevated cards and inputs. This is the canvas — never pure white.
- **Oat Tint** (`{colors.surface-tint}` — #F0EEE6): the header bar and standard card fill; one tonal step up from paper for quiet layering.
- **Sand** (`{colors.surface-sand}` — #E3DACC): a warmer, deeper tint reserved for badges and occasional emphasis blocks.
- **True Black** (`{colors.black}` — #000000): rare, used only for occasional text.

### Text
- **Ink** (`{colors.ink}` — #141413): near-black primary text and the footer background. The dominant text color across all 8 pages.
- **Body Gray** (`{colors.body}` — #5E5D59): secondary body copy.
- **Muted** (`{colors.muted}` — #73726C): tertiary/supporting text.
- **Muted Light** (`{colors.muted-light}` — #B0AEA5): low-emphasis text, notably footer links on the dark band.
- **Muted Faint** (`{colors.muted-faint}` — #87867F): the faintest text tier, for the quietest captions.
- **On Dark** (`{colors.on-dark}` — #FAF9F5): ivory text on the black footer and on primary buttons.

### Hairlines & Borders
- **Border** (`{colors.border}` — #D1CFC5): the one hairline color — used for dividers, card outlines, input borders, and table rules at 1px. It carries all the structural line work in the system.

### Dark Mode
There is no dedicated dark-mode token block. The system stays in a single warm-light theme; the only dark surface is the footer band (`{colors.ink}` with `{colors.on-dark}` text and `{colors.muted-light}` links), which is a deliberate contrast device rather than a theme. Do not synthesize a dark theme — invert only within the footer pattern.

## Typography

Type is the backbone of this system. The pairing is deliberate and inverted from convention: a humanist serif carries reading text and even the nav, while a clean sans carries headlines, labels and UI.

### Font Family
- **Anthropic Serif** — reading and editorial voice: body copy, blockquotes, serif display, and (unusually) the nav links. Used at weight 400 throughout.
- **Anthropic Sans** — structural UI voice: headlines, titles, captions, badges, micro labels, and buttons. Carries the 600 and 700 weights.
- **Anthropic Mono** — appears only trace amounts in evidence; not part of the core token set.

### Hierarchy
| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-lg}` | 32px | 600 | 1.2 | normal | Page/section display headlines (sans) |
| `{typography.title-md}` | 19px | 600 | 1.2 | normal | Sub-headings, card titles (sans) |
| `{typography.serif-display}` | 20px | 400 | 1.4 | normal | Serif display / lead-in statements |
| `{typography.body-serif}` | 17px | 400 | 1.55 | normal | Long-form reading body (serif) |
| `{typography.body}` | 16px | 400 | 1.25 | -0.16px | Default serif body / link text |
| `{typography.body-sans}` | 16px | 400 | 1.25 | normal | Button labels, sans body |
| `{typography.body-sm-serif}` | 15px | 400 | 1.4 | normal | Small serif paragraphs |
| `{typography.body-sm}` | 15px | 400 | 1.4 | normal | Small sans UI text |
| `{typography.caption}` | 14px | 400 | 1.2 | 0.15px | Captions, figcaptions |
| `{typography.nav-link}` | 16px | 400 | 1.4 | normal | Header nav links (serif) |
| `{typography.micro}` | 12px | 400 | 1.4 | normal | Footer links, fine print |
| `{typography.label-caps}` | 12px | 700 | 1.4 | normal | Badges, all-caps labels |

### Principles
Only three weights exist across the entire system: **400** for all reading and serif text, **600** for headlines and titles, and **700** exclusively for the small all-caps label (`{typography.label-caps}`). Weight 500 is deliberately absent — do not introduce it. Letter-spacing is almost always `normal`; the two exceptions are meaningful — a slight negative tighten on default serif body (`{typography.body}` at -0.16px) and a slight positive track on captions and all-caps labels (`{typography.caption}` at 0.15px) for legibility at small sizes. Line-height scales with function: tight (1.2) for headlines, comfortable (1.4) for UI text, and airy (1.55) for long-form serif reading.

### Note on Font Substitutes
Anthropic Serif and Anthropic Sans are proprietary. For faithful open-source stand-ins, use **Tiempos Text / Source Serif 4** for the serif and **Inter** or **Söhne-like Public Sans** for the sans. Keep the sans at 600 for headlines (not 700) and reserve 700 for the caps label; apply the same -0.16px tighten on 16px serif body and 0.15px track on captions to preserve rhythm.

## Layout

### Spacing System
The spacing scale is an 8px-based system with a 4px half-step, running: `{spacing.xs}` 4px, `{spacing.sm}` 8px, `{spacing.md}` 12px, `{spacing.base}` 16px, `{spacing.lg}` 20px, `{spacing.xl}` 24px, `{spacing.2xl}` 32px, `{spacing.3xl}` 48px, `{spacing.4xl}` 64px, plus a dedicated `{spacing.gutter}` of 40px for column gaps. Evidence confirms 8px, 4px, 12px, and 16px as the most-used increments, with 32/48/64px handling section-level rhythm.

### Grid & Container
The layout is an editorial grid: large left-aligned headline blocks paired with a shorter right-column supporting paragraph on desktop. Content organizes into repeatable modules — three-column release cards, two-column publication tables (date / category / title), and a four-column footer sitemap (`{components.footer}` columnCount 4). Column gaps use the 40px `{spacing.gutter}`. The header stands 68px tall (`{components.navbar}` height). On mobile everything collapses to a single-column stack while preserving the same card hierarchy.

### Whitespace Philosophy
Whitespace is the primary separator. Rather than boxing content with borders and shadows, the system leans on generous margins and the 48/64px section spacing to let editorial blocks breathe. Cards get comfortable internal padding (24px, `{spacing.xl}`), and the overall feeling is unhurried and publication-like — density is low by intent, giving each headline and paragraph room to register.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 — Flat | No shadow; tonal surface change only (paper → oat tint → sand) | Default for nearly everything: sections, header, list rows |
| 1 — Soft card | `rgba(0,0,0,0.05) 0px 4px 24px 0px` | Standard cards (`{components.card}`) — a single wide, faint shadow |
| 2 — Layered lift | `rgba(0,0,0,0.04) 0px 1px 1px, rgba(0,0,0,0.06) 0px 4px 4px, rgba(0,0,0,0.08) 0px 16px 24px` | Elevated cards and the cookie modal (`{components.card-elevated}`) |

**Shadow philosophy.** Elevation comes from surface change, not shadows. The system is near-flat: depth is read from warm tonal layering (ivory paper against oat and sand cards) and from the full-bleed black footer band that anchors the page. The two defined shadows are both low-opacity (max 0.08 alpha) and reserved — Level 1 for standard cards, Level 2 for the rare truly-lifted surface like the cookie modal. Never reach for a heavy or high-contrast shadow; it would break the calm, editorial tone.

## Shapes

### Border Radius Scale
| Token | Value | Use |
|---|---|---|
| `{rounded.xs}` | 4px | Smallest details, subtle rounding |
| `{rounded.sm}` | 6px | Badges (`{components.badge}`) |
| `{rounded.md}` | 8px | Buttons, inputs — the workhorse radius |
| `{rounded.lg}` | 12px | Medium containers, images |
| `{rounded.xl}` | 16px | Standard cards (`{components.card}`) |
| `{rounded.2xl}` | 24px | Elevated cards / large blocks (`{components.card-elevated}`) |

The geometry is soft but controlled — moderate rounding everywhere, never sharp corners and rarely fully-pill. Evidence shows 8px and 16px as by far the most common radii (used across all 8 pages), confirming the 8px button/input and 16px card conventions. Full pills are reserved for interactive buttons like the 'Try Claude' CTA and rounded search inputs; cards, images and modals stay at the moderate 12–24px range. This creates a friendly but restrained feel consistent across every surface.

## Components

### Navigation
**`navbar`** — A 68px-tall bar filled with oat tint (`{components.navbar}` background `{colors.surface-tint}`), ink text (`{colors.ink}`), position `relative` (not sticky/fixed), with no backdrop blur and no border rule (borderWidth 0px). Nav links use the serif at 16px, weight 400 (`{typography.nav-link}` / `{components.nav-link}`) — an unusual serif-in-nav choice that reinforces the editorial voice. The header carries no CTA button (hasCtaButton false in evidence), though the visual capture shows a pill 'Try Claude' action in some states. On mobile the horizontal nav collapses to a hamburger menu.

### Buttons
**`button-primary`** — Clay-terracotta fill (`{colors.primary}`) with ivory text (`{colors.on-dark}`), sans label (`{typography.body-sans}`), 8px radius (`{rounded.md}`), padding 12px 24px. The single high-emphasis action.
**`button-secondary`** — Ivory fill (`{colors.surface}`), ink text (`{colors.ink}`), 1px border in hairline `{colors.border}`, same 8px radius and 12px/24px padding. For lower-emphasis actions alongside the primary.

### Cards & Containers
**`card`** — Oat tint fill (`{colors.surface-tint}`), ink text, 16px radius (`{rounded.xl}`), 24px padding, and a single soft shadow `rgba(0,0,0,0.05) 0px 4px 24px`. The default content block for release cards and publication rows.
**`card-elevated`** — Ivory fill (`{colors.surface}`), larger 24px radius (`{rounded.2xl}`), and the layered three-stop shadow for genuine lift. Reserved for modals and standout surfaces.
**`divider`** — 1px rule in `{colors.border}`; the system's only line-work element.

### Inputs & Forms
**`input`** — Ivory fill (`{colors.surface}`), ink text, 1px hairline border (`{colors.border}`), 8px radius (`{rounded.md}`), padding 12px 16px. Matches the secondary button geometry for a consistent form language.

### Badges & Chips
**`badge`** — Warm sand fill (`{colors.surface-sand}`), ink text, all-caps sans label (`{typography.label-caps}` — 12px/700), small 6px radius (`{rounded.sm}`), tight 4px/8px padding. Used for category and metadata tagging.

### Links
**`link`** — Clay-terracotta text (`{colors.primary}`) using serif body type (`{typography.body}`). The accent color's main job is signaling inline links.

### Footer
**`footer`** — A full-bleed black band (`{components.footer}` background `{colors.ink}`, ~923px tall) with ivory text (`{colors.on-dark}`), organized into 4 columns (columnCount 4) as a dense sitemap. Footer links (`{components.footer-link}`) are muted-light (`{colors.muted-light}` — #B0AEA5) in 12px sans micro type (`{typography.micro}`) — evidence counts ~88 links. Position is `relative`, no border, no CTA button. This dark band is the system's single strongest contrast moment.

## Do's and Don'ts

### Do
- Do use only the observed font weights — 400, 600, and 700 (`{typography.body}`, `{typography.display-lg}`, `{typography.label-caps}`); never add heavier or lighter cuts.
- Do build depth from tonal layering: paper `{colors.surface}` → oat `{colors.surface-tint}` → sand `{colors.surface-sand}`, not from shadows.
- Do reserve the clay accent `{colors.primary}` for interactive emphasis (buttons, links) only.
- Do use serif (`{typography.nav-link}`, `{typography.body-serif}`) for reading and nav, and sans (`{typography.display-lg}`, `{typography.title-md}`) for headlines and UI labels.
- Do carry all structural lines with the single 1px hairline `{colors.border}` (`{components.divider}`).
- Do keep buttons and inputs on the 8px radius (`{rounded.md}`) and cards on 16–24px (`{rounded.xl}`/`{rounded.2xl}`).
- Do let whitespace separate sections, using the 48/64px steps (`{spacing.3xl}`/`{spacing.4xl}`).

### Don't
- Don't introduce weight 500 — it is deliberately absent from the ladder.
- Don't use pure white for surfaces; the canvas is ivory `{colors.surface}`, never #FFFFFF.
- Don't apply gradients anywhere — the system is flat tonal color only.
- Don't over-shadow; stay within the two low-opacity definitions (`{components.card}`, `{components.card-elevated}`) and never exceed 0.08 alpha.
- Don't spread the terracotta accent `{colors.primary}` into large fills or decorative blocks.
- Don't make the header sticky or add backdrop blur — the navbar is `relative` with no blur.
- Don't box content in heavy borders; a single hairline `{colors.border}` is the maximum.

## Responsive Behavior

This is a two-viewport analysis (desktop and mobile captures only); no intermediate breakpoint pixel values could be measured, so treat exact thresholds as unknown.

On desktop, the editorial grid pairs a large left-aligned headline block with a shorter right-column supporting paragraph, and content lays out in multi-column patterns — three-column release cards, two-column publication tables, and a four-column footer sitemap.

On mobile, everything collapses to a strict single-column stack while preserving the same card hierarchy and order. The horizontal nav is replaced by a hamburger menu. The footer's four columns reflow into stacked groups.

Touch targets are supported by the button and input padding of 12px vertical / 24px (buttons) or 16px (inputs) horizontal, giving comfortably sized tap areas around the 15–16px label text. Beyond these two states, no additional responsive behavior can be verified.

## Iteration Guide

1. Reference tokens, never raw hex — change `{colors.primary}` once to reshade every interactive accent; never paste #D97757 inline.
2. Respect the weight ladder: only 400/600/700 exist. New emphasis comes from size or serif/sans switch, not a new weight (and never 500).
3. Button and input variants live in `{components.button-primary}`, `{components.button-secondary}`, and `{components.input}` — all share `{rounded.md}` and 12px-based padding; keep new variants consistent with that geometry.
4. Card variants are exactly two — `{components.card}` (flat oat, soft shadow) and `{components.card-elevated}` (ivory, layered shadow). Don't invent a third elevation tier.
5. Keep surfaces warm: pull backgrounds from `{colors.surface}`/`{colors.surface-tint}`/`{colors.surface-sand}` and never introduce pure white or a cool gray.
6. All line-work uses the single hairline `{colors.border}` at 1px — do not add new border colors or widths beyond the rare 2px.
7. Unbreakable boundaries: no gradients, near-flat elevation, serif-for-reading/sans-for-UI pairing, and the terracotta accent stays rationed to interactive elements.

## Known Gaps

- No values were dropped during grounding, but several areas remain unverified by static capture.
- **Hover, focus, and active states** were not captured — button, link, and nav interaction states are inferred from base tokens only.
- **Header CTA discrepancy**: landmark evidence reports `hasCtaButton: false` while the visual analysis describes a pill 'Try Claude' action; the CTA's exact presence/styling per page is uncertain.
- **Navbar behavior**: measured as `position: relative` with no backdrop blur, but sticky behavior on scroll could not be confirmed from screenshots.
- **Animation and transitions** (menu open, scroll reveals, modal entrance) are not represented in the evidence.
- **Breakpoint thresholds** are unknown — only two viewports were captured, so exact responsive cutoffs are unverified.
- **Rare accent colors** (`{colors.accent-sage}`, `{colors.accent-blue}`, `{colors.accent-mist}`) each appear on a single page; their intended systematic use is unclear and may be decorative/imagery-driven.
- **Anthropic Mono** appears in trace amounts in font evidence but has no token; its role (likely code) is unconfirmed.
- Authenticated or gated surfaces beyond the 8 public pages were not reached.
