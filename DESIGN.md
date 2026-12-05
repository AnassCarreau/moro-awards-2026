---
name: Moro TW Awards
description: "Los premios de MoroTwitter, vestidos de noche de boda marroquí: terciopelo granate, hilo de oro y la amaria que alza al ganador."
colors:
  velvet-950: "#1c0613"
  velvet-900: "#2a0a1d"
  velvet-sheen: "#4a1235"
  velvet-800: "#3b0d2a"
  velvet-700: "#561a3e"
  teal-800: "#0e3b3a"
  gold-300: "#f0cf86"
  gold-400: "#e3b55c"
  gold-500: "#d9a441"
  ivory-50: "#fbf7ef"
  ivory-100: "#f6efe2"
  ivory-300: "#e6d8c0"
  ivory-400: "#cdb99b"
  rose-400: "#f08a8a"
typography:
  display:
    fontFamily: "Reem Kufi, serif"
    fontSize: "clamp(3rem, 13vw, 7.5rem)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Reem Kufi, serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1
  title:
    fontFamily: "Reem Kufi, serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.2
  numeral:
    fontFamily: "Reem Kufi, serif"
    fontSize: "3.75rem"
    fontWeight: 500
    lineHeight: 1
    fontFeature: "tnum"
  body:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body-strong:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
  label:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.12em"
rounded:
  card: "16px"
  stage: "28px"
  pill: "9999px"
  arch: "999px 999px 14px 14px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "32px"
  section: "64px"
components:
  button-gold:
    backgroundColor: "{colors.gold-500}"
    textColor: "{colors.velvet-950}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-gold-hover:
    backgroundColor: "{colors.gold-300}"
    textColor: "{colors.velvet-950}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.gold-300}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  nav-link:
    textColor: "{colors.ivory-300}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "44px"
  nav-link-active:
    backgroundColor: "rgba(217, 164, 65, 0.15)"
    textColor: "{colors.gold-300}"
  finalist-card:
    backgroundColor: "{colors.velvet-800}"
    textColor: "{colors.ivory-50}"
    rounded: "{rounded.card}"
    padding: "12px 16px 12px 12px"
  finalist-card-selected:
    backgroundColor: "{colors.teal-800}"
  finalist-card-voted:
    backgroundColor: "rgba(217, 164, 65, 0.15)"
  category-chip:
    backgroundColor: "{colors.velvet-800}"
    textColor: "{colors.ivory-300}"
    rounded: "{rounded.pill}"
    padding: "0 12px"
    height: "40px"
  arch-frame:
    backgroundColor: "{colors.teal-800}"
    textColor: "{colors.gold-300}"
    rounded: "{rounded.arch}"
  live-badge:
    backgroundColor: "{colors.rose-400}"
    textColor: "{colors.velvet-950}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
---

# Design System: Moro TW Awards

## Overview

**Creative North Star: "Noche de boda: caftán"**

The site is the community's wedding night. The ground is deep garnet velvet, lit softly from above as if under a hall's chandeliers; the decoration is gold thread, worked the way a takchita is worked: braided sfifa trim along edges, aakad knot buttons that close, horseshoe arches that frame faces. When a winner is announced, the thread is stitched around their arch and the amaria lifts them up.

Density is low and phone-first. One column on mobile, at most two in grids, generous vertical rhythm between sections, every tap target at least 44px. Gold is linework and the single filled action; it is never a gradient, a glow or gradient text. The world refuses the generic black-and-gold awards page with trophies, spotlights and lens flares.

Display type is Reem Kufi, a Kufic-geometric Latin with an Arabic-calligraphic temperament; body type is Readex Pro, a warm humanist sans built alongside Arabic. Copy is Spanish, casual, Twitter-native.

**Key Characteristics:**
- Garnet velvet ground (velvet-900) with velvet-800 panels; petrol teal only as the "chosen" field and the empty avatar ground.
- Gold thread as line: sfifa braid, 1.5px thread-lined arches, dashed "embroidered" stroke on the edition year.
- Aakad knot buttons mark selection and progress; horseshoe arches hold every avatar and every numeral.
- Pill-shaped actions, softly rounded cards, a 28px-rounded stage for the gala.
- Motion is sewing: thread draws, knots tie, things rise; all of it collapses under reduced motion.

## Colors

Warm, dark and textile: garnet velvet, petrol teal, gold thread, ivory silk.

### Primary
- **Hilo de Oro** (gold-500): the thread. Sfifa braid, arch outlines, aakad knots, stitched stroke, and the fill of the one primary action per view. Selection highlight (`::selection`) uses it too.
- **Oro Claro** (gold-300): gold as text and the hover state of the gold button; handles, active nav, links, highlighted counts. Also the focus ring.
- **Oro Bordado** (gold-400): countdown numerals and the stitched "2026" outline; gold that must read as solid type on velvet.

### Secondary
- **Verde Petróleo** (teal-800): the second caftán. Selected-but-unconfirmed finalist card, the sticky login prompt on /votar, the ground behind avatar initials inside arches. Never a page background.

### Tertiary
- **Rosa Directo** (rose-400): strictly the live signal and errors: the "En directo" pill, the pulsing dot in the nav, the inline error text, the logout hover.

### Neutral
- **Terciopelo Noche** (velvet-900): page ground and header; also the theme-color.
- **Brillo del Terciopelo** (velvet-sheen): the soft light at the top of the page, a `radial-gradient(120% 60% at 50% 0%, velvet-sheen, transparent 60%)` fixed to the viewport. It is the velvet's pile catching light, not a decorative colour gradient.
- **Terciopelo** (velvet-800): panels, cards, chips, the hero frame, the gala stage.
- **Terciopelo Hondo** (velvet-950): text on gold, and (at 60-70% alpha) recessed wells inside arches and notices.
- **Granate del Faldón** (velvet-700): the amaria's scalloped skirt.
- **Marfil** (ivory-50): headings and finalist names. **Seda** (ivory-100): default body colour. **Lino** (ivory-300): secondary copy and descriptions. **Lino Gastado** (ivory-400): tertiary hints, footer, quiet icons.

### Named Rules
**The Thread Not Paint Rule.** Gold is drawn, not poured: lines, knots, outlines and one solid button. No gold gradients, no gold gradient text, no gold glows.

**The One Gold Button Rule.** Each view has at most one filled gold action; every other action is the gold outline (line) button or a text link.

**The Rose Means Live Rule.** Rose-400 appears only for live state and errors. It is never decoration.

## Typography

**Display Font:** Reem Kufi 500/700 (with serif fallback), loaded via `--font-display`, with `word-spacing: 0.22em` to correct its narrow word space.
**Body Font:** Readex Pro 400/500/600 (with system-ui, sans-serif), loaded via `--font-body`.

**Character:** Reem Kufi gives Latin caps the geometry of Kufic lettering, festive without costume; Readex Pro keeps long Spanish copy calm and highly legible on phones at night.

### Hierarchy
- **Display** (700, clamp(3rem, 13vw, 7.5rem), 0.9, uppercase, -0.02em): the event name in the home hero only.
- **Headline** (700, 2.25rem mobile to 3rem desktop, 1): page titles ("Votación", "La gala") and the gala category name.
- **Title** (700, 1.5rem to 1.875rem): category names on the ballot, winner name on the stage; 1.125rem in compact result rows.
- **Numeral** (500, 2rem mobile to 3.75rem, tabular): countdown digits, solid gold-400 inside thread-lined arches.
- **Body** (400, 1.125rem / 1rem, ~1.55): explanations at max-width 28-42rem (max-w-md to max-w-2xl). Finalist names in body-strong (600).
- **Label** (400, 0.65rem to 0.75rem, 0.12em, uppercase): countdown unit names only. Small print and hints use 0.875rem sentence case.

### Named Rules
**The Kufic For Names Rule.** Reem Kufi sets names of things (event, pages, categories, winners) and numerals; it never sets running copy, buttons or form text.

**The Wrap-Balanced Heading Rule.** h1 to h3 use `text-wrap: balance`; long finalist names may break anywhere (`overflow-wrap: anywhere`) and clamp to two lines.

## Layout

Single centred column, `max-width: 64rem` (max-w-5xl) with 16px side padding on mobile and 20px from 640px; reading sections narrow to 48rem. Sections separate by 64px; sfifa trims mark the boundaries between ballot categories (32px below each trim). Finalist and result grids are one column on phones and two from 640px, with a 12px gap.

The home hero is a full-viewport velvet-800 panel (`min-height: calc(100dvh - 4.6rem)`), centred content, framed by sfifa on all four sides inset 16-20px, with a gold-ringed knot at each corner. The header is sticky, 64px tall, translucent velvet-900 with backdrop blur, and carries a sfifa trim at its foot; the footer opens with the same trim.

Breakpoints are Tailwind defaults; only `sm` (640px) and one 420px tweak (edition year in the header) are used. Tap targets: 48px buttons, 44px nav links and icon buttons, 40px chips and compact admin buttons.

## Elevation & Depth

Flat and textile. There are no drop shadows. Depth comes from tonal stacking of velvet (900 ground, 800 panels, 950 recessed wells at 60-70%), from the fixed top-light sheen on the body, and from gold thread outlines. The header separates by translucency and blur plus its sfifa trim, not by shadow. The gala stage uses `overflow: hidden` so the stitched arch and rising winner read as inside the cloth.

### Shadow Vocabulary
- **Thread inlay** (`box-shadow: inset 0 0 0 1.5px #d9a441, inset 0 0 0 4px #2a0a1d, inset 0 0 0 5px rgba(217,164,65,.45)`): the only box-shadow in the system; an inset double gold line that edges every arch.

### Named Rules
**The Velvet Has No Shadows Rule.** Lift is expressed by a lighter velvet tone or a gold line, never by an outer shadow or glow.

## Shapes

Three silhouettes. The **horseshoe arch** (`border-radius: 999px 999px 14px 14px`) holds every face, every countdown numeral, notice emblems and list bullets; it is always edged with the thread inlay. The **pill** is every action, chip, nav item and badge. The **soft card** (16px) holds finalists and result rows; the gala stage and empty state round to 28px.

Linework is the other half of the form language: the sfifa braid (a 16x10 repeating SVG of two crossing gold strokes with a pale knot), available horizontal and vertical; the aakad knot (an open loop of thread when pending, a filled gold ball crossed by velvet stitches when done); and the dashed stroke (`4 2.5`) that makes type look embroidered.

## Components

### Buttons
Tactile, round, unmistakable.
- **Shape:** fully round pill (9999px), 48px tall, 24px side padding (32px and 1.125rem text for hero actions).
- **Gold (primary):** gold-500 fill, velvet-950 text, Readex 600. Hover to gold-300. One per view. Carries the X logo when it is the login action.
- **Line (secondary):** transparent with a 1px gold-500 border at 70%, gold-300 text; hover adds a 10% gold wash.
- **Focus:** 2px gold-300 outline, 3px offset. **Disabled:** 50% opacity, not-allowed cursor.

### Chips
- **Category jump chips** (/votar): velvet-800 pill, 40px, ivory-300 0.875rem text with a 16px aakad knot that fills when the category is voted. Hover to ivory-50.

### Cards / Containers
- **Finalist card:** velvet-800, 16px radius, 12px padding; arch avatar (56x64) left, name in ivory-50 600, handle in gold-300, description in ivory-300 clamped to three lines. The whole card is the radio hit area.
- **States:** selected becomes teal-800 with a 1px gold-400 ring; voted becomes a 15% gold wash with a 1px gold-500 ring and a gold "Tu voto" pill tag overlapping the top edge; siblings of a voted card fade to 45%.
- **Result row:** velvet-800 at 70%, 16px radius, 16px padding, 64x80 arch avatar.
- **Notice:** centred empty or closed state with an 80x96 thread arch emblem, headline and a single action.

### Navigation
Sticky header: wordmark "MORO TW" in Reem Kufi 700 with the edition in gold-400; pill links in Readex 500 0.875rem, ivory-300 at rest, ivory-50 on hover, active link gets a 15% gold wash and gold-300 text. During the live gala the Gala link gains a pulsing rose dot. Auth shows the user's avatar ringed in 60% gold.

### Countdown
Four thread-lined arches (62px wide on phones, 112px from 640px) on recessed velvet-950/60, solid gold-400 Kufi numerals, ivory-300 unit labels below. The numerals are never stitched or outlined, for legibility on phones at night.

### Amaria (gala stage)
The signature. On a velvet-800 stage (28px radius, sfifa at the top), the newest revealed category shows its winner: the gold thread draws the arch outline (`stitch`, 1400ms) and the winner's face rises into it (`rise`, 700ms delay), standing on the amaria, a gold platform with a scalloped velvet-700 skirt and carrying poles. Name, handle and runners-up (in small arches with "2º puesto") rise after. Older reveals drop into the two-column result rows below.

### Motion
- **rise** (900ms, `cubic-bezier(0.16,1,0.3,1)`): translateY 24px and fade; staggered 120-400ms in hero and gala.
- **stitch** (1400ms, `cubic-bezier(0.65,0,0.35,1)`): stroke-dashoffset 1 to 0 on a pathLength-1 path.
- **knot** (420ms, `cubic-bezier(0.16,1,0.3,1)`): scale 0 to 1.25 to 1 when an aakad is tied by a vote.
- Under `prefers-reduced-motion: reduce` every animation and transition collapses to 1ms.

## Do's and Don'ts

### Do:
- **Do** draw gold as thread: sfifa trim, 1.5px thread inlay, dashed stroke, filled aakad.
- **Do** put every avatar and every big numeral inside a thread-lined horseshoe arch (`999px 999px 14px 14px`).
- **Do** mark selection and progress with the aakad knot, filling it (with the `knot` animation) when a vote is confirmed.
- **Do** keep one gold-filled pill action per view; everything else is the gold line pill or a link.
- **Do** separate surfaces with velvet tones (900 / 800 / 950) and sfifa trims instead of shadows.
- **Do** keep tap targets at 44px minimum (48px for primary buttons) and text at AA contrast on velvet.

### Don't:
- **Don't** use gold gradients, gold gradient text, glows or spotlight effects; this is not a black-and-gold trophy page.
- **Don't** add outer box-shadows; the only shadow is the inset thread inlay.
- **Don't** use rose-400 for anything except live state and errors.
- **Don't** set running copy or button labels in Reem Kufi.
- **Don't** stitch or outline functional numerals; the embroidered stroke is for the edition year only.
- **Don't** use teal as a page background; it is the "chosen" field and the avatar ground.
