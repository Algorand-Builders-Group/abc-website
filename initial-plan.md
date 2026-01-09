# ABC (Algorand Builder’s Community) — MVP Website Brief (React + Vite + Tailwind v3 + Framer Motion)

## Goal
Build a simple, polished informational site for **Algorand Builder’s Community (ABC)** where builders can:
- understand what ABC is and why it exists
- find important links/resources
- submit ideas / feedback on what to build
- learn how to join and contribute
- see current projects in progress

This is an MVP: clean, fast, responsive, easy to extend.

---

## Tech Requirements
- **React + Vite**
- **Tailwind CSS v3**
- **Framer Motion** for page/section animations
- **IBM Plex Mono** font throughout (google font import)
- No backend required for MVP (but design the form so it can be wired up later)

---

## Brand + Visual Direction
### Style
- Minimal, modern, “builder-centric”
- Strong use of whitespace
- Slight “industrial/technical” feel via mono font + subtle grid lines

### Color palette (green / white / black)
Use these variables (Tailwind extend):
- `--abc-bg`: `#ffffff`
- `--abc-fg`: `#0b0f0c` (near-black)
- `--abc-green`: `#1fd067` (primary accent)
- `--abc-green-dark`: `#16a34a` (hover / deeper accent)
- `--abc-muted`: `#6b7280` (secondary text)
- `--abc-border`: `rgba(11, 15, 12, 0.12)`

### Visual motifs
- Subtle **dotted grid** or **construction grid** background pattern in hero
- “Block” motif (building blocks / lego vibe) but abstract and not literal LEGO branding:
  - stacked rounded rectangles
  - modular cards
  - “interlocking” icon lines

---

## Information Architecture (Pages)
Create these top-level routes:

1. `/` — Home
2. `/feedback` — “What do you want to build?” form
3. `/links` — Links + embeds/cards
4. `/join` — How to join / contribute
5. `/projects` — Current projects

Include a persistent top nav + footer across all pages.

---

## Navigation
Top nav items:
- Home
- Projects
- Links
- Feedback
- Join in

Nav should be sticky with a slight blur on scroll (subtle), and a thin bottom border.
Mobile: hamburger menu (slide-down panel).

---

## Copy (use this as baseline content)
### ABC tagline ideas (pick one and implement)
- “Build, learn, and ship together on Algorand.”
- “Open source, education, and core contributions — together.”
- “A home for Algorand builders.”

### ABC purpose paragraph
ABC is a small working community focused on:
- **Open source software**
- **Core protocol contributions**
- **Algorand content and education**
- **Support for builders (new and experienced)**
We’re here to learn in public, help each other ship, and grow the ecosystem through practical work.

### Tenets (display as cards)
- Open Source First
- Learn in Public
- Ship Small, Often
- Support Builders
- Contribute to Core

---

## Page Designs (Layout + Components)

## 1) Home (`/`)
### Sections
1. **Hero**
   - Title: “Algorand Builder’s Community (ABC)”
   - Subtitle: tagline
   - Primary CTA: “Join in”
   - Secondary CTA: “Share an idea”
   - Right side: abstract “blocks” illustration (pure SVG / div shapes)

2. **What is ABC?**
   - Short text + bullet points of tenets

3. **What we do**
   - 3 columns (responsive stack):
     - Open Source Builds
     - Protocol Contributions
     - Education + Content

4. **How it works**
   - Simple 4-step “pipeline”:
     - Idea → Spec → Build → Share (with icons)

5. **Featured Projects (preview)**
   - Show 3 project cards from the Projects dataset with status badges
   - Button: “View all projects”

6. **Callout**
   - “Have an idea? Tell us what you want to build.”

### Motion
- Hero: fade-up + slight scale
- Cards: staggered reveal on scroll
- Page transitions: quick fade + slide

---

## 2) Feedback (`/feedback`)
### Goal
Collect structured ideas from community members.

### Form fields
- Name (optional)
- Contact (optional): Discord / X / Email
- Builder level (dropdown): New / Intermediate / Advanced
- Category (dropdown): Open Source / Core Protocol / Content / Education / Tooling / Other
- What do you want to build? (title, required)
- Describe it (textarea, required)
- Links (optional): GitHub, docs, references
- “Would you contribute?” (radio): Yes / Maybe / No
- “Time availability” (dropdown): 1-2 hrs/wk, 3-5 hrs/wk, 5-10 hrs/wk, 10+ hrs/wk

### Submission behavior (MVP)
- Validate required fields
- On submit: show a success state modal or inline panel
- For MVP store submissions in `localStorage` + show “Copy JSON” button
  - This makes it easy to wire to a real backend later

---

## 3) Links (`/links`)
### Goal
Single page of curated resources + embedded cards.

### Sections
- **Official Algorand**
- **Dev Tooling**
- **Learning**
- **Community**
- **Repos**
- **ABC Socials**

### Link card pattern
- Title
- Short description
- Icon (simple SVG)
- External link button

### Embeds (nice-to-have, degrade gracefully)
- GitHub repo cards:
  - show name, description, stars, last updated
  - MVP: use mock data JSON (no live API call)
- YouTube / Twitter embeds are optional; prefer simple cards to avoid embed headaches.

---

## 4) Join in (`/join`)
### Goal
Explain how to participate.

### Sections
- “Who is this for?”
- “Ways to contribute”
  - code contributions
  - documentation
  - tutorials / walkthroughs
  - testing / reviews
  - idea triage
- “Where we coordinate”
  - Discord (placeholder)
  - GitHub org (placeholder)
  - Calendar / calls (optional)
- CTA panel: “Join Discord” + “View Projects” (use placeholder links)

---

## 5) Projects (`/projects`)
### Goal
Show current initiatives clearly.

### UI
- Filter bar:
  - Search input
  - Status dropdown (Idea / Spec / Building / Shipped)
  - Category dropdown
- Project list:
  - Cards with:
    - title
    - short description
    - status badge
    - category
    - “needs help” pill
    - links (github / doc / discussion)
- Project details:
  - MVP can be a modal OR route `/projects/:slug`
  - Include “How to help” section per project

### Data
Use a `projects.ts` dataset (mock), easy to replace with API later.

---

## Component System (build these reusable primitives)
- `Container` (max width + padding)
- `Button` (primary/secondary/ghost)
- `Badge` (status + category)
- `Card` (base)
- `SectionHeader` (title + subtitle)
- `Input`, `Textarea`, `Select`, `RadioGroup`
- `Modal` (for form success + project detail if using modal)
- `BackgroundGrid` (subtle grid pattern div)

---

## Animations (Framer Motion Rules)
- Page transitions: `AnimatePresence` + `motion.main`
- Section reveal: `whileInView` with small translate/fade
- Stagger children for card grids
- Keep it subtle (no bouncy overshoot)

---

## Tailwind + Font Setup
- Install IBM Plex Mono via Google Fonts in `index.html` (or CSS import)
- Tailwind config:
  - extend `fontFamily: { mono: ['"IBM Plex Mono"', 'ui-monospace', ...] }`
  - set `font-mono` on `body` or default in global styles
- Use CSS variables for colors and map them to Tailwind via `theme.extend.colors`

---

## File/Folder Structure (suggested)
src/
  app/
    App.tsx
    routes/
      Home.tsx
      Feedback.tsx
      Links.tsx
      Join.tsx
      Projects.tsx
      ProjectDetail.tsx (optional)
  components/
    layout/Container.tsx
    layout/Nav.tsx
    layout/Footer.tsx
    ui/Button.tsx
    ui/Card.tsx
    ui/Badge.tsx
    ui/Modal.tsx
    ui/Forms.tsx (inputs)
    visuals/BackgroundGrid.tsx
  data/
    projects.ts
    links.ts
  styles/
    globals.css
  utils/
    classnames.ts

Routing:
- Use `react-router-dom`

---

## MVP Dataset (provide mock data)
### projects.ts
Include 6–10 projects with fields:
- id, slug, title, description
- status: Idea | Spec | Building | Shipped
- category
- needsHelp: boolean
- links: { github?, docs?, discussion? }
- howToHelp: string[]

### links.ts
Grouped by section with:
- title, description, url, iconKey

---

## Acceptance Criteria
- Fully responsive (mobile-first)
- All five routes working
- Consistent typography + palette
- Smooth, subtle animations
- Feedback form validates + saves to localStorage + shows success state
- Projects page filters/search works against mock data
- Links page displays grouped cards + (optional) GitHub-style cards from mock data

---

## Nice-to-Haves (If time)
- Dark mode toggle (still green/black/white but inverted)
- Simple “Copy invite link” button
- Markdown rendering for project descriptions
- Add a small “ABC Blocks” logo in nav (SVG)

---

## Notes
- Avoid using literal LEGO branding or trademarked shapes; keep it “building blocks inspired” and abstract.
- Keep everything clean and extensible so we can wire real data sources later.
