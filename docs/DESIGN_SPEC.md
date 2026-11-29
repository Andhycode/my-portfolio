# Design Specification — Andhika Bayuputra Portfolio

Reference document for all visual and interaction decisions. Read alongside `AGENTS.md` and `docs/PROJECT_ROADMAP.md`.

## Status legend

| Tag | Meaning |
|---|---|
| **Final** | Agreed decision. Do not change without approval. |
| **Implemented** | Present in the current code and verified. |
| **Planned** | Agreed direction, not built yet. |
| **Pending revision** | Implemented, but does not yet meet a final decision. |

Anything not tagged **Implemented** must not be described as finished.

---

## 1. Design philosophy

**Modern Tech × Retro Tech.**

The site should feel like a developer's workspace: precise, calm, and slightly mechanical. Modern layout discipline and clean typography sit next to retro-computing cues — terminal windows, monospace metadata, numbered sections, thin grid lines, and small status readouts.

Principles:

1. **Restrained, not loud.** The design earns attention through structure and detail, not saturation.
2. **Technical honesty.** Labels, statuses, and terminal text reflect real data or clearly marked placeholders.
3. **Quiet motion.** Animation supports orientation and feedback. It never delays reading or hijacks scrolling.
4. **Readable first.** Contrast, type size, and spacing take priority over decorative effects.
5. **One accent language.** Green is the primary signal color; teal and orange are supporting accents used sparingly.

Avoid:

- Excessive glow or neon outlines.
- Large multi-color gradients.
- Heavy glassmorphism or frosted panels over busy backgrounds.
- Decorative elements that compete with content.
- Fake dashboards, fake metrics, or fake terminal output.

---

## 2. Brand assets

**Final:** personal logo assets belong in `public/images/brand/`.

**Implemented:** the following files exist:

| File | Format | Notes |
|---|---|---|
| `public/images/brand/logo-ab.svg` | SVG, 512×512 | "AB" mark with flanking angle brackets, dark background `#0D0D0D`, light glyph `#C2C6CD`, green accent `#33EC5C` |
| `public/images/brand/logo-ab.png` | PNG, 512×512, RGBA | Raster fallback of the same mark |

**Implemented:** the navbar renders `logo-ab.png` at 32×32 through `next/image` with a static import and an empty `alt`. The surrounding home link carries the accessible name, and the image is preloaded because it sits in the fixed header.

Usage rules:

- Preserve the mark's aspect ratio.
- Do not recolor the logo to match theme tokens; the asset carries its own palette.
- Provide an accessible name on the surrounding link, not on the decorative image.
- The navbar uses the PNG so `next/image` can serve an optimized raster; keep the SVG for large or vector-only contexts.

**Implemented (Phase 7):** favicon, Apple touch icon, and social preview images are derived from the same mark without recoloring. They live in `app/` so the App Router can emit the matching metadata tags.

---

## 3. Color system

**Final:** colors are defined once as CSS variables in `app/globals.css` and mapped to Tailwind utilities through `@theme inline`. Components must use token utilities, not raw hex values.

### Dark theme (default)

| Token | Hex | Usage |
|---|---|---|
| `--background` | `#111713` | Page background |
| `--surface` | `#1B241E` | Cards, panels, nav pills |
| `--primary` | `#0BDA51` | Primary actions, active states, caret, key accents |
| `--secondary` | `#20BFC1` | Secondary highlights, links, supporting data |
| `--accent` | `#F28C38` | Warnings, placeholder markers, small warm accents |
| `--text` | `#F0F2ED` | Primary text |
| `--muted` | `#9BA69D` | Secondary text, labels, metadata |
| `--border` | `#303B33` | Borders, dividers, grid lines |

### Light theme

| Token | Hex | Usage |
|---|---|---|
| `--background` | `#F5F7F3` | Page background |
| `--surface` | `#FFFFFF` | Cards, panels, nav pills |
| `--primary` | `#087F39` | Primary actions, active states, caret |
| `--secondary` | `#168F91` | Secondary highlights |
| `--accent` | `#D97726` | Placeholder markers, warm accents |
| `--text` | `#202820` | Primary text |
| `--muted` | `#68736A` | Secondary text |
| `--border` | `#DDE3DC` | Borders, dividers |

### Rules

- Dark mode is the default. `next-themes` stores the choice in `localStorage`; system preference is not used (`enableSystem={false}`).
- Both themes must remain fully usable. Never design a component for dark mode only.
- Text and background combinations must meet WCAG AA: 4.5:1 for body text, 3:1 for large text and essential UI boundaries.
- Muted text is for supporting information, not for essential body copy.
- Do not introduce new brand hues. Opacity variants of existing tokens are acceptable.
- Selection uses a 28% primary tint. Focus rings use the primary color.
- Subtle background washes (for example `bg-primary/10`) are acceptable; large saturated fills are not.

---

## 4. Typography

**Implemented:** Geist Sans and Geist Mono are loaded with `next/font/google` and exposed as `--font-geist-sans` and `--font-geist-mono`.

### Roles

| Role | Family | Notes |
|---|---|---|
| Body and headings | Geist Sans | Neutral, modern, high legibility |
| Labels, metadata, terminal, code | Geist Mono | Uppercase with wide tracking for labels |
| Numbers and section indices | Geist Mono | `01`, `02`, … used as structural markers |

### Type scale (current and intended)

| Element | Size | Details |
|---|---|---|
| Hero name/role | `clamp(1.75rem, 10cqw, 3.5rem)` | Weight 600, leading 1.05, tracking −0.04em; single line |
| Section heading | `text-3xl` → `md:text-5xl` | Weight 600, tracking tight |
| Body | `text-sm` → `sm:text-base` | Leading 7 |
| Intro paragraph | `text-sm` → `sm:text-base` | Max width `max-w-xl` |
| Eyebrow label | `text-xs` | Mono, uppercase, tracking 0.24em |
| Metadata label | `10–12px` | Mono, uppercase, tracking 0.18–0.20em |
| Button label | `text-sm` → `text-base` (large) | Weight 500 |

### Rules

- **Final:** the Hero name and role must not wrap. They occupy a single line at every supported viewport.
- **Final:** use responsive typography to prevent horizontal overflow.
- **Implemented:** the heading uses `clamp(1.75rem, 10cqw, 3.5rem)` inside an inline-size container with `whitespace-nowrap`. The scale is derived from measured Geist SemiBold metrics (the longest role, "Fullstack Developer", is about 9.62em before tracking), so it stays on one line from 320 px upward. Re-check the scale if the name, roles, or font change.
- Do not use more than two font families.
- Do not use letter-spacing on body copy; reserve wide tracking for uppercase mono labels.
- Keep line length for prose around 60–75 characters.
- Avoid all-caps for sentences; uppercase is for short labels only.

---

## 5. Layout, spacing, and responsive behavior

### Container

**Implemented:** `Container` provides `mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-12` (72rem max width).

The navbar uses its own narrower container: `max-w-5xl`.

### Spacing rhythm

| Context | Value |
|---|---|
| Section vertical padding | `py-20` → `sm:py-24` |
| Hero top padding | `pt-32` → `sm:pt-36` → `lg:pt-40` |
| Hero bottom padding | `pb-20` → `lg:pb-28` |
| Heading to content | `mb-10` → `md:mb-14` |
| Grid gap | `gap-14` → `lg:gap-16` for the hero; `gap-4`/`gap-6` for card grids |
| Inline gaps | `gap-2`, `gap-3`, `gap-2.5` for compact controls |

Use multiples of 4 px. Avoid arbitrary spacing values unless matching an existing pattern.

### Breakpoints

Tailwind defaults:

| Name | Min width | Primary use |
|---|---|---|
| `sm` | 640 px | Larger type, two-column micro-layouts |
| `md` | 768 px | Desktop navbar, two-column card grids |
| `lg` | 1024 px | Split hero, multi-column sections |
| `xl` | 1280 px | Optional wide refinements |

### Responsive rules

- Mobile-first: base styles target the smallest viewport.
- No horizontal scrolling at 320 px.
- The navbar becomes the mobile menu below `md`.
- The hero stacks below `lg`; the visual follows the text.
- Decorative floating elements may hide below `sm` or `md` rather than crowd the layout.
- Prefer responsive type and flexible grids over fixed widths.
- Test with long content: long role names, long project titles, long URLs.

### Scroll behavior

**Implemented:**

- Native smooth scrolling via `scroll-behavior: smooth`.
- `scroll-padding-top: 6rem` so anchored sections clear the floating navbar.
- `data-scroll-behavior="smooth"` on `<html>` for Next.js navigation.
- Under `prefers-reduced-motion`, smooth scrolling is disabled.

Do not add scroll hijacking, scroll-snap traps, or custom scroll containers.

---

## 6. Navbar and mobile navigation

**Implemented.**

### Desktop navbar

- Fixed at the top: `top-3` → `sm:top-4`, with horizontal page padding.
- Floating pill: `max-w-5xl`, height `h-14` → `sm:h-16`, `rounded-2xl`, 1 px border, translucent background (`bg-background/80`), `backdrop-blur-xl`, soft shadow.
- Left: brand link with the 32×32 `logo-ab.png` mark and the `Andhika.` wordmark, which appears from `sm` upward. The image is decorative (`alt=""`); the link carries `aria-label="Andhika Bayuputra — home"`.
- Center: navigation links at `md` and above. Items: Home, About, Skills, Projects, Experience, Contact.
- Active item: `bg-surface`, full text color, `aria-current="location"`.
- Inactive item: muted text, hover to full text color.
- Right: command palette trigger, theme toggle, and, below `md`, the menu button.
- Focus rings: 2 px primary ring with background offset.

### Theme toggle

**Implemented.**

- Circular icon button, 36×36 px.
- Moon icon in light mode, sun icon in dark mode.
- Accessible label: "Toggle color theme".
- Switches between `light` and `dark`; persists via `next-themes`.

### Mobile menu

**Implemented.**

- Trigger: hamburger icon, animated to an X. Rotation and fade are disabled under reduced motion.
- Panel: below the navbar, same max width, rounded 2xl, 1 px border, `bg-background/95`, `backdrop-blur-xl`, strong shadow.
- Maximum height `calc(100svh - 6rem)` with internal scrolling.
- Items are full-width rows with the label on the left and a mono index (`01`–`06`) on the right.
- Active row uses the surface background.
- Opens with fade and a small downward shift (8 px), 180 ms ease-out.
- Closes on link click, Escape, or resize to `md` and above.
- Body scroll is not locked. The panel is a navigation list, not a modal.
- `aria-expanded` and `aria-controls` are set on the trigger.

**Implemented:** focus returns to the trigger when the menu closes with Escape. If the menu closes because the viewport reaches `md`, focus moves to the first desktop navigation link instead of being dropped. `aria-controls` is set only while the mobile panel is mounted.

---

## 7. Hero

**Implemented.**

### Split layout

- Full-width section with `id="home"`.
- Grid: single column below `lg`; two columns at `lg` with `1.05fr 0.95fr` and a 4rem gap.
- Left column: status pills, typing heading, intro, CTAs, social row.
- Right column: `HeroVisual`.
- Text column is capped at `max-w-2xl`; intro at `max-w-xl`.
- A "Scroll to explore" cue sits at the bottom center from `lg` upward.

### Background

- 64×64 px grid lines built from the border token at 14% opacity, masked by a radial gradient so the edges fade out.
- Two soft color washes: primary at the top right, secondary at the lower left, both heavily blurred and low opacity.
- These are subtle depth cues, not glow effects. Do not increase their intensity.

### Status pills

- Availability pill: mono uppercase 10 px, bordered, dot indicator, optional `*` placeholder marker with tooltip.
- Location pill: map pin icon in secondary color, same shape and type.
- Pills wrap on narrow screens.

### Typing heading

**Implemented.**

- Sequence: full name, then each role, looping.
- Greeting changes with the sequence: "Hello, I'm" for the name, "I'm a" for roles.
- Default timings: type 70 ms, delete 35 ms, hold 1600 ms, gap 350 ms.
- Caret: 0.08em wide, 0.82em tall, primary color, blinking at 1.1 s using a step function.
- The heading has an `aria-label` containing the name and all roles.
- A visually hidden line provides static text for crawlers and no-JS contexts.
- Hydration-safe: server and first client render both show empty typed text; animation starts after mount.
- Reduced motion: static name plus primary role, no typing, no caret blink.

**Implemented:** the heading stays on one line at every supported viewport. The container exposes `container-type: inline-size`; the heading uses `clamp(1.75rem, 10cqw, 3.5rem)` with `whitespace-nowrap`. This replaces the previous character-width cap and text balancing, which allowed wrapping.

### CTAs

- Primary: "View Projects" → `#projects`, primary fill, arrow-up-right icon.
- Secondary: "Contact Me" → `#contact`, outline variant, mail icon.
- Both use the shared `Button` primitive, `lg` size.
- Buttons wrap on narrow screens.

### Social row

- Label "Find me" with a short rule.
- Entries are filtered by `getVisibleSocials` in `lib/social.ts`: placeholder entries are skipped, the `href` is trimmed, `mailto:` values must match a basic email pattern, and other links must parse as absolute `http(s)` URLs. GitHub, LinkedIn, Instagram, WhatsApp, and email all render because each now has a valid value; incomplete or invalid entries stay hidden.
- Circular 36 px icon links with accessible labels and tooltips.
- External links use `target="_blank"` and `rel="noopener noreferrer"`.
- A contact icon always links to `#contact`.

**Final:** never render an empty or placeholder social URL. Filtering is required, not optional.

---

## 8. HeroVisual

**Implemented.**

A terminal-inspired workspace card, not a screenshot.

Structure:

- Outer wrapper with a soft primary wash behind it.
- Window card: rounded 2xl, 1 px border, surface background at 85% opacity, shadow, subtle backdrop blur.
- Title bar: three colored dots (accent, secondary, primary), host label `andhika@desk`, terminal icon.
- Body in Geist Mono, 12 px, generous line height:
  - `$ whoami` → full name.
  - `$ role --current` → primary role in secondary color.
  - `$ stack --focus` → first three stack items.
  - Stack chips for all focus items.
  - Footer: status dot, "system online", "200 OK".
- Floating cards: "Focus" (Web + mobile), location, "always compiling". Hidden progressively below `md`/`sm`.
- Decorative corner `+` marks.

**Motion polish (implemented):**

- The three floating cards use CSS keyframes with a 6 px vertical translation, staggered durations of 7.5 s / 9 s / 8.5 s and negative delays, ease-in-out, infinite loop.
- A low-opacity malachite (`#0BDA51`) sweep crosses each card on a longer 11–13 s cycle. It sits behind the text and is invisible at rest.
- On hover-capable pointers, hovering a card pauses its float and scales the surface to 1.05 with a 200 ms ease-out and a slightly stronger green glow. Leaving restores float, size, and glow.
- All motion is disabled under `prefers-reduced-motion`; the sweep stays hidden and the cards remain static and readable.
- The cards contain no controls. Their text is always visible, so touch and keyboard users are not required to hover to access information.

**Final constraints:** no excessive glow, no neon, no heavy glassmorphism. The card may use translucency and shadow, but must remain legible.

---

## 9. Content sections

The About, Skills, Projects, Experience, and Contact sections are implemented in Phase 4. The layouts below remain the visual reference; phase status and open items live in `docs/PROJECT_ROADMAP.md`.

### 9.1 About

- Eyebrow: "About me".
- Heading: "Get to know me."
- Layout: two columns at `lg`; narrative on the left, a compact facts panel on the right.
- Narrative: short introduction, development interests, and educational context. No invented biography.
- Facts panel: location, focus areas, current learning, availability — each only if confirmed.
- Optional portrait: only when a real photo is provided. Use `next/image` with explicit dimensions.
- Keep the section text-led; avoid decorative filler.

### 9.2 Skills

- Eyebrow: "Skills & tech stack".
- Heading: "Tools I work with."
- Group by category: languages, frontend, backend, mobile, databases, tools.
- Each skill is a chip with an icon where a brand logo exists (`react-icons`) or a Lucide fallback.
- Do not show percentage bars, proficiency scores, or invented years of experience.
- Optional short note per group explaining how the tools are used.
- Responsive: two columns at `md`, three or four at `lg`.

### 9.3 Projects

**Implemented:** the responsive bento grid, project cards, and detail modal are in place.

- Eyebrow: "Featured projects".
- Heading: "Things I have built."
- Bento grid (section 10).
- Cards show the approved title, short description, tech chips, and only links that exist.
- Sorting is by editorial order, not invented popularity.
- Category filtering is **deferred**: there are three approved projects and no approved category taxonomy. Do not add filters to satisfy a checklist.
- The image lightbox is **deferred**: no real project screenshots exist.
- An empty state is **not applicable** while approved project data exists.

### 9.4 Experience

- Eyebrow: "Experience & education".
- Heading: "The journey so far."
- Vertical timeline with a thin rule and compact nodes.
- Education and experience are separate groups.
- Each entry: title, organization, period, one or two lines of context.
- Missing entries use a clearly marked placeholder, not a fabricated role.
- Mobile: single column with the rule on the left.

### 9.5 Contact

**Final:** Milestone 4 refined direction.

- Eyebrow: "GET IN TOUCH" with a short decorative rule.
- Two balanced columns at `lg`: contact information on the left, form card on the right. Stack on smaller screens.
- Left column: heading "Let's build something together.", the approved description, an email card, a WhatsApp card, and a "FOLLOW ME" icon row.
- Email and WhatsApp values come from validated social data. GitHub, LinkedIn, and Instagram icons render only when their profile URLs are valid; never invent a destination.
- The email card includes a keyboard-accessible "Copy email" control. It uses the Clipboard API with a legacy fallback, changes its label to "Copied" or "Copy failed", and announces the result through a polite live region.
- Right column: "Send a Message" form with Name and Email side by side from `sm`, full-width Subject and Message fields, and a full-width malachite submit action.
- The form validates required fields and email format, then opens the visitor's email app through `mailto:andhisan283@gmail.com`. The generated message includes the visitor's name, email, subject, and message.
- No backend, storage, fake delivery message, or unverified response-time claim. A short note explains that submitting opens the visitor's email app.

**Implemented:** `components/sections/Contact.tsx` and its focused child components follow this direction. Phase 5 added the copy-email interaction.

### 9.6 Footer

**Final:** Milestone 4 revision — a quiet technical end-cap, deliberately separate from the Contact section. The manually edited version is intentional user work and is preserved byte-for-byte.

- Do not use the personal logo, handle, navigation links, section names, or social icons. Social icons belong in Contact.
- Use a subtle top border and optional low-opacity grid or corner marks built from existing border and primary tokens.
- Mono technical metadata may appear as decorative text such as `// end of page` and `EOF`, marked `aria-hidden`; do not invent statistics or system claims.
- The copyright line contains the current year generated at render time. The preserved manual copy includes the personal name and "Made with love, code, and curiosity in Bandung"; the city remains an unverified content blocker in the roadmap.
- Stack on mobile; compose a compact row from `sm` upward. No horizontal overflow.
- Dark and light themes use existing tokens. No glow, heavy blur, or large gradients.

**Implemented:** `components/layout/Footer.tsx` is the preserved manual version. Do not reformat, reset, or redesign it without explicit approval.

---

## 10. Bento project layout

**Implemented (two-column variant).**

- Grid: one column on mobile, two from `md`; the featured project spans both columns. The original 12-column span mock is not used because there are only three approved projects.
- Gaps: `gap-4` → `sm:gap-6`.
- Card radius: 1rem–1.5rem, consistent within the grid.
- Border: 1 px border token; surface background.
- Card padding: 1.25rem → 1.5rem.
- Every card remains readable at a single-column span.
- Hover: border shifts toward primary and the card lifts by 2–4 px. No large scale, no glow.
- Focus: the whole card is a single dialog trigger; nested links need separate hit areas and labels.
- Previews are CSS compositions marked `aria-hidden`, not fabricated screenshots.
- Empty state: not applicable while approved project data exists.

---

## 11. Project detail modal and image lightbox

**Modal implemented; lightbox deferred.**

### Modal

- Triggered from a project card; URL state is optional but preferred so the view can be shared.
- Overlay: near-black at 60–70% with a light blur.
- Panel: centered, `max-w-3xl`, max height `90svh`, internal scrolling, 1.5rem radius, 1 px border, surface background.
- Content: title, summary, role, tech stack, links that exist, and a longer description.
- Close: visible close button, Escape, and overlay click.
- Behavior: focus trap, initial focus on the panel or close button, focus restored to the trigger, background scroll locked, `role="dialog"`, `aria-modal="true"`, `aria-labelledby`.
- Mobile: near-full-width panel with safe-area padding.
- Reduced motion: instant open/close, no scale or slide.

### Lightbox — deferred

- No real project screenshots exist, so no lightbox is shipped. Category filtering and an artificial empty state are deferred for the same reason: the approved data set is small and complete.
- Full-screen viewer for project screenshots.
- Backdrop near-black; image contained within 85–90% of the viewport.
- Controls: previous, next, close; counter such as "2 / 5".
- Keyboard: arrow keys, Escape, Tab within controls.
- Alt text comes from project data; decorative thumbnails are marked appropriately.
- No swipe-only interaction; provide visible buttons.
- Reduced motion: no zoom transition.

---

## 12. Developer Terminal

**Implemented (Phase 5).**

A safe, simulated terminal. It never executes OS commands.

- Section with a terminal window styled like `HeroVisual`, but larger and interactive.
- Prompt: `guest@andhika:~$`.
- Input with a visible label and mono font; command history with arrow keys.
- Allowlisted commands only: `help`, `whoami`, `about`, `skills`, `projects`, `experience`, `contact`, `github`, `theme`, `clear`.
- Unknown commands return a short, friendly message and a pointer to `help`.
- Output is plain text; no HTML injection. Long output scrolls within the panel.
- Output region uses `aria-live="polite"`; the input remains keyboard accessible.
- Reduced motion: output appears instantly.
- No fake system information, no fake uptime, no fake network calls.
- Mobile: input stays above the keyboard; output has a bounded height.

Implementation: `components/terminal/DeveloperTerminal.tsx`, `lib/terminal.ts`, and `data/terminal.ts`.

---

## 13. GitHub Activity

**Implemented (Phase 5).**

- Server route: `app/api/github/route.ts`.
- Data: public repositories, primary language, stars, forks, topics, and update time.
- Cache: server-side revalidation around one hour to respect unauthenticated rate limits.
- Optional `GITHUB_TOKEN` raises limits; it must never reach the client.
- Display four to six repositories, newest or manually selected.
- Contribution graphs and contribution counts are **not** shown. There is no trustworthy unauthenticated source.
- Loading: skeleton matching the final card size.
- Error: short message plus a link to the GitHub profile. No fabricated fallback data.
- Cards follow the project card language: border, surface, mono metadata, restrained hover.

Implementation: the route filters forks and archived repositories, returns at most six cards, and shows a retry action in the error state. A small profile summary shows the real public repository and follower counts from the API.

---

## 14. Command Palette

**Implemented (Phase 5).**

- Shortcut: `Ctrl + K` on Windows/Linux, `Cmd + K` on macOS.
- Also reachable from a visible trigger in the navbar.
- Overlay with a centered panel, `max-w-xl`, search input at the top, result list below.
- Results include section navigation and real actions only:
  - Go to Home, About, Skills, Projects, Experience, Contact.
  - Go to the GitHub activity and Developer Terminal sections.
  - Toggle theme.
  - Open GitHub.
  - Copy email — only when an email exists.
  - Download CV — only when the PDF exists. Not shown because no PDF exists.
- Search filters by label and keywords; show at most eight results; display a clear empty state.
- Keyboard: arrow keys move, Enter runs, Escape closes, Tab stays inside the dialog.
- ARIA: combobox/listbox pattern with `aria-activedescendant`, labelled input, and result counts.
- Focus returns to the trigger on close; background scroll is locked.
- Reduced motion: instant appearance.

Implementation: `components/command/CommandPalette.tsx` uses a native `<dialog>` opened with `showModal()`. The trigger is the search control in `components/navigation/Navbar.tsx`.

### 14.1 Copy email, scroll progress, and pointer effects

**Implemented (Phase 5).**

- **Copy email:** the Contact email card has a 36 px-tall copy control. It writes the real address through the Clipboard API and falls back to a hidden textarea when permission is denied. The visible label changes to "Copied" or "Copy failed", and a polite live region announces the result.
- **Scroll progress:** a 2 px bar fixed at the top of the viewport scales horizontally with the document scroll ratio. It uses a transform only and adds no layout work.
- **Section reveal:** sections below the hero fade in and translate 16 px once when they enter the viewport. The hero stays immediately visible. Reduced motion shows static content.
- **Custom cursor:** a 28 px trailing ring and a 4 px dot follow fine pointers. The native cursor is never hidden, and the overlay uses `pointer-events: none`, so clicking, selection, and accessibility are unaffected. It is not mounted on touch devices or when reduced motion is preferred.
- **Magnetic buttons:** the two hero actions move at most 6 px toward the pointer. The effect is limited to mouse pointers, resets on leave and blur, and is disabled under reduced motion.

---

## 15. Motion and interaction guidelines

| Interaction | Duration | Easing | Notes |
|---|---|---|---|
| Hover color/border | 150–200 ms | ease | Color and border only |
| Button press | 150 ms | ease-out | Slight brightness/scale feedback |
| Navbar/menu open | 180 ms | ease-out | Opacity plus 8 px shift |
| Mobile icon swap | 150 ms | ease-out | Rotate and fade |
| Section reveal | 400–700 ms | ease-out | Opacity plus 8–16 px translate |
| Stagger | 40–80 ms | ease-out | Small groups only |
| HeroVisual float | 7.5–9 s loop | ease-in-out | 6 px rise, staggered delays |
| HeroVisual light sweep | 11–13 s loop | linear | Low-opacity malachite, behind text |
| HeroVisual hover | 200 ms | ease-out | Pause float, scale 1.05, subtle glow |
| Scroll progress | — | — | Direct `scaleX`; no transition or layout animation |
| Magnetic offset | 140 ms | ease-out | At most 6 px; fine pointers only |
| Cursor trail | 100–150 ms | ease-out | Fine pointers only; not mounted under reduced motion |

Rules:

- Animate `transform` and `opacity`; avoid width, height, top, and left.
- One motion idea per element. Do not combine float, glow, and scale simultaneously.
- No scroll hijacking, no scroll-jacking libraries, no autoplay media.
- No infinite animation near reading content except the typing caret.
- Disable decorative motion under `prefers-reduced-motion` and on touch devices where relevant.
- Keep hover effects subtle; the interface should remain calm.
- Motion must never be the only signal that an action occurred; pair it with a visible state change.

---

## 16. Accessibility and reduced motion

### Structure

- Landmarks: `header`, `nav`, `main`, `section`, `footer`.
- One `h1` (the hero heading); section headings are `h2`; subheadings are `h3`.
- Skip link to `#main-content`, visible on focus.
- Active navigation uses `aria-current="location"`.

### Keyboard and focus

- Every interactive element is reachable by Tab in a logical order.
- Focus ring: 2 px primary outline with 3 px offset (global `:focus-visible`).
- Icon-only buttons have accessible names.
- Mobile menu closes on Escape.
- Modals and the command palette trap focus and restore it.
- Lightbox supports arrow keys and Escape.

### Content

- Images have meaningful `alt` text unless decorative.
- Do not rely on color alone for status; pair dots with text.
- Placeholder markers are textual (`*` plus tooltip), not color-only.
- Links that open a new tab are identifiable by context or label.
- Error and empty states are written in plain language.

### Motion

- Global CSS disables animations and transitions under `prefers-reduced-motion`.
- JavaScript-driven motion checks the preference through Motion's `useReducedMotion`.
- Reduced-motion behavior:
  - Hero shows the static name and primary role.
  - Caret does not blink.
  - Menu and modal transitions are instant.
  - HeroVisual does not float or sweep.
  - No parallax, custom cursor, or magnetic effects.
  - The scroll progress bar remains visible but does not animate.

### Targets and contrast

- Minimum target: 36×36 px; primary actions at least 44 px tall.
- Body text contrast ≥ 4.5:1; large text and UI boundaries ≥ 3:1.
- Verify both themes after any color change.

---

## 17. Open items and revision tracking

The following items are not yet complete. Track them in `docs/PROJECT_ROADMAP.md`.

| Item | Status |
|---|---|
| Hero name and role never wrap | Implemented and browser-verified at 320–1440 px |
| Responsive typography audit with no horizontal overflow | Implemented and browser-verified in both themes |
| HeroVisual float, light sweep, hover pause/scale | Implemented; hover scale disabled under reduced motion |
| Personal logo integration in the navbar | Implemented |
| Social link validation and filtering | Implemented |
| About, Skills, Experience, Contact | Implemented |
| Projects bento grid and detail modal | Implemented |
| Projects category filters, lightbox, empty state | Deferred with reasons in §9.3 |
| Footer | Implemented and preserved byte-for-byte |
| Developer Terminal | Implemented (Phase 5) |
| GitHub Activity | Implemented (Phase 5) |
| Command Palette | Implemented (Phase 5) |
| Copy email, scroll progress, reveal, cursor, magnetic buttons | Implemented (Phase 5) |
| Optional easter egg | Deferred; optional and not requested |
| Favicon, OG image, sitemap, robots | Implemented in Phase 7; see `docs/PROJECT_ROADMAP.md` |

Placeholders must remain clearly marked until the corresponding content or asset is provided.
