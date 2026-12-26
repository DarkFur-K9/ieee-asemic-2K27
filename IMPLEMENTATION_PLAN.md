# IEEE College Technical Symposium Website — 2-Phase Implementation Plan

## Executive Summary

This implementation plan defines the complete development lifecycle for the **IEEE College Technical Symposium Website**, structured strictly around the **Two-Attempt Methodology** detailed in `problem_statement.txt`. 

The primary goal is to build a responsive, international-grade technology conference website with a decoupled, centralized data architecture.
- **Phase 1 (Attempt 1)**: Architect and implement the complete frontend preview, design system, interactive UI components, routing, and centralized mock data with clearly flagged placeholders.
- **Phase 2 (Attempt 2)**: Ingest, audit, and reconcile confirmed assets and documentation from society folders (`ComSoc`, `CS`, `PES`, `Photonics`, `SIGHT`, `SPS`, `WIE`), systematically replace placeholders, verify event-specific Google Forms, and perform rigorous launch validation.

---

```mermaid
flowchart TD
    subgraph Phase 1: Frontend Architecture & Preview
        A1[1. Project Scaffolding & Setup<br/>React + Vite + Tailwind + Framer Motion] --> A2[2. Design System & Typography<br/>Dark Navy, IEEE Blue, Playfair Display & Inter]
        A2 --> A3[3. Centralized Data Architecture<br/>symposium.js, events.js, societies.js, etc.]
        A3 --> A4[4. Core Component Engineering<br/>Hero, Highlights, Marquee, Events Grid, Modal]
        A4 --> A5[5. Dynamic Event Routing<br/>React Router /events/:id Pages]
        A5 --> A6[6. Phase 1 Verification & Preview Freeze]
    end

    subgraph Phase 2: Asset Reconciliation & Final Content Integration
        B1[1. Asset & Documentation Audit<br/>Scan ComSoc, CS, PES, Photonics, SIGHT, SPS, WIE] --> B2[2. Content Normalization & Gap Analysis<br/>Flag Confirmed vs PENDING data]
        B2 --> B3[3. Asset Ingestion & Validation<br/>Verify PNG logos, transparent backgrounds, guest photos]
        B3 --> B4[4. Centralized Data Layer Update<br/>Inject real data without touching component code]
        B4 --> B5[5. Linkage & Forms Verification<br/>Unique Google Form URL per event]
        B5 --> B6[6. Full Regression, Build & 8-Point Audit Report]
    end

    A6 --> B1
```

---

## Phase 1 — Frontend Architecture, Component Engineering & Preview (Attempt 1)

The objective of Phase 1 is to deliver an end-to-end operational, responsive, international-grade conference preview that can be demonstrated to college administration and IEEE society heads without requiring any backend or database.

### 1. Project Initialization & Tooling Setup
- **Stack**: React 18/19, Vite, Tailwind CSS v3/v4, Lucide React (icons), React Router DOM (v6+), Framer Motion (for fluid, accessible animations).
- **Tooling Configuration**:
  - Configure Tailwind with design tokens:
    - `dark-navy`: `#0A1128` (Primary background/navbar/footer)
    - `dark-navy-surface`: `#101A38` (Card & container elevation)
    - `ieee-blue`: `#00629B` (Official IEEE primary accent)
    - `ieee-blue-light`: `#0085D0` (Hover & glow states)
    - `light-surface`: `#F8FAFC` (Section backgrounds)
    - `neutral-dark`: `#1E293B` (Body text)
  - Configure Google Fonts in `index.html`: **Playfair Display** (editorial headings) and **Inter** (body, buttons, tabular metadata).
  - Configure smooth scrolling and accessibility (`prefers-reduced-motion` compliance).

### 2. Project Directory Structure
```
src/
├── assets/
│   ├── college/       # College logo and campus placeholders
│   ├── ieee/          # IEEE Student Branch & Section logos
│   ├── societies/     # Society emblems
│   ├── departments/   # Department insignias
│   ├── events/        # Original PNG event logos
│   ├── sponsors/      # Sample / confirmed sponsor logos
│   └── guests/        # Professional speaker placeholders
├── components/
│   ├── common/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── SectionHeading.jsx
│   │   └── CountdownTimer.jsx
│   ├── home/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Highlights.jsx
│   │   ├── SponsorsMarquee.jsx
│   │   ├── CollaborativeNetwork.jsx
│   │   ├── EventsGrid.jsx
│   │   ├── EventCard.jsx
│   │   ├── EventModal.jsx
│   │   ├── SymposiumFlow.jsx
│   │   └── ContactSection.jsx
│   └── events/
│       ├── EventHeader.jsx
│       ├── EventRounds.jsx
│       ├── EventGuidelines.jsx
│       └── CoordinatorCard.jsx
├── data/              # STRICTLY CENTRALIZED (No hardcoded JSX strings)
│   ├── symposium.js   # Name, dates, venue, vision, stats, countdown target
│   ├── societies.js   # Societies, descriptions, affiliations
│   ├── departments.js # Academic department definitions
│   ├── events.js      # All technical events with full rules, fees & form links
│   ├── sponsors.js    # Partner categories & logo assets
│   └── coordinators.js# Faculty & student lead contacts
├── pages/
│   ├── Home.jsx
│   └── EventDetails.jsx
├── styles/
│   └── global.css
├── App.jsx
└── main.jsx
```

### 3. Centralized Data Layer Specification
To guarantee seamless Phase 2 transitions, all components will read exclusively from `src/data/`:
- **`symposium.js`**:
  - `name`: `"[Symposium Name 2026]"` (flagged as `isPlaceholder: true`)
  - `tagline`: `"Advancing Technology for Humanity through Academic & Technical Synergy"`
  - `date`: Date string + target ISO date for countdown
  - `venue`: Main auditorium / college campus coordinates
  - `stats`: Numerical metrics (Societies: 7, Events: 10+, Departments: 6, Expected Footfall: 1000+)
- **`events.js`**:
  - `id`: Unique kebab-case slug (`ai-hackathon`, `circuit-design`, etc.)
  - `title`, `leadSocietyId`, `departmentId`, `fee`, `participationType` ('Individual' | 'Team of 2-4')
  - `shortDescription`, `detailedDescription`, `objectives`, `rules` (array)
  - `rounds`: `[{ roundNumber: 1, title: '', duration: '', description: '' }]`
  - `evaluationCriteria`: `string[]`
  - `coordinators`: Faculty & student contact IDs
  - `googleFormUrl`: Explicit link or `null` (with UI handling for disabled registration)
  - `isPlaceholder`: Boolean indicator

### 4. Homepage Component Engineering
1. **Navigation Bar (`Navbar.jsx`)**:
   - Sticky dark navy header with backdrop blur.
   - Dual branding: College logo (left) + IEEE Student Branch logo.
   - Smooth anchor navigation: Home, About, Sponsors, Societies, Events, Contact.
   - Active section highlighting + IEEE Blue hover underlines.
   - Responsive mobile drawer menu.
   - **Rule compliance**: Absolutely no global registration button in the navbar.
2. **Cinematic Hero (`Hero.jsx`)**:
   - Deep navy background with subtle ambient radial gradients and abstract 3D geometric SVG accents.
   - Symposium title in Playfair Display with high-contrast subtitle.
   - Active live Countdown Timer syncing to the configurable symposium date.
   - Primary Action: "Explore Events" button smoothly gliding down to the events grid.
3. **About Section (`About.jsx`)**:
   - Editorial layout with symposium vision, mission, and innovation pillars.
4. **Highlights Section (`Highlights.jsx`)**:
   - Responsive statistics cards showcasing key symposium metrics with subtle counter transitions.
5. **Sponsors Marquee (`SponsorsMarquee.jsx`)**:
   - Positioned immediately before the Events Section.
   - Infinite, seamless horizontal marquee (CSS/Framer Motion) cycling partner logos with consistent aspect ratios and greyscale-to-color hover effects.
6. **Our Collaborative Network (`CollaborativeNetwork.jsx`)**:
   - Visualizing cross-disciplinary synergy between IEEE Societies (`ComSoc`, `CS`, `PES`, `Photonics`, `SIGHT`, `SPS`, `WIE`) and academic departments.
7. **All Technical Events Grid (`EventsGrid.jsx` & `EventCard.jsx`)**:
   - Unified responsive grid (Desktop: 3–4 columns, Laptop: 2–3, Tablet: 2, Mobile: 1).
   - Card displays: Event logo, Event title, Category badge ("Technical"), Lead Society & Dept tags, Fee badge, Date & Venue summary.
   - Action: "View Event Details" (launches preview modal) and direct route link.
8. **Event Preview Modal (`EventModal.jsx`)**:
   - Lightweight modal with backdrop blur, keyboard ESC dismissal, body scroll lock, quick summary, "View Full Details" route button, and direct "Register Now" button if form link exists.
9. **Symposium Flow (`SymposiumFlow.jsx`)**:
   - Clean 4-stage sequential timeline without fabricated hourly timestamps:
     1. Common Inauguration
     2. Technical Events Across Venues
     3. Conclusion of Events
     4. Common Valedictory & Prize Distribution
10. **Contact & Footer (`ContactSection.jsx` & `Footer.jsx`)**:
    - Centralized coordinator directory, college address, query desk contact, social channels, and official IEEE copyright disclaimer.

### 5. Dedicated Event Detail Pages (`EventDetails.jsx`)
- Dynamic URL routing: `/events/:eventId`
- Complete technical brief:
  - Event Hero with original logo and metadata summary card
  - Objectives & Scope
  - Round-by-Round Breakdown & Timings
  - Rules, Regulations & Code of Conduct
  - Evaluation & Judging Criteria
  - Coordinator Contact Cards (Faculty & Student)
  - Guest Profile block (conditional rendering if guest exists)
  - High-visibility **Register via Google Form** button (opens in new tab with `rel="noopener noreferrer"`; visually disabled with explanatory tooltip if form URL is pending).

### 6. Phase 1 Testing & Verification
- Cross-breakpoint testing (320px mobile to 4K desktop).
- Zero console warnings or broken asset references.
- Accessibility audit (color contrast ratios, alt texts, keyboard navigability).
- Production build validation (`npm run build`).

---

## Phase 2 — Asset Reconciliation & Final Content Integration (Attempt 2)

Phase 2 commences when the college administration, IEEE Student Branch, and departmental coordinators deliver the confirmed symposium docket and assets.

```mermaid
flowchart LR
    A[Inspect Folders<br/>ComSoc, CS, PES, etc.] --> B[Asset Matching &<br/>Integrity Check]
    B --> C[Extract Final Texts,<br/>Rules & Form URLs]
    C --> D[Update src/data/*.js<br/>Preserve Components]
    D --> E[Verification &<br/>QA Smoke Tests]
    E --> F[8-Point Audit &<br/>Handover Report]
```

### 1. Systematic Local Asset & Documentation Ingestion
Inspect every folder in the workspace:
- **Society Directories**:
  - `ComSoc/`: Communications Society documents, event guidelines, logos
  - `CS/`: Computer Society documents, coding/hackathon briefs, logos
  - `PES/`: Power & Energy Society event guidelines, logos
  - `Photonics/`: Photonics Society assets and event definitions
  - `SIGHT/`: Special Interest Group on Humanitarian Technology briefs
  - `SPS/`: Signal Processing Society event guidelines, logos
  - `WIE/`: Women in Engineering Affinity Group initiatives, logos
- **Supporting Media**: Inspect `doc/`, college branding folders, speaker portraits, and sponsor packs.

### 2. Asset Integrity, Normalization & Matching Protocol
- **Format Verification**: Extract and verify original PNGs, SVGs, and JPGs.
- **Visual Inspection**: Ensure transparency on logos intended for dark backgrounds (navbar, hero, footer) versus white background cards.
- **Anti-Contamination Rule**: Never map an asset based on partial filename matches; manually cross-reference each event logo with its corresponding event docket.
- **Copying to Project Assets**: Place verified assets in `src/assets/{category}/` using deterministic naming conventions (e.g., `event-cs-codewars.png`, `society-wie.png`).

### 3. Centralized Data Migration
Modify **only** the centralized files under `src/data/`:
1. `symposium.js`: Replace placeholder symposium title, official theme, confirmed calendar date, auditorium/campus venues, and verified statistics.
2. `societies.js`: Populate approved society bios, student branch chapter details, and faculty advisors.
3. `departments.js`: Update collaborating department names, HOD endorsements, and official affiliations.
4. `events.js`:
   - Replace placeholder titles with exact confirmed event names.
   - Insert final verified round descriptions, time limits, and judging rubrics.
   - Update individual registration fees (free or ticketed).
   - **Google Forms URLs**: Insert each event's unique Google Form URL (strictly preventing cross-event form reuse).
5. `sponsors.js`: Organize confirmed sponsors by tier (Title, Associate, Technical, Goodies).
6. `coordinators.js`: Replace sample contacts with verified faculty convenors and student coordinators with valid official emails and phone extensions.

### 4. Placeholder Elimination & Fallback Safeguards
- Set `isPlaceholder: false` on all confirmed data points.
- Where specific data remains unconfirmed by the organizers, retain a dignified, explicit `PENDING` state or disable the specific button/badge gracefully rather than fabricating information.
- Remove dummy placeholder media and replace with official assets.

### 5. Final Quality Assurance & Regression Checklist
- [ ] **Asset Resolution**: Every society logo, event emblem, sponsor mark, and guest photo renders sharply without distortion or 404 errors.
- [ ] **Routing & Modals**: Every card in the All Technical Events grid opens its corresponding preview modal and navigates cleanly to `/events/:id`.
- [ ] **Registration Verification**: Every event page's "Register" button targets its exact, independent Google Form in a new tab.
- [ ] **Responsive Regression**: Layout remains flawless across Mobile (375px/414px), Tablet (768px/820px), Laptop (1024px/1280px), and Ultra-wide screens.
- [ ] **Design Consistency**: Zero divergence from the Dark Navy / IEEE Blue / Playfair Display international conference visual identity.
- [ ] **Production Build**: Clean execution of `npm run build` with zero compiler warnings or bundle chunk anomalies.

### 6. Phase 2 Deliverable Audit Report
Upon completion of Phase 2, compile the mandatory 8-point status report specified in the master problem statement:
1. **Information successfully updated** (Symposium dates, venues, confirmed event catalog).
2. **Assets successfully matched** (Society logos, event banners, coordinator photos).
3. **Placeholders replaced** (List of all mock data keys switched to live data).
4. **Information still marked PENDING** (Unconfirmed venues, missing contact extensions).
5. **Conflicting information requiring clarification** (Any discrepancies in fees or round counts across files).
6. **Missing logos or photographs** (Events lacking transparent PNGs).
7. **Broken or unusable files** (Corrupted media or non-standard formats).
8. **Remaining technical issues** (Any edge-case layout or browser compatibility notes).

---

## Technical Risk Management & Guardrails

| Constraint | Potential Failure Mode | Built-in Architectural Mitigation |
| :--- | :--- | :--- |
| **Data Integrity** | Hardcoded strings in JSX making updates error-prone | Strictly isolate all text, dates, fees, and URLs in `src/data/*.js`. |
| **Asset Authenticity** | Fabricating logos or guest photos when missing | Neutral monochrome fallback badges with clear `PENDING` status. |
| **Registration Links** | Reusing one Google Form across multiple events | Schema requires a distinct `googleFormUrl` string per event object; validate during Phase 2. |
| **Visual Tone** | Slipping into generic "college fest" neons/clutter | Strict enforcement of Dark Navy (`#0A1128`), IEEE Blue (`#00629B`), Playfair Display typography, and white content containers. |
| **Scope Boundaries** | Attempting backend, auth, or admin dashboards | Strictly client-side Single Page Application (SPA) deployable statically to Vercel. |
