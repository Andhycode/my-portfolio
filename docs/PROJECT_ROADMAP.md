# Project Roadmap — Andhika Bayuputra Portfolio

Authoritative status tracker for the portfolio. `docs/PROJECT_AUDIT.md` records the Phase 1 audit and decisions as they stood at that time; this roadmap supersedes it for current status.

Related documents: `AGENTS.md`, `docs/DESIGN_SPEC.md`.

## Status legend

| Symbol | Meaning |
|---|---|
| `[x]` | Completed and verified. Evidence exists in the repository or in a reported check. |
| `[ ]` | Not completed, or completed without verification. |
| **Blocked** | Cannot proceed without missing content, assets, or a decision. |

Rules:

- Never mark an item `[x]` because it is planned, described, or partially drafted.
- A phase is complete only when its definition of done is met.
- Update this file in the same change that completes or reopens an item.
- Record verification commands and outcomes in the phase notes.

---

## Current snapshot

| Phase | Status | Evidence |
|---|---|---|
| 1 — Project Audit & Planning | Completed | `docs/PROJECT_AUDIT.md` (local only, excluded from Git) |
| 2 — Foundation | Completed and committed | Commit `ff764e4` — `chore: initialize portfolio foundation` |
| 3 — Navigation & Hero | Completed and committed | Commit `63ea6f2` — `feat: add floating navigation and hero section` |
| 4 — Main Portfolio Sections | Completed and committed | Commit `6c2c79b`; final QA evidence below |
| 5 — Advanced Features | Completed and committed | Commits `6bf8aaa`, `739ff53`; verification below |
| 6 — Testing & Optimization | Completed and committed locally | Phase 6 evidence and limitations below; push status reported separately |
| 7 — SEO & Performance Optimization | Completed, committed, and pushed | Phase 7 evidence below |

Commits on `main`:

- `ff764e4` — `chore: initialize portfolio foundation`
- `71d11d3` — `docs: add project guidelines and development roadmap`
- `63ea6f2` — `feat: add floating navigation and hero section`
- `dd5193b` — `feat: implement About and Skills sections with corresponding data models`
- `c6dfeaf` — `feat: add featured projects section with detail modal`
- `1b531ab` — `feat: add experience and education sections`
- `f5c2b039116cd0ad002858b0a6318b4ca6fea994` — `feat: implement contact section and footer`
- `6c2c79b` — `fix: resolve phase 4 QA findings and close phase`
- `6bf8aaa` — `feat: add command palette, terminal, github activity, and email copy`
- `739ff53` — `feat: add scroll progress, reveal, cursor, and magnetic effects`

Phases 5 and 6 are implemented and committed locally. Documentation is updated in the same phases.

---

## Phase 1 — Project Audit & Planning

**Status: Completed.**

- [x] Inspect the existing workspace and the older sibling project without modifying it.
- [x] Confirm the new project location: `my-portfolio`, built fresh.
- [x] Record available content from the old project as draft only.
- [x] Identify invalid content, including the unverified `"20+ Projects shipped"` statistic.
- [x] List missing personal content and assets.
- [x] Choose and pin the dependency set and versions.
- [x] Decide the content strategy: honest placeholders plus clearly marked draft data.
- [x] Decide the GitHub Activity approach: unauthenticated public data first; no contribution graph.
- [x] Document architecture, design system, interaction rules, and content rules.
- [x] Produce the implementation roadmap.

Evidence: `docs/PROJECT_AUDIT.md`, sections 1–12. The file is intentionally excluded from Git by `.gitignore`.

Notes:

- The audit remains the historical record. Do not edit it to reflect later phases; update this roadmap instead.
- Phase 1 produced no application code.

---

## Phase 2 — Foundation

**Status: Completed and committed.**

Commit:

```text
ff764e4fbbb82cc4c98e8c170594154154b6d602
chore: initialize portfolio foundation
```

- [x] Initialize the Next.js 16 App Router project without `src/`.
- [x] Configure TypeScript strict mode plus `noUnusedLocals`, `noUnusedParameters`, and `noFallthroughCasesInSwitch`.
- [x] Configure Tailwind CSS 4 through `@tailwindcss/postcss`.
- [x] Define design tokens for dark and light themes in `app/globals.css`.
- [x] Map tokens to Tailwind utilities with `@theme inline`.
- [x] Load Geist Sans and Geist Mono through `next/font/google`.
- [x] Set dark mode as the default with `next-themes` and localStorage persistence.
- [x] Add base metadata: title, description, keywords, authors, Open Graph, Twitter, robots.
- [x] Add `metadataBase` using `NEXT_PUBLIC_SITE_URL` with a localhost fallback.
- [x] Add base styles: background, text, selection, focus-visible, reduced-motion rules.
- [x] Build UI primitives: `Button`, `Container`, `SectionHeading`.
- [x] Add the `cn` utility using `clsx` and `tailwind-merge`.
- [x] Configure ESLint flat config with Next.js core-web-vitals and TypeScript rules.
- [x] Create `.env.example` and `.gitignore`; exclude local env files and build artifacts.
- [x] Verify typecheck, lint, build, and a runtime smoke test.
- [x] Create the initial commit.

Evidence:

| Check | Result |
|---|---|
| `npm run typecheck` | Passed |
| `npm run lint` | Passed, 0 errors, 0 warnings |
| `npm run build` | Passed; `/` and `/_not-found` prerendered |
| `next start` + curl | HTTP 200 |
| Theme script in HTML | Detected before paint |
| Font preload in HTML | Detected |

Notes:

- `docs/PROJECT_AUDIT.md` was not committed because `.gitignore` excludes it.
- The Phase 2 page was a temporary placeholder, not the final hero.

---

## Phase 3 — Navigation & Hero

**Status: Completed and committed.**

Commit:

```text
63ea6f2ec0c7ee16ae287a87e2302cace95df59c
feat: add floating navigation and hero section
```

### Implemented

- [x] Floating desktop navbar with a translucent pill, border, blur, and shadow.
- [x] Brand link with the provided `logo-ab.png` mark and wordmark.
- [x] Desktop navigation items: Home, About, Skills, Projects, Experience, Contact.
- [x] Active-section tracking with `requestAnimationFrame` and `aria-current="location"`.
- [x] Dark/light theme toggle with accessible label and persisted preference.
- [x] Mobile menu with animated hamburger-to-X icon.
- [x] Mobile menu open/close animation, Escape handling, and close-on-resize.
- [x] Mobile menu items with numbered indices and active state.
- [x] Split hero layout: stacked below `lg`, two columns at `lg`.
- [x] Hero background grid and restrained color washes.
- [x] Availability and location pills, with the availability placeholder marker.
- [x] Typing animation cycling through the name and roles.
- [x] Greeting switches between "Hello, I'm" and "I'm a".
- [x] Blinking caret with reduced-motion fallback.
- [x] Hydration-safe typing output; static text for crawlers via `sr-only`.
- [x] Primary CTA "View Projects" and secondary CTA "Contact Me".
- [x] Social row that renders only valid, non-placeholder URLs through `lib/social.ts`.
- [x] Hero name and role held to a single line with a container-relative fluid type scale.
- [x] Social URLs validated: absolute `http(s)` or valid `mailto:`; scheme-less and placeholder entries hidden.
- [x] Terminal-inspired `HeroVisual` with status readouts and floating cards.
- [x] Placeholder sections for About, Skills, Projects, Experience, and Contact.
- [x] Skip link and focusable `main` target.
- [x] Scroll padding for the floating navbar; no duplicated scroll offsets.
- [x] Reduced-motion behavior across CSS and JavaScript-driven motion.
- [x] Verified typecheck, lint, build, and production smoke test.

### Verification evidence

Verification was run against the Phase 3 implementation. Results:

| Check | Result |
|---|---|
| `npm run typecheck` | Passed |
| `npm run lint` | Passed, 0 errors, 0 warnings |
| `npm run build` | Passed; static `/` and `/_not-found` |
| `next start` + curl `/` | HTTP 200 |
| `next start` + curl unknown route | HTTP 404 |
| Section anchors in SSR HTML | `#home`, `#about`, `#skills`, `#projects`, `#experience`, `#contact` present |
| Skip link and active nav state | Present in SSR HTML |
| Theme script default | `dark` detected |
| Reduced-motion CSS | Present in built CSS |
| Scroll padding | `scroll-padding-top: 6rem` present; no stacked `scroll-margin` |

### Refinement verification

The Phase 3 refinements (no-wrap typography, social validation, logo integration) were verified after the edits. `npm` startup hung on the loaded machine, so the same local binaries behind the npm scripts were invoked directly.

| Check | Result |
|---|---|
| `node_modules/.bin/tsc --noEmit` | Passed, exit 0 |
| `node_modules/.bin/eslint` | Passed, exit 0, no errors or warnings |
| `node_modules/.bin/next build` | Passed; static `/` and `/_not-found` |
| `next start` + curl `/` | HTTP 200 |
| `next start` + curl unknown route | HTTP 404 |
| Rendered social links | 5 valid `href` values: GitHub, LinkedIn, Instagram, WhatsApp, `mailto:` email |
| Empty `href` attributes | 0 |
| Navbar logo | `next/image` element rendered; optimized asset returns HTTP 200 |
| Compiled CSS | `container-type:inline-size`, `font-size:clamp(1.75rem,10cqw,3.5rem)`, and `white-space:nowrap` present |
| Old heading classes | Absent from source and from the rebuilt CSS |

Limitations:

- No headless browser was available in the environment, so click, hover, and animation behavior was reviewed in code and through SSR output, not automated browser tests.

### Refinements resolved

- [x] **No text wrapping in the hero.** The heading uses a container-relative `clamp(1.75rem, 10cqw, 3.5rem)` scale with `whitespace-nowrap`, sized from measured Geist SemiBold metrics so the longest role fits from 320 px upward.
- [x] **Responsive typography audit.** Checked against measured font metrics, the compiled CSS, and SSR output at the supported breakpoints. A real-browser pass remains part of manual QA.
- [x] **HeroVisual motion polish.** The three floating cards have staggered 7.5–9 s floats, low-opacity malachite sweeps on 11–13 s cycles, and hover-capable pointer states that pause the float and scale to 1.05. All motion is disabled under reduced motion.
- [x] **Logo integration.** The navbar renders `logo-ab.png` through `next/image` with a static import, so a missing asset fails the build instead of shipping a broken image.
- [x] **Social link validation.** `lib/social.ts` skips placeholder entries and rejects malformed or non-absolute URLs; the LinkedIn value now includes its scheme.
- [x] **Commit Phase 3.** Committed as `63ea6f2` (`feat: add floating navigation and hero section`).

Manual browser QA for interactive behavior is carried into Phase 6; no headless browser was available during Phase 3.

### Notes

- The mobile menu does not lock body scroll. It is a navigation list, not a modal.
- The availability label "Open to opportunities" is a marked placeholder.
- All five social entries now carry values in `data/profile.ts`; `lib/social.ts` hides anything placeholder, scheme-less, or malformed.
- Remaining experience and contact placeholders exist so anchors and active-section tracking work. They are not Phase 4 content.

---

## Phase 4 — Main Portfolio Sections

**Status: Completed and committed.**

Milestone 1 (About & Skills) is committed as `dd5193b`. Milestone 2 (Featured Projects) is committed as `c6dfeaf`. Milestone 3 (Experience & Education) is committed as `1b531ab`. Milestone 4 is committed as `f5c2b03` with `feat: implement contact section and footer`. Contact follows the written safi.dev layout reference with email and WhatsApp cards plus a GitHub/LinkedIn/Instagram row. The Footer is a quiet technical end-cap, and the user's manual footer edits were preserved exactly as intentional work. Final QA covered all six sections at 320/375/768/1024/1440 px in both themes, plus modal, menu, form, and reduced-motion behavior. `docs/DESIGN_SPEC.md` now reflects the implemented Projects state, the preserved Footer, and the documented deferrals.

### Milestone 1 — About & Skills (completed and committed)

Commit:

```text
dd5193ba9bc621f36d9806732cdb0286d54417f0
feat: implement About and Skills sections with corresponding data models
```

- [x] Add `data/skills.ts` with grouped skill categories.
- [x] Add `data/about.ts` with the approved narrative and facts panel content.
- [x] Add shared types for About and Skills content (`AboutContent`, `AboutFact`, `SkillCategory`).
- [x] Replace the About and Skills `SectionPlaceholder` entries in `app/page.tsx`.
- [x] Build the About section with a narrative column and a facts panel.
- [x] Include only confirmed personal details; reuse `PROFILE.location` and `PROFILE.availability`.
- [x] Keep the availability placeholder visibly marked with `*`.
- [x] Build grouped skill categories with chips and technology icons.
- [x] Do not add proficiency bars or invented experience levels.
- [x] Run typecheck, lint, and production build.
- [x] Runtime smoke test of the new sections, anchors, headings, and content.

### Milestone 1 verification

| Check | Command | Result |
|---|---|---|
| Typecheck | `node_modules/.bin/tsc --noEmit` | Pass, exit 0 |
| Lint | `node_modules/.bin/eslint` | Pass, exit 0 |
| Build | `node_modules/.bin/next build` | Pass, exit 0; `/` and `/_not-found` prerendered |
| Smoke test | `next start -p 3100` + `curl` | `/` 200, unknown route 404 |
| Anchors | `grep` on rendered HTML | `home`, `about`, `skills`, `projects`, `experience`, `contact` all present |
| Headings | `grep` on rendered HTML | `h1=1`, `h2=5`, `h3=4` |
| Placeholders | `grep` on rendered HTML | “coming next” only for projects, experience, contact |
| Links | `grep` on rendered HTML | No empty `href` |

Notes:

- `npm run …` scripts hang at startup in this environment, so the underlying binaries were invoked directly. The scripts remain the documented commands.
- No headless browser was available during Milestone 1, so responsive and theme behavior was reviewed in code and through SSR output, not automated visual tests.
- `docs/DESIGN_SPEC.md` section 9 was left unchanged per the milestone scope; the stale placeholder description was reconciled during Phase 4 final QA.

### Milestone 2 — Featured Projects (completed and committed)

Commit:

```text
c6dfeaf25c4667c2cbca70a04c49e37f3312ddef
feat: add featured projects section with detail modal
```

- [x] Add `data/projects.ts` with the three approved projects and no invented fields.
- [x] Add shared project types (`Project`, `ProjectStatus`, `ProjectLink`, `ProjectPreviewVariant`).
- [x] Build the two-column grid: full-width featured row plus two equal secondary cards.
- [x] Build CSS-based preview compositions; no screenshots or stock images were fabricated.
- [x] Build project cards with status, description, tech chips, and a single dialog trigger.
- [x] Add the project detail modal with title, description, status, tech stack, and links only when valid.
- [x] Use a native modal dialog for focus trap, Escape, backdrop close, and focus restore.
- [x] Lock background scroll while the modal is open.
- [x] Skip category filters: three projects share no approved category taxonomy.
- [x] Skip the image lightbox: no project screenshots exist.
- [x] Run typecheck, lint, and production build.
- [x] Runtime smoke test and headless Firefox visual check at desktop and mobile widths.

### Milestone 2 verification

| Check | Command | Result |
|---|---|---|
| Typecheck | `node_modules/.bin/tsc --noEmit` | Pass, exit 0 |
| Lint | `node_modules/.bin/eslint` | Pass, exit 0 |
| Build | `node_modules/.bin/next build` | Pass, exit 0; `/` and `/_not-found` prerendered |
| Smoke test | `next start -p 3100` + `curl` | `/` 200, unknown route 404 |
| Anchors | `grep` on rendered HTML | `home`, `about`, `skills`, `projects`, `experience`, `contact` all present |
| Headings | `grep` on rendered HTML | `h1=1`, `h2=5`, `h3=7` |
| Cards | `grep` on rendered HTML | 3 dialog triggers; no dialog in SSR |
| Placeholders | `grep` on rendered HTML | “coming next” only for experience and contact |
| Links | `grep` on rendered HTML | No empty `href`; no project links rendered |
| Visual | Headless Firefox | Desktop 1440 px, tablet 768 px, and mobile 390 px; dark theme |

Notes:

- Layout: at `md` and above, Wedding Invitation spans both columns; Personal Portfolio and SIMLAB-RPL share the second row at equal width. Below `md`, all three cards stack.
- The modal uses the native `<dialog>` element, which supplies focus trapping, Escape handling, and focus restoration. Static layout was checked in Firefox; an automated keyboard/backdrop interaction pass was not available.
- No project screenshots or public repository/demo URLs exist. Previews are CSS compositions derived from the approved descriptions, and the modal states that no public link is available.
- Filtering is intentionally omitted while there are three projects and no approved category taxonomy. The lightbox is deferred until real screenshots exist.
- `docs/DESIGN_SPEC.md` sections 9–11 still describe Projects as a placeholder and the modal/lightbox as planned. They were left unchanged per scope.

### Milestone 3 — Experience & Education (completed and committed)

Commit:

```text
1b531abfa10c800c4bbda739c40113bfbeb814ca
feat: add experience and education sections
```

- [x] Add `data/experience.ts` with the three approved education entries and four approved learning areas only.
- [x] Do not invent employers, job titles, dates, clients, internships, or professional achievements.
- [x] Add shared types for education entries and learning areas.
- [x] Build the vertical education timeline with a thin rule and compact nodes; mark the current entry with a restrained green accent and an "In Progress" badge.
- [x] Present Learning & Development as technical exploration, separate from formal education.
- [x] Derive related project labels from `data/projects.ts` instead of duplicating project titles in data.
- [x] Replace the Experience placeholder in `app/page.tsx`; keep the Contact placeholder.
- [x] Use semantic headings, list markup, and decorative `aria-hidden` icons; links to `#projects` are real navigation.
- [x] Use shared tokens for both themes; colour-only transitions are disabled by the existing reduced-motion rules.
- [x] Run typecheck, lint, production build, and a runtime smoke test.

### Milestone 3 verification

| Check | Command | Result |
|---|---|---|
| Typecheck | `node_modules/.bin/tsc --noEmit` | Pass, exit 0 |
| Lint | `node_modules/.bin/eslint` | Pass, exit 0 |
| Build | `node_modules/.bin/next build` | Pass, exit 0; `/` and `/_not-found` prerendered |
| Smoke test | `next start -p 3100` + `curl` | `/` 200 |
| Anchors | `grep` on rendered HTML | `id="experience"` present; experience placeholder absent |
| Content | `grep` on rendered HTML | Three education institutions and four learning areas present |
| Headings | `grep` on rendered HTML | `h1=1`, `h2=5`, `h3=9`, `h4=7` |
| Links | `grep` on rendered HTML | No empty `href`; project labels link to `#projects` |
| Visual | Headless Firefox | Static full-page screenshots generated at 1440 px, 768 px, and 390 px; dark theme |

Notes:

- No formal employment section was added because no employment history was approved. The section note says explicitly that no professional employment history is listed.
- Related project labels come from `PROJECTS`, so no project titles or statuses are duplicated in the Experience data.
- Static screenshots from this milestone could not be visually inspected in that session, and light theme was not captured there. Both themes were later exercised in the Phase 4 final QA pass.

### Milestone 4 — Contact & Footer (committed)

**Status: Implemented, verified, committed, and included in the completed Phase 4. Manual Footer changes preserved exactly.**

Commit:

```text
f5c2b039116cd0ad002858b0a6318b4ca6fea994
feat: implement contact section and footer
```

- [x] Refine, rather than replace, the existing two-column Contact section: 5/7 columns at `lg`, stacked below `lg` to keep tablet and mobile layouts comfortable.
- [x] Add the `GET IN TOUCH` eyebrow with a short decorative rule through an opt-in `eyebrowRule` prop on the shared `SectionHeading`.
- [x] Restore the approved heading “Let's build something together.” and the approved description.
- [x] Replace the GitHub card with Email and WhatsApp information cards. Email uses `mailto:andhisan283@gmail.com`; WhatsApp displays `+62 858-7159-4124` and links to `https://wa.me/6285871594124` in a new tab with `rel="noopener noreferrer"`; the values were corrected in Phase 6.
- [x] Correct the stored WhatsApp URL in `data/profile.ts` and add a `display` value; no other social data was invented.
- [x] Add a `FOLLOW ME` row with GitHub, LinkedIn, and Instagram icons. All three URLs come from validated `PROFILE.socials` entries through `getVisibleSocials`; no fabricated destinations.
- [x] Refine `components/contact/ContactForm.tsx`: `Send a Message` card, Name/Email side by side from `sm`, full-width Subject and Message, six-row textarea, full-width malachite submit action with a send icon.
- [x] Use labels “Your Name”, “Email Address”, “Subject”, and “Message” with placeholders, required-field and email-format validation, visible `role="alert"` feedback, `aria-invalid`, `aria-describedby`, and first-invalid-field focus.
- [x] Keep `lib/contact.ts` honest: encoded `mailto:` subject and body include the visitor's name, email, subject, and message. No storage, backend, or fake success message.
- [x] Preserve `components/layout/Footer.tsx` exactly as manually edited: quiet technical end-cap with low-opacity grid and corner marks, dynamic copyright with personal name, “Made with love, code, and curiosity in Bandung”, and `EOF`; no logo, handle, navigation, section names, or social icons.
- [x] Update `docs/DESIGN_SPEC.md` sections 9 and 9.5 for the implemented Contact layout; section 9.6 retains the pre-manual footer direction and needs reconciliation in final review.
- [x] Remove the last placeholder and the now-unused `SectionPlaceholder` component and `SECTION_PLACEHOLDERS` data.
- [x] Use shared tokens and primitives; no new dependencies or global token changes.
- [x] Run typecheck, lint, production build, and a runtime smoke test.

### Milestone 4 verification

| Check | Command | Result |
|---|---|---|
| Typecheck | `node_modules/.bin/tsc --noEmit` | Pass, exit 0 |
| Lint | `node_modules/.bin/eslint` | Pass, exit 0 |
| Build | `node_modules/.bin/next build` | Pass, exit 0; `/` and `/_not-found` prerendered |
| Smoke test | `next start -p 3100` + Python HTTP check | `/` 200, unknown route 404 |
| Content | Rendered HTML | `GET IN TOUCH`, approved heading/description, both info cards, `FOLLOW ME`, all four field labels, `Send Message`, mailto note, manual footer copy, and dynamic year present |
| Links | Rendered HTML | Valid email, WhatsApp, GitHub, LinkedIn, and Instagram URLs; old WhatsApp number absent; no `href=""`; all six navbar anchors retained |
| Footer restrictions | Rendered `<footer>` | No logo, handle, `<nav>`, social icons, or mailto/GitHub links; manual copyright/location copy present |
| Manual Footer preservation | `sha256sum` | Unchanged before and after verification: `f66eb37e1c52e99c495d89ae2f214fc00cb3beb96ae5c7a3cec132af517ffbdb` |
| Placeholders | Rendered HTML | No “coming next” placeholder remains |
| Headings | Rendered HTML | `h1=1`, `h2=5`, `h3=10`, `h4=7` |
| Visual | Headless Firefox | Static full-page screenshots generated at 1440 px, 768 px, and 390 px; dark theme |

Notes:

- Typecheck, lint, build, and the HTTP smoke test were re-run against the final fixed tree, including the manual Footer edits.
- The Footer was manually edited after the initial implementation. It was not modified, reformatted, or replaced at any point; its SHA-256 remained `f66eb37e1c52e99c495d89ae2f214fc00cb3beb96ae5c7a3cec132af517ffbdb`. The “Bandung” copy was preserved as intentional user work and has not been independently verified, so the location blocker remains open.
- The safi.dev screenshot was not attached or available in the workspace, so the written layout description was used. Full-page screenshots were generated at all five widths in both themes during final QA, but this environment cannot render image input to the model, so visual review relied on DOM geometry, computed styles, and code review rather than direct image inspection.
- Light theme was exercised in the browser after the final fixes; computed contrast for status badges, validation errors, and placeholders is recorded below.
- Browser QA covered validation and focus behavior. The external mail-app handoff was not launched; `lib/contact.ts` remains the source of truth for the encoded `mailto:` URL.
- `SectionHeading` gained one opt-in prop (`eyebrowRule`) with no default visual change to other sections; this was the only shared primitive edit.

### Final QA (Phase 4 closure)

Headless Firefox 161 over WebDriver BiDi against the production build at `next start -p 3100`.

| Check | Result |
|---|---|
| Responsive matrix at 320, 375, 768, 1024, 1440 px | No document/body horizontal overflow at any width (`scrollWidth === innerWidth`) in either theme. No broken anchors, broken images, or page console errors. Decorative blurred washes and the hero sweep extend past the viewport but are clipped by parents and do not create scrolling. |
| Theme toggle | Dark → light and light → dark both applied and persisted in `localStorage`. Ten full-page captures (five widths × two themes) were generated; image input is unavailable to the model, so visuals were assessed through the DOM and computed styles. |
| Project modal | Native dialog opens with `aria-modal="true"`, initial focus on the close button, and background scroll locked. Close-button, backdrop, and `close`-event paths all close the dialog and restore body overflow; focus returns to the triggering card button when the trigger was focused. Firefox's BiDi endpoint does not expose key input, so native Escape was not synthesized; the same `close` event path was exercised directly. |
| Mobile menu | At 375 px, the menu opens with `aria-expanded="true"` and `aria-controls="mobile-navigation"`; Escape closes it, removes `aria-controls`, and returns focus to the trigger. Resizing to 1024 px while focused inside the menu closes it and moves focus to the desktop Home link. |
| Contact form | Empty submit shows four `role="alert"` errors, sets `aria-invalid` on all four fields, and focuses the first invalid field. An invalid email shows only the email-format error and focuses the email field. A valid submit clears errors and shows no fake success message. |
| Reduced motion | With `ui.prefersReducedMotion=1`, `matchMedia('(prefers-reduced-motion: reduce)')` is true; hero float, sweep, and caret animations report `animation-name: none`; `scroll-behavior` is `auto`; the hover scale rule is gated behind `prefers-reduced-motion: no-preference`. |
| Light-theme contrast | Rendered status badge text: 12.64:1. Validation error text: 14.71:1. Input placeholder: 4.63:1. All meet AA for normal text. |
| Touch targets | Experience project links, mobile brand link, and desktop scroll cue are at least 36 px tall/wide. Project card title buttons are 28–32 px boxes, but a full-card `::after` overlay makes the entire card the hit area. |
| Footer preservation | `sha256sum` unchanged at `f66eb37e1c52e99c495d89ae2f214fc00cb3beb96ae5c7a3cec132af517ffbdb` before and after final QA. |
| Verification | `tsc --noEmit`, `eslint`, and `next build` passed; `/` returned HTTP 200; page console log count was 0. |

**Phase 4 scope status**

### Data and structure

- [x] Add `data/projects.ts` with a typed project model. Use real data only.
- [x] Add shared types for projects.
- [x] Replace the Experience placeholder in `app/page.tsx`. (Milestone 3.)
- [x] Replace the Contact placeholder in `app/page.tsx`. (Milestone 4.)

### Projects

- [x] Build the bento project grid with responsive spans.
- [ ] Add category filtering with keyboard support and announced result counts. (Deferred: three projects, no approved categories.)
- [x] Add project cards with real titles, summaries, tech chips, and valid links only.
- [x] Add the project detail modal with focus trap, close-event handling, scroll lock, and focus restore.
- [ ] Add the image lightbox with keyboard navigation and alt text. (Deferred: no real project screenshots.)
- [ ] Add an honest empty state while project data is missing. (Not applicable while approved project data exists.)

### Contact and footer

- [x] Build the contact section with valid email, WhatsApp, and social links only.
- [x] Add a `mailto` fallback or a working form backend. Never ship a silent form. (Milestone 4 adds a validated `mailto:` form; no data is stored.)
- [x] Build the footer as a quiet technical end-cap with a divider, dynamic copyright, and user-provided copy. The committed version preserves the manual edits and contains no logos, social icons, or navigation.
- [x] Remove the temporary placeholder components when all sections are delivered.

### Quality gates

- [x] Responsive check at 320, 375, 768, 1024, and 1440 px in both themes. (Final QA above.)
- [x] Keyboard and focus review for the modal and mobile menu. Filters and lightbox are deferred, so they add no controls to test.
- [x] Run typecheck, lint, and build after the final fixes. (All passed.)
- [x] Runtime smoke test of all anchors and interactive sections. (Final QA above.)
- [x] Report changes and commit Milestone 4 after approval.
- [x] Phase 4 final review before marking the phase complete.
- [x] Visual QA of the light theme through browser-driven metrics and computed styles. (Screenshots generated but not directly viewable by this model.)
- [x] Interactive QA for form validation and focus handling; `mailto:` construction reviewed in `lib/contact.ts` (external mail app not launched).

---

## Phase 5 — Advanced Features

**Status: Completed and committed.**

### Developer Terminal

- [x] Build the simulated terminal with an allowlisted command set. (`components/terminal/DeveloperTerminal.tsx`, `lib/terminal.ts`)
- [x] Add command history and keyboard navigation. (Up/Down history, Enter to run.)
- [x] Use `aria-live` for output and keep the input labelled. (`role="log"`, `aria-live="polite"`, visible label plus `aria-describedby`.)
- [x] Ensure no OS command execution and no fake system data. (Pure switch over allowlisted commands; real portfolio data only.)
- [x] Disable output animation under reduced motion. (No output animation; the reduced-motion rules also stop the caret and effects.)

### Command Palette

- [x] Add `Ctrl/Cmd + K` and a visible trigger. (Global shortcut plus navbar search button.)
- [x] Implement search, keyboard navigation, Enter, Escape, and focus trap. (Native `<dialog>` plus combobox/listbox handlers.)
- [x] Include only real actions: navigation, theme toggle, GitHub, copy email (when available), download CV (when the file exists). (No CV command is shown because no PDF exists.)
- [x] Add an empty state and result counts.
- [x] Follow the combobox/listbox ARIA pattern.

### GitHub Activity

- [x] Add `app/api/github/route.ts` with server-side caching. (One-hour fetch revalidation and cache headers.)
- [x] Support optional `GITHUB_TOKEN`; never expose it to the client. (Server-only environment variable.)
- [x] Render public repository data only. (Forks and archived repositories are filtered out.)
- [x] Do not display contribution graphs or counts without a valid source. (Not shown.)
- [x] Add loading, error, and empty states with no fabricated fallback.

### Optional effects

- [x] Add section reveal animations with Motion, respecting reduced motion.
- [x] Consider custom cursor and magnetic buttons only if they remain accessible; disable on touch and reduced motion. (Fine-pointer-only trailing ring and small magnetic offset; native cursor and selection remain intact.)
- [ ] Add an optional easter egg or Konami interaction; sound off by default. (Deferred; optional and not part of the requested Phase 5 scope.)
- [x] Avoid excessive glow, neon, gradients, and glassmorphism.

### Quality gates

- [x] Verify all new interactive features by keyboard. (Code review of focus management, keyboard handlers, native dialog behavior, and labels; no browser automation was available for a live key-by-key walkthrough.)
- [x] Check performance impact of client components and animations. (Client boundaries limited to interactive components; no new dependencies; production build succeeds.)
- [x] Run typecheck, lint, and build. (All passed; see verification below.)
- [x] Report changes and wait for approval. (Reported and committed under the user's explicit Phase 5 commit-and-push request.)

### Phase 5 verification

Commands run from the project root:

```bash
npm run typecheck
npm run lint
npm run build
```

Results:

- `npm run typecheck` — passed.
- `npm run lint` — passed with no errors or warnings.
- `npm run build` — passed; `/` is static and `/api/github` is dynamic.
- Production smoke test on port 3100: `/` returned `200`; `/api/github` returned `200` with real public data for `Andhycode` (3 public repositories at the time of the test).
- Rendered HTML contains the `github`, `terminal`, `terminal-input`, and `main-content` targets, the command-palette trigger, the terminal prompt, and the copy-email control.
- The manually edited Footer was not changed; its SHA-256 remains `f66eb37e1c52e99c495d89ae2f214fc00cb3beb96ae5c7a3cec132af517ffbdb`.

Limitations:

- No headless browser or browser automation tool is installed, so the keyboard walkthrough and visual checks are based on code review and SSR/API smoke tests rather than scripted interaction.
- `GITHUB_TOKEN` is optional and was not configured; the route uses unauthenticated public data, cached for about an hour.
- No CV PDF exists, so no download command is exposed.
- The optional easter egg was intentionally not added.
- GitHub data depends on the public API at request time; failures render the documented error state without fabricated data.

---

## Phase 6 — Testing & Optimization

**Status: Completed and committed locally for the approved audit scope.**

The approved Phase 6 request covered the WhatsApp correction, production link/navigation audit, responsive and interactive QA, theme QA, technical verification, documentation, commit, and push. Favicon/OG image, sitemap/robots, Lighthouse, broad performance optimization, and additional browser engines were explicitly outside this scope and remain open for later planning.

### WhatsApp correction

- [x] Search the active project for the old display number and `wa.me` URL, including ignored local files.
- [x] Replace both values in `data/profile.ts`; Contact continues to derive the displayed value and destination from the validated social entry, so its design is unchanged.
- [x] Update the two roadmap references so no old value remains in the active project.
- [x] Verify the production build HTML contains zero old values and ten occurrences of the corrected values.

### Links and navigation

- [x] Audit navbar links, skip link, hero CTAs, section anchors, experience links, project links, email, WhatsApp, GitHub, LinkedIn, Instagram, footer, command palette, terminal output, and GitHub API links.
- [x] Confirm zero empty `href` values, zero missing fragment targets, and zero external `target="_blank"` links without `noopener`.
- [x] Confirm all six section IDs, `#main-content`, `#github`, and `#terminal` render.
- [x] Verify GitHub, LinkedIn, Instagram, and the corrected WhatsApp destination return HTTP 200 at the time of the check. No URL was invented.
- [x] Confirm no CV link is exposed because no PDF exists, and no project link is rendered because none was supplied.

### Responsive and theme audit

Firefox 161 over WebDriver BiDi against `next start -p 3100`, at 320, 375, 768, 1024, and 1440 px in both dark and light themes:

| Check | Result |
|---|---|
| Document and body horizontal overflow | `scrollWidth === innerWidth` at all ten width/theme combinations |
| Unclipped elements outside viewport | 0 at all ten combinations |
| Missing anchor targets / empty `href` | 0 at all ten combinations |
| Failed images | 0 at all ten combinations |
| Hero heading | `white-space: nowrap`; font size 28–56 px depending on container width, with no overflow |
| Body contrast | 16.10:1 dark, 14.10:1 light |
| Muted text contrast | 7.20:1 dark, 4.60:1 light |
| Screenshots | Generated for every section at every width in both themes; image input is unavailable to this model, so visual claims rely on DOM geometry, computed styles, and screenshot luminance statistics rather than direct image viewing |

### Interactive audit

| Feature | Result |
|---|---|
| Theme toggle | Dark/light toggle applied and persisted in `localStorage` |
| Mobile navigation | Opens with `aria-expanded="true"`; Escape closes it, removes the panel, and restores focus to the trigger |
| Command palette | Opens from the visible trigger with combobox focus and 8 results; search narrows to 1 result; Escape closes |
| Developer terminal | `help` runs, output updates, input clears, and ArrowUp recalls history |
| Project modal | Opens with close-button focus and scroll lock; close button restores focus and body overflow |
| Contact form | Empty submit shows 4 alerts and focuses the first field; invalid email focuses the email field; valid values leave no errors |
| Copy email | Produces either "Copied" or "Copy failed" feedback and a polite status message |
| Scroll progress | `scaleX` transform updates after scrolling |
| Reveal effects | No revealed elements remain hidden at zero opacity after scrolling |
| Console/network errors | 0 log entries and 0 fetch errors captured during the browser pass |

### Reduced motion and verification

- [x] Firefox profile with `ui.prefersReducedMotion=1`: media query true, `scroll-behavior: auto`, caret/float/sweep animations all `none`, custom cursor not mounted, and static hero name plus primary role visible.
- [x] `npm run typecheck` — passed.
- [x] `npm run lint` — passed with no errors or warnings.
- [x] `npm run build` — passed; `/` and `/_not-found` are static, `/api/github` is dynamic.
- [x] Production smoke test on port 3100: `/` returned HTTP 200 and `/api/github` returned HTTP 200 with real public data for `Andhycode`.
- [x] Production URL `https://my-potfolio-andhycode.vercel.app` returned HTTP 404 with `x-vercel-error: DEPLOYMENT_NOT_FOUND` at the time of the check. Deployment success is not claimed.
- [x] Manually edited Footer was not modified.
- [x] Final result and push status were reported outside this file because Git credentials are environment-specific.

---

## Phase 7 — SEO & Performance Optimization

**Status: Completed, committed, and pushed to `origin/main`.**

The approved scope for this phase was SEO, discoverability, loading performance, social sharing, favicon/app icons, sitemap/robots, and an honest Lighthouse attempt. The earlier generic “Final Review” checklist is retained below as a remaining release checklist and is not marked complete.

### SEO, metadata, and social sharing

- [x] Keep the accurate title and description, derived from the shared profile data where possible.
- [x] Add a canonical URL using `NEXT_PUBLIC_SITE_URL` with the repository website URL as the production fallback.
- [x] Point `metadataBase`, Open Graph `url`, canonical, `robots.txt`, and `sitemap.xml` at the same canonical origin.
- [x] Add Open Graph and Twitter preview images through the App Router file conventions.
- [x] Add a `Person` JSON-LD block with the real name, primary role, canonical URL, and visible social URLs only.
- [x] Verify one `h1`, ordered `h2`/`h3`/`h4` levels, named landmarks, a skip link, and correct logo alt text.
- [x] Give the hero section an accessible name without changing its layout.
- [x] Confirm no empty `href`, no missing anchor targets, and no localhost URL in the rendered HTML.

### Icons, search files, and assets

- [x] Add `app/icon.png` (64×64) and `app/apple-icon.png` (180×180), derived from `logo-ab.png` without recoloring.
- [x] Add `app/opengraph-image.png` and `app/twitter-image.png` (1200×630) using the existing logo, dark background, grid cue, and green/teal/orange palette.
- [x] Add `app/robots.ts` with `Allow: /` and the canonical sitemap URL.
- [x] Add `app/sitemap.ts` with only the canonical root URL; no private or invented routes are exposed.
- [x] Update `.env.example` to document the canonical production URL.

### Performance

- [x] Replace the scroll-progress React state update with a direct rAF-throttled transform write.
- [x] Coalesce custom-cursor pointer updates into one rAF per frame and cancel pending frames on leave.
- [x] Cache the reduced-motion media query in the magnetic-button effect.
- [x] Defer the `/api/github` request until the GitHub section is within 400 px of the viewport, while keeping retry behavior intact.
- [x] Match the GitHub loading skeleton to the final card structure to reduce height shift.
- [x] Keep existing fonts, animations, server/client boundaries, and the optimized navbar image unchanged.

### Verification evidence

| Check | Result |
|---|---|
| `npm run typecheck` | Passed |
| `npm run lint` | Passed with no errors or warnings |
| `npm run build` | Passed; `/`, `/_not-found`, icon, apple icon, OG image, Twitter image, `robots.txt`, and `sitemap.xml` are static; `/api/github` is dynamic |
| Production smoke test | `/`, `/robots.txt`, `/sitemap.xml`, all four image routes, and `/api/github` returned HTTP 200 |
| Rendered metadata | Canonical `https://my-portfolio-andhycode.vercel.app/`; `og:image` and `twitter:image` present with 1200 px width; 0 `localhost:3000` occurrences |
| Rendered structure | `h1=1`, `h2=7`, `h3=10`, `h4=7`; hero named; one optimized logo image with `alt=""` inside a labelled home link |
| Firefox 161 BiDi, normal motion | Initial `/api/github` requests 0, after scrolling to `#github` 1 request and 3 repository cards; scroll-progress transform changed from `matrix(0, …)` to `matrix(0.594, …)` and continued to `matrix(0.949, …)` at the bottom |
| Firefox 161 BiDi, cursor | Pointer event produced `translate3d(160px, 240px, 0px) translate(-50%, -50%)` and opacity `1` |
| Firefox 161 BiDi, responsive/console | No horizontal overflow at 1440 px or 375 px; 0 console errors and 0 exceptions |
| Firefox 161 reduced-motion profile | Media query true, `scroll-behavior: auto`, cursor not mounted, caret animation `none`, static hero name plus primary role visible |
| Lighthouse | Not run: `npx --no-install lighthouse` reports the package is missing, and no Chrome/Chromium binary is installed. Firefox 161 is present but Lighthouse requires Chrome. No scores are claimed. |
| Production URL | `https://my-portfolio-andhycode.vercel.app` returned HTTP 302 to Vercel SSO with `x-robots-tag: noindex` at the time of the check. Deployment is not confirmed public. |

### Remaining release checklist (not marked complete)

- [ ] Make the deployed URL public so search engines can crawl it; the current Vercel SSO/noindex response blocks indexing regardless of the generated metadata.
- [ ] Confirm the deployment environment uses the canonical `NEXT_PUBLIC_SITE_URL` if it differs from the repository website URL.
- [ ] Review every section against `docs/DESIGN_SPEC.md` in a final content pass.
- [ ] Verify all content is English and free of lorem ipsum.
- [ ] Audit for invented projects, statistics, URLs, employers, or achievements.
- [ ] Confirm every visible placeholder is clearly marked.
- [ ] Confirm all social links resolve to real destinations.
- [ ] Confirm the CV link appears only when the PDF exists.
- [ ] Confirm no dead buttons, dead links, or decorative-only controls.
- [ ] Review the final commit history and messages.
- [ ] Document setup, environment variables, and deployment steps.
- [ ] Prepare the final deployment checklist and wait for final approval before deploying.

Commit message: `feat: add SEO metadata, search files, and performance refinements`.

---

## Content and asset blockers

These items gate final content. They do not block structural work, but must not be invented.

### Contact

- [x] Email address — `andhisan283@gmail.com` in `data/profile.ts`
- [x] WhatsApp number in international format — `https://wa.me/6285871594124`, displayed as `+62 858-7159-4124`
- [x] LinkedIn URL — `https://linkedin.com/in/andhika-bayuputra-652a08421`
- [x] Instagram URL — `https://instagram.com/andhyx28`
- [ ] Confirmed availability status
- [ ] Confirmed city or location for public copy (the manual Footer says “Bandung”; preserved as user work, not independently verified)

### Assets

- [x] Brand logo — `public/images/brand/logo-ab.svg` and `logo-ab.png`
- [ ] CV PDF at `public/documents/cv.pdf`
- [ ] Profile photo (optional)
- [x] Favicon and app icons — `app/icon.png` and `app/apple-icon.png`
- [x] OG image — `app/opengraph-image.png` and `app/twitter-image.png`
- [ ] Project screenshots

### Content

- [x] Real project descriptions — approved descriptions in `data/projects.ts`
- [ ] Project categories — no approved taxonomy; filtering deferred
- [x] Tech stack per project — approved tech chips in `data/projects.ts`
- [ ] Repository URLs per project — no public URLs supplied; no links are generated
- [ ] Live demo URLs where applicable
- [x] Education history — three approved entries in `data/experience.ts`
- [ ] Internship or organizational experience
- [ ] Final role list for the typing animation
- [ ] Final hero and About copy
- [ ] `GITHUB_TOKEN` (optional)

Rule: when information is missing, ask or use a clearly marked placeholder. Never fill gaps with plausible-sounding fiction.

---

## Definition of done

A phase is complete when all of the following are true:

1. The approved scope is implemented.
2. `npm run typecheck` passes.
3. `npm run lint` passes with no errors.
4. `npm run build` passes.
5. A runtime smoke test is performed for user-facing changes.
6. Accessibility and reduced-motion behavior are checked for new interactions.
7. Documentation and this roadmap reflect the real state.
8. Changed files, results, remaining issues, and a commit message are reported.
9. Approval is received.
10. The commit is created only when explicitly requested.

---

## Commit history

Completed commits on `main`:

```text
ff764e4 chore: initialize portfolio foundation
71d11d3 docs: add project instructions, design spec, and roadmap
63ea6f2 feat: add floating navigation and hero section
dd5193b feat: implement About and Skills sections with corresponding data models
c6dfeaf feat: add featured projects section with detail modal
1b531ab feat: add experience and education sections
f5c2b03 feat: implement contact section and footer
6c2c79b fix: resolve phase 4 QA findings and close phase
6bf8aaa feat: add command palette, terminal, github activity, and email copy
739ff53 feat: add scroll progress, reveal, cursor, and magnetic effects
ed027da docs: record phase 5 implementation and verification
81d7c74 fix: polish phase 5 accessibility and reveal fallback
d34cb6d fix: drop ineffective noscript reveal fallback
```

Phase 5 is implemented and verified; Phase 6 audit work is implemented and committed locally, with publication status reported separately. Phase 7 is implemented, verified, committed, and pushed to `origin/main`.
