# Evision IT design system

The rules the site is built on. Tokens live in `app/globals.css`; components and
page patterns live in `app/estate.css` (`@layer components`). Change values there,
not in pages.

## Voice of the design

Calm, exact, a little technical. Navy and cyan carry the page; one hot colour marks
the action. No decoration that doesn't say something: no gradient text, no
eyebrow labels above headings, no grids of icon cards, no badges, no invented
numbers.

## Colour

Semantic tokens; light values first, dark values second.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--ground` / `--background` | `#eef1ec` | `#0b1030` | Page. Dark mode is deep navy, never black. |
| `--field` | `#e3e8e1` | `#141b44` | Alternate section band (`.estate-section--field`). |
| `--raised` | `#f8faf6` | `#1a2252` | Panels that sit above the page (form, menu card). |
| `--foreground` | `#0a1665` | `rgb(233 237 243 / .92)` | Body text. Dark text is 92%, never pure white. |
| `--muted-foreground` | `#3b4566` | `#aab3cf` | Secondary text. 8.3:1 / 8.9:1. |
| `--accent` | `#095f79` | `#6fd6f4` | Links, focus ring, small accents. 6.3:1 / 11.1:1. |
| `--lamp` | `#97500f` | `#f3b25e` | The logo dot. Brand only, not UI. |
| `--loud` | `#e8590c` | `#ffb547` | **The primary action only.** Label is navy `#0b1030` (5.2:1 / 10.6:1). |
| `--hairline` | navy 14% | mist 12% | Borders and dividers. |

**One loud colour.** `--loud` appears on the main button of a screen and on the
quick-contact dock button, nowhere else. If two things on one screen are loud,
one of them is wrong.

Contrast floor: text 4.5:1, large text and UI edges 3:1. Check new pairs before
shipping.

## Type

- Display: Schibsted Grotesk (`--font-display`), headings and the wordmark.
- Body: Geist (`--font-sans`).
- Sinhala, Tamil, Arabic: Noto Sans Sinhala / Tamil / Arabic, picked by `lang`.
- Sentence case everywhere. Buttons are a verb and an object ("Send message").
- Body 16–17px, line length 60–75ch (`.article-body`).

## Shape and depth

- Buttons are pills: radius = height / 2. Primary is 48px tall (56px on forms),
  24px side padding, one icon 10px from the label.
- Panels: 1.5rem radius outside; inner radius = outer − padding.
- Light comes from above: shadows fall down. In dark mode, depth is a lighter
  surface plus a hairline edge; buttons glow instead of casting shadows.

## Motion

- Ease-out for anything entering or answering: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`.
- Drawers and the side menu: `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`.
- UI feedback starts on press and finishes under 300ms. Press: `:active { scale(0.97) }`.
- Animate `transform` and `opacity` only.
- Hover effects only inside `@media (hover: hover) and (pointer: fine)`.
- `prefers-reduced-motion`: no movement; the hero WebGL shows one still frame.
- Content is visible by default. Reveal-on-scroll may add polish, never hide text.

## Shell

- **Header**: logo left, nav, theme and language, one loud contact button.
- **Side menu (mobile)**: the page shrinks to 86% around the centre of the view,
  rounds its corners and slides aside; the surround takes the menu's colour; the
  page underneath does not scroll.
- **Quick-contact dock**: appears after the hero; only its button and open
  options catch taps.
- **Footer**: translated about line, Build / Run / Company / Legal columns.

## Page patterns (`app/estate.css`)

| Class | What it is |
| --- | --- |
| `PageHead` (`.page-head`) | Every inner page's top: breadcrumbs, one `h1`, lede, optional aside (`data-split`). |
| `.facts` | Short list of confirmed facts beside a page head. |
| `.rows` / `.row` | Linked list rows (name, body, meta, arrow) instead of card grids. |
| `.group` | A titled block of rows or prose. |
| `.article-body`, `.toc` | Long-form reading: articles, privacy, terms. |
| `.climb` (`ProcessClimb`) | The four-step "how a project climbs" sequence, connected by a line. |
| `.contact-form` | Labels above 56px fields, `:user-invalid` errors inline, focus moves to the result. |
| `CloseSection` | The last screen of a page: one clear ask, one loud button. |

## Content rules

Only state what is true and confirmed (see `lib/data.ts` and the dictionaries).
No client logos, case studies, ratings, uptime figures, certifications or
counts unless the company can show them. Every English string change needs
Sinhala, Tamil and Arabic counterparts.
