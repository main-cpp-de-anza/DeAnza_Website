---
name: De Anza Guide
description: Plain, friendly step-by-step guides for De Anza College students, made by the Main.cpp club.
colors:
  page-mist: "#eef5f0"
  soft-white: "#fafcfa"
  guide-paper: "#f1f7f3"
  guide-dot: "#dce9e1"
  card-white: "#ffffff"
  mint-wash: "#eaf6f0"
  mint: "#d2f2e3"
  highlight: "#b9ecd3"
  accent-soft: "#5fba8d"
  forest: "#0b3c25"
  forest-hover: "#1a6b46"
  ink: "#0b1a13"
  ink-muted: "#44564b"
  border: "#d3e2d9"
  border-strong: "#6f8b7c"
  on-accent: "#ffffff"
typography:
  display:
    fontFamily: "Lora, Georgia, serif"
    fontSize: "clamp(2.125rem, 1.5rem + 2.6vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Lora, Georgia, serif"
    fontSize: "clamp(1.5rem, 1.2rem + 1vw, 1.875rem)"
    fontWeight: 700
    lineHeight: 1.2
  title:
    fontFamily: "Lora, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
  lead:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  control: "6px"
  sm: "8px"
  card: "14px"
  full: "999px"
spacing:
  card-pad-desktop: "2.5rem 3rem 3rem"
  card-pad-mobile: "1.5rem 1.25rem 1.75rem"
  section-gap: "2.5rem"
  page-top: "3.5rem"
components:
  guide-section:
    backgroundColor: "{colors.card-white}"
    rounded: "{rounded.card}"
    padding: "2.5rem 3rem 3rem"
  resource-card:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
  outline-link-button:
    textColor: "{colors.forest}"
    rounded: "{rounded.full}"
    padding: "0.5rem 1rem"
    height: "44px"
  timeline-badge:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.forest}"
    typography: "{typography.title}"
    rounded: "{rounded.full}"
    size: "2rem"
  chat-button:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.full}"
    size: "60px"
  chat-button-hover:
    backgroundColor: "{colors.forest-hover}"
---

# Design System: De Anza Guide

## Overview

**Creative North Star: "The Friendly Handout"**

A clean, light study handout that a helpful upperclassman would give you: pale mint-grey paper, white cards for each topic, forest-green ink for headings and links, and real screenshots you can tap to enlarge. The site is a refinement of the club's original layout, not a reinvention; structure stays where students already know to find it, and polish comes from type, spacing, borders and soft shadows.

The mood is calm and trustworthy, like notes a friend marked up for you (theme chosen 2026-12-17). Contrast comes from the green family itself: a mint-grey page under white cards, a highlighter stroke under section titles, solid forest step numbers on a dotted line, and mint-wash note bubbles with a pressed forest bottom edge.

**Key Characteristics:**
- White header with a thin border on every page, so it stands apart from the mint home top; mint (#d2f2e3) footer; a hill edge with a thin line rises above the footer. Home, guide pages, Campus Map and About share the mint hill top; Home continues in soft white (#fafcfa), while guide pages, Campus Map and About continue in Guide Paper (#f1f7f3) with a whisper-light 22px dot grid (#dce9e1). No dark bands anywhere.
- Lora serif headings over Inter body, both self-hosted.
- One white card per topic in a narrow 800px reading column.
- Forest green (#0b3c25) is the only accent, used for headings, links, focus and the chat button.
- Screenshots are real, bordered and tap-to-enlarge, never framed in fake chrome.

## Colors

One quiet green family on near-white, with ink for text; color carries meaning (link, heading, action) rather than decoration.

### Primary
- **Forest** (#0b3c25): links, nav active state, focus ring, solid timeline badges and dotted timeline line, tip-box edge, chat button, user chat bubbles.
- **Forest Hover** (#1a6b46): hover state for links and forest-filled buttons.

### Secondary
- **Mint** (#d2f2e3): hill top of Home, guide pages and About, footer, home card badges, timeline numerals, button hover fill, text selection, checklist icon disc, mobile subsection rule.
- **Accent Soft** (#5fba8d): tapered crescent underline (`title-underline.svg`) under hero titles and guide section h2s, intro link underline, home card hover edge. Never text.
- **Highlight** (#b9ecd3): reserved soft mint highlight tint.
- **Mint Wash** (#eaf6f0): tip boxes (guide-note), chat header, nav hover and list-row hover.

### Neutral
- **Page Mist** (#eef5f0): Campus Map background and chat message area.
- **Soft White** (#fafcfa): home page below the hills. Guide pages and About use **Guide Paper** (#f1f7f3) with a 22px `#dce9e1` dot grid.
- **Card White** (#ffffff): header, guide sections, home cards, About card, dropdowns, figures.
- **Ink** (#0b1a13): headings outside guide cards, primary text.
- **Ink Muted** (#44564b): paragraphs inside cards, captions, nav links at rest.
- **Border** (#d3e2d9): every card, figure and divider edge.
- **Border Strong** (#6f8b7c): form fields and rail markers (3.7:1 on white).

### Named Rules
**The Light Frame Rule.** Header is white, footer is mint. Never a dark green header, hero band or section band.

**The One Accent Rule.** Forest is the only saturated color. Tints of it (mint, mint wash) are fills; no second hue.

## Typography

**Display Font:** Lora (Georgia, serif), weights 600-700. Warm, bookish serif for every h1-h3 and the chat title.
**Body Font:** Inter (system-ui, sans-serif), weights 400-600. Neutral and highly legible for steps, links and UI.

Both are self-hosted variable woff2 (latin subset) in `React/src/assets/fonts/`. No other families.

### Hierarchy
- **Display** (700, clamp 2.125-3.25rem, 1.12, -0.01em): page h1 only (home welcome, PageIntro, About).
- **Headline** (700, clamp 1.5-1.875rem, 1.35): guide section h2, in ink, inline with a clean tapered crescent underline (`title-underline.svg`) along the baseline.
- **Title** (700, 1.25rem, 1.3): step titles (h3) beside timeline badges; home card titles use 1.375rem.
- **Lead** (400, 1.1875rem, 1.55, max 60ch): the one-line summary under an h1.
- **Body** (400, 1.0625rem, 1.6, max 65ch): paragraphs, muted inside cards.
- **Label** (600, 0.875rem): trail details (400), captions (400), footer fine print.

## Layout

- Containers: 1120px full shell (header, home grid, footer); 800px narrow column for guide pages and About; campus map widens to 1054px. Gutter 3rem total (2.5rem under 768px).
- Header: white, sticky, 76px tall (64px mobile). Logo plus "De Anza Guide" in Lora on the left; 5 menu items grouped on the right, About Us set apart by a thin line. Pages with 2+ sections get a dropdown (hover or chevron), each entry with a short line under it. Under 960px it collapses to a hamburger with expandable section lists.
- Home: two-tone. Mint top under the white header, ends in a layered hill edge behind the cards (`hills.svg`), soft white below; faint map lines fade in at the top right. Left-aligned one-line h1 "Welcome to De Anza" (clamp to 5.25rem, forest) with a restrained brush stroke under "De Anza", lead below it (36rem) linking the club; then a row of 4 photo cards, then the "Question not in the guides?" panel (mint wash, copy left, question box + 3 example chips right). No pictures or drawings in the welcome area. Top spacing uses vh clamps so welcome + full card row fit a 1280x650 laptop viewport. Cards: 2 columns under 1000px; under 620px compact rows with a 104px image on the left.
- Guide pages (Registration, Transferring, VTA): PageIntro on the mint hill top (forest h1 up to 4rem with a restrained brush stroke, lead, "On this page" trail); the hill edge starts just below the intro, behind the first card, and never crosses text. Then stacked white guide-section cards, 2.5rem apart.
- Campus map: two columns (map 1.6fr, locations list 1fr), single column under 768px.
- About: same mint hill top ("Main.cpp" + one line), then one white card with all sections.
- Footer: mint band, 3 columns (club blurb, quick links, contact), 2 columns on mobile with extra bottom room for the chat button.
- Breakpoints in use: 1000px, 960px (menu), 768px, 620px, 560px.

## Elevation & Depth

Nearly flat, with one soft ambient lift for cards and one stronger lift for floating layers. Borders do most of the separating.

**Shadow Vocabulary:**
- **card** (`0 1px 2px rgba(13,30,22,0.04), 0 8px 24px rgba(13,30,22,0.05)`): guide sections, home cards, figures, About card, map list.
- **raised** (`0 12px 32px rgba(13,30,22,0.14)`): dropdowns, mobile menu, chat button and window, home card hover.
- **header-scrolled** (`0 6px 20px rgba(13,30,22,0.06)`): header once the page scrolls.

**The Border First Rule.** Every card has a 1px #d3e2d9 border; shadow is a whisper on top, never the only edge.

## Shapes

- Guide sections and home cards: tab radius `4px 14px 14px 14px` (`--radius-tab`), one tight top-left corner like a page tab. Chat window: 14px radius. Figures, dropdowns, inputs: 8px. Small icon buttons and menu rows: 6px.
- Fully round (999px / 50%): timeline badges, chat button, send button, figure zoom hint and the VTA directions link.
- Chat bubbles: 14px with one 4px tail corner.
- Pill shape is for small tappable controls only, never for headings or section titles.

## Components

**Guide Section** - one topic per card. White, 1.5px `#1e4d36` border with a 4px `#0b3c25` bottom lip and soft shadow, tab radius, padding 2.5rem 3rem 3rem (1.5rem 1.25rem 1.75rem mobile). h2 in ink Lora with an inline `title-underline.svg` tapered crescent underline along the baseline (`box-decoration-break: clone` so wrapped lines each get the underline, plus card-white `text-shadow` so descenders break cleanly); paragraphs muted, 65ch. Optional closing note (`GuideNote`) is a mint-wash speech bubble (`16px 16px 4px 16px`) with a `1.5px` forest border, `4px` bottom lip, round forest icon badge, and optional `8px` forest action button.

**Timeline** - numbered steps for ordered tasks only. 2px dotted forest line at the left; 2rem solid forest badge with mint Lora 700 numeral; h3 step title level with the badge.

**Figure** - real screenshot in a 1px bordered, 8px-radius frame with card shadow, viewport-capped height (max 19rem, tighter in multi-figure grids), small round zoom hint bottom-right (mint on hover). Tap opens a dialog: natural size on desktop, full-screen pan on phones, round forest close button.

**PageIntro** - pass `brushedWords` for the mint hill top and clean tapered crescent underline (`title-underline.svg`). h1, lead, then the "On this page" trail: one ring per section joined by a dotted forest line, Lora name, small muted detail ("8 steps in MyPortal"). Hover fills the ring and underlines the name. Under 56em the trail runs down the page. Hero `BrushUnderline` renders `title-underline.svg` (`clamp(10px, 0.24em, 18px)` height, `0.88` opacity), with a subtle 4-way mint `text-shadow` so descenders break cleanly.

**Resource Card (home)** - photo on top with a soft wave as its lower edge, round mint icon badge on the wave, Lora title, muted description, divider, then a row with the forest action label and one true fact ("8 steps"). Hover: card stays still, photo zooms 1.05, badge turns forest, bottom row tints mint wash, arrow nudges 3px.

**Ask Chatbot Panel** - round forest icon, title, question box, "Or try one of these:" chips with small arrows. 18px corners with one 4px corner, like a speech bubble. Ask is always solid; an empty question shows a short message under the box.

**Motion** - CSS only, ease `--ease-out`. One authored moment: on home load the brush stroke draws under "De Anza" (0.75s), the lead fades in, the 4 cards rise 18px in sequence 70ms apart. Elsewhere motion is feedback only (hover, press, menu). Resting states are always visible; reduced motion cuts durations and delays to ~0 in global.css.

**Navigation** - muted Inter 500 links; hover and active turn forest with a 2px underline that scales in from the center. Chevron buttons get a mint-wash fill when open; dropdown is a white raised panel of section links: bold name plus one muted line saying what it is.

**Link lists** - unordered sets (TAG campuses, map locations, footer) are plain lists with dividers and an external-link icon, never numbered. Checklists use a small mint disc with a forest check.

**Chat** - 60px forest round button fixed bottom-right, starts closed. Window is a 380px white card: mint-wash header with Lora title, page-mist message area, forest user bubbles, white bordered assistant bubbles.

**Focus** - one ring everywhere: 2px solid forest, 2px offset.

## Do's and Don'ts

### Do:
- **Do** keep the original layout: light header with logo and 5 menu items with section dropdowns, home welcome over 4 photo cards in one row, guide cards in the 800px column, 2-column campus map, About as one white card, mint footer, closed round chat button.
- **Do** use Lora (600-700) for headings and Inter for everything else.
- **Do** use the tokens in `React/src/styles/global.css` instead of raw values.
- **Do** use Timeline only for steps that happen in order, and plain lists for everything else.
- **Do** show real screenshots in Figure so students can tap to enlarge.
- **Do** keep tap targets at least 44px on phones.
- **Do** write plain ASCII text and the short dash "-" only.

### Don't:
- **Don't** use a dark green header, hero band or section bands.
- **Don't** add call-number or code labels like "REG.1" to sections.
- **Don't** introduce other fonts.
- **Don't** remove the photo cards from the home page.
- **Don't** use smooth gradients, glow, glass or backdrop blur. (Hard-stop gradients that draw the highlighter mark and the dotted timeline line are fine.)
- **Don't** wrap screenshots in fake browser frames.
- **Don't** make headings pill-shaped.
- **Don't** put eyebrow or kicker labels above headings.
- **Don't** number items that have no order.
- **Don't** use emoji as icons; use lucide-react icons.
- **Don't** use long dashes anywhere.
