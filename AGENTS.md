# AGENTS.md

Permanent working instructions for coding agents on this repository.

Read this file, `docs/DESIGN_SPEC.md`, and `docs/PROJECT_ROADMAP.md` before making changes. If a task conflicts with these documents, stop and ask instead of guessing.

---

## 1. Project overview

A personal portfolio for **Andhika Bayuputra**, a fullstack developer. The site is a single-page portfolio built with the Next.js App Router, with a floating navigation bar, a split hero, and content sections for About, Skills, Projects, Experience, and Contact.

**Status of work:** `docs/PROJECT_ROADMAP.md` is the single source of truth for phase status, the active phase, and open items. Read it at the start of every task; do not duplicate progress status in this file.

The site is English-only. There is no language switcher. Dark mode is the default. The visual direction is **Modern Tech × Retro Tech**.

---

## 2. Technology stack

Versions below reflect `package.json`. Do not upgrade, downgrade, add, or remove dependencies without explicit approval.

### Runtime

| Package | Version | Purpose |
|---|---|---|
| `next` | 16.4.6 | App Router, Turbopack |
| `react` | 19.3.1 | UI runtime |
| `react-dom` | 19.3.1 | DOM renderer |
| `motion` | 14.14.0 | Animation and interaction |
| `next-themes` | 0.4.6 | Theme switching and persistence |
| `lucide-react` | 1.77.0 | UI icons |
| `react-icons` | 5.7.0 | Brand and technology logos only |
| `clsx` | 2.1.1 | Conditional class names |
| `tailwind-merge` | 3.7.1 | Tailwind class conflict resolution |

### Development

| Package | Version | Purpose |
|---|---|---|
| `typescript` | 5.9.3 | Strict type checking |
| `tailwindcss` | 4.3.5 | Utility CSS |
| `@tailwindcss/postcss` | 4.3.5 | Tailwind 4 PostCSS integration |
| `eslint` | ^10.15.0 | Linting |
| `eslint-config-next` | 16.4.6 | Next.js and TypeScript rules |
| `@types/node` | 24.19.2 | Node types |
| `@types/react` | 19.3.0 | React types |
| `@types/react-dom` | 19.2.3 | React DOM types |

### Deliberately not used

- `framer-motion` — `motion` is the single animation library.
- `typewriter-effect` — the typing animation is a custom hook.
- Large UI component libraries — primitives are built in `components/ui/`.
- Form or email services — contact uses an honest `mailto` fallback until a backend exists.

### Configuration facts

- App Router without a `src/` directory.
- Path alias `@/*` maps to the project root.
- TypeScript strict mode plus `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`.
- Tailwind CSS 4 through `@tailwindcss/postcss`; tokens live in `app/globals.css`.
- ESLint flat config using `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`.
- `next lint` no longer exists in Next.js 16; lint runs through the ESLint CLI.
- Environment variables: `NEXT_PUBLIC_SITE_URL` and optional `GITHUB_TOKEN` (see `.env.example`).

---

## 3. Folder structure

```text
.
├── app/
│   ├── api/github/route.ts  # Cached public GitHub data
│   ├── globals.css          # Design tokens, base styles, reduced-motion rules
│   ├── layout.tsx           # Fonts, metadata, theme provider, skip link
│   └── page.tsx             # Composes navigation, sections, effects, palette
├── components/
│   ├── command/             # Command Palette
│   ├── contact/             # Contact details, form, socials, copy email
│   ├── effects/             # Scroll progress, reveal, cursor, magnetic
│   ├── github/              # GitHub activity UI
│   ├── layout/              # Theme provider, Footer
│   ├── navigation/          # Navbar, ThemeToggle
│   ├── projects/            # Project card, modal, preview, status badge
│   ├── sections/            # Page sections
│   ├── terminal/            # Developer Terminal
│   └── ui/                  # Button, Container, IconButton, SectionHeading
├── data/                    # Content, commands, terminal, navigation
├── docs/
│   ├── DESIGN_SPEC.md
│   ├── PROJECT_AUDIT.md     # Local only, excluded from Git
│   └── PROJECT_ROADMAP.md
├── hooks/                   # useActiveSection, useTypewriter
├── lib/                     # Clipboard, GitHub, terminal, formatting, validation
├── public/
│   └── images/brand/        # logo-ab.svg, logo-ab.png
├── types/                   # Shared TypeScript types
├── .env.example
├── AGENTS.md
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

Future additions (do not create until the relevant phase):

```text
public/documents/            # CV, only when supplied
public/icons/                # Favicon and app icons (Phase 6)
```

---

## 4. Architecture and component guidelines

1. **Server Components by default.** Add `"use client"` only for state, event handlers, browser APIs, or animation. Keep client boundaries small.
2. **Content lives in `data/`.** Components must not hardcode profile copy, project data, skills, or navigation items. Add or extend a type in `types/` when the data shape changes.
3. **Business logic lives in `lib/` or `hooks/`.** Fetching, formatting, and reusable behavior do not belong in presentational components.
4. **Primitives live in `components/ui/`.** Section components compose primitives instead of duplicating button, container, or heading markup.
5. **Sections stay split.** A section should be a small composition of focused components, not one large file.
6. **Use the `cn` helper** from `lib/cn.ts` for conditional classes. Do not concatenate class strings manually.
7. **Prefer named exports.** Only `app/page.tsx`, `app/layout.tsx`, and similar framework files use default exports.
8. **No `any`.** If a type is genuinely unknown, use `unknown` and narrow it. Do not silence TypeScript with casts.
9. **Do not modify the Phase 2 foundation** (`app/globals.css` tokens, `app/layout.tsx` metadata and theme setup, `components/ui/` primitives) without a clear technical reason. If a change is required, explain it in the report.
10. **No decorative dead controls.** Every button and link must have a real action. Do not ship disabled-looking UI that pretends to work.

---

## 5. Design direction

The full specification is in `docs/DESIGN_SPEC.md`. Summary of non-negotiable decisions:

- **Modern Tech × Retro Tech**: terminal and workspace cues, monospace metadata, numbered sections, restrained grid lines, soft surfaces.
- Dark mode is the default; light mode is fully supported.
- Accent palette is green, teal, and warm orange. Do not introduce additional brand hues.
- Typography is Geist Sans for prose and headings, Geist Mono for labels, metadata, and terminal text.
- **Avoid excessive glow, neon, gradients, and glassmorphism.** Subtle `backdrop-blur`, faint grid lines, and low-opacity color washes are acceptable; heavy blur, rainbow gradients, and neon outlines are not.
- No language switcher. All user-facing copy is English.
- The Hero name and role must never wrap to a second line. Use responsive typography and clamp/overflow protection rather than shrinking text arbitrarily.
- Social links render only when a valid URL exists. Empty or placeholder URLs are filtered out.
- The navbar uses `logo-ab.png` from `public/images/brand/`. Keep the mark's aspect ratio and palette; do not recolor it.

---

## 6. Responsive design

- Mobile-first. Test at 320 px, 375 px, 768 px, 1024 px, and 1440 px widths.
- Tailwind default breakpoints apply: `sm` 640 px, `md` 768 px, `lg` 1024 px, `xl` 1280 px.
- The navbar switches between desktop and mobile at `md`.
- The hero switches from stacked to split layout at `lg`.
- Use the shared `Container` (`max-w-6xl`, padding `px-5 sm:px-8 lg:px-12`) for section content.
- Use responsive type scales, not fixed pixel sizes, for large headings.
- No horizontal overflow at any viewport. Long names, roles, URLs, and code snippets must be handled with wrapping, truncation, or responsive sizing — except the Hero name and role, which must not wrap.
- Touch targets must be at least 36×36 px; primary actions should be at least 44 px tall.

---

## 7. Animation guidelines

- Use `motion` from `motion/react` only. Do not import `framer-motion`.
- Animate `transform` and `opacity`; avoid animating layout properties.
- UI transitions: 150–250 ms. Content reveals: 400–700 ms. Staggers: 40–80 ms.
- Prefer `easeOut` for entrances and short linear/ease transitions for hover states.
- No scroll hijacking, scroll-jacking libraries, or forced smooth scrolling beyond the native `scroll-behavior` already configured.
- Parallax, custom cursors, and magnetic buttons are optional and must be disabled on touch devices and under `prefers-reduced-motion`.
- Typing animation is implemented in `hooks/useTypewriter.ts` and must remain hydration-safe. Do not render different text on the server and first client render.
- Under reduced motion, show static content: the name plus the primary role, no typing, no floating, no blinking caret.
- HeroVisual motion is implemented with CSS keyframes: a slow float, a subtle malachite sweep, and a hover state that pauses floating and scales the card to 1.05. Keep the effect quiet.

---

## 8. Accessibility

- Use semantic landmarks: `header`, `nav`, `main`, `section`, `footer`. One `h1` per page; do not skip heading levels.
- Keep the skip link working (`#main-content`).
- All interactive elements must be keyboard reachable and have a visible `:focus-visible` state.
- Use `aria-current="location"` for the active navigation item.
- Icon-only controls require an accessible name. Use `IconButton` or an equivalent pattern.
- Decorative visuals use `aria-hidden="true"`; informative images need meaningful `alt` text.
- Do not communicate meaning with color alone.
- Modals and lightboxes must trap focus, close on Escape, restore focus, and be labelled with `aria-modal` and `aria-labelledby`.
- Honor `prefers-reduced-motion` in CSS and JavaScript.
- Maintain readable contrast for body text, muted text, borders, and focus rings in both themes.
- New copy must be reviewed for plain language and must not rely on placeholder text that looks final.

---

## 9. Content rules

- **Never invent** projects, employers, education, statistics, testimonials, URLs, emails, or achievements.
- Placeholder content must be visibly marked as placeholder in the UI and in `data/`.
- The old `"20+ Projects shipped"` statistic is invalid and must not return.
- Social values live in `data/profile.ts`. Render a link only when `lib/social.ts` accepts it: an absolute `http(s)` URL or a valid `mailto:` address. Entries marked `isPlaceholder` stay hidden. Never invent or guess a URL.
- GitHub activity may show public repository data only. Do not display contribution graphs or counts without a valid data source or token.
- A CV download link may appear only when the PDF actually exists in `public/documents/`.
- Contact uses a `mailto` fallback until a real backend exists. Do not add a form that silently fails.
- All user-facing copy is English, concise, and professional.

---

## 10. Coding standards

- Two-space indentation, double quotes, semicolons. Match the existing style.
- Keep imports ordered: framework, third-party, internal (`@/...`), relative.
- Prefer early returns and small pure functions.
- Name components in PascalCase, hooks as `useSomething`, data constants in `SCREAMING_SNAKE_CASE`.
- Avoid magic numbers in layout code; use Tailwind scale values or named constants.
- Do not leave commented-out code, unused variables, or unused imports.
- Keep comments for non-obvious decisions only.
- Do not add `console.log` in committed code.
- Do not edit generated files: `.next/`, `next-env.d.ts`, `tsconfig.tsbuildinfo`.

---

## 11. Verification commands

Run all three before reporting a phase as complete:

```bash
npm run typecheck
npm run lint
npm run build
```

Optional runtime smoke test:

```bash
npm run build
npx next start -p 3100
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:3100/
```

Stop any server you start. Do not leave background processes running.

Report the exact results. If a check fails, fix it or report it as a blocker. Do not claim a check passed without running it.

---

## 12. Git rules

- **Never commit or push without explicit approval.** Implement, verify, report, then wait.
- Do not amend, rebase, or rewrite existing commits.
- Do not change `.gitignore`. `docs/PROJECT_AUDIT.md` stays excluded from Git by design.
- Do not commit `node_modules`, `.next`, build output, `next-env.d.ts`, `tsconfig.tsbuildinfo`, or local `.env` files.
- `.env.example` is the only environment file that may be committed.
- Keep one phase per commit. Use Conventional Commits, for example:
  - `feat: add floating navigation and hero section`
  - `docs: add project design and roadmap documentation`
  - `fix: prevent hero heading text wrapping`
- After an approved commit, report the full commit hash and final `git status`.

---

## 13. Development workflow

1. Confirm the working directory and `git status`.
2. Read this file, `docs/DESIGN_SPEC.md`, `docs/PROJECT_ROADMAP.md`, and the relevant source files.
3. Check the roadmap to confirm the current phase and its open items. Do not start a later phase early.
4. Inspect existing patterns before writing new code.
5. Implement only the approved scope. Do not refactor unrelated files.
6. Update documentation when a decision or status changes. Do not mark checklist items complete without implementation evidence.
7. Run typecheck, lint, and build. Run a runtime smoke test when the change affects rendering or interaction.
8. Report changed files, what works, test results, remaining issues, and a suggested commit message.
9. Wait for approval before committing or moving to the next phase.

If a requirement is ambiguous or blocked by missing personal content, ask. Honest placeholders are always preferable to invented facts.
