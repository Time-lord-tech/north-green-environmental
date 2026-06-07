# Architecture Plan: North Green Environmental

## Goal: Build a high-authority, "Ironclad" B2B website for industrial environmental consultancy.

---

## Section 1: Navigation
- **Layout**: Fixed top, glassmorphism (backdrop-blur-xl), responsive mobile drawer.
- **Content**: Logo, Services, Projects, About, "Request Consultation" (Primary CTA).
- **UX**: Scroll-aware background (transparent at top, solid on scroll).

## Section 2: Hero
- **Layout**: 2-column grid. Left for copy, Right for high-impact visual.
- **Content**: 
    - Headline: "Securing Your Industrial Future Through Ironclad Environmental Compliance."
    - Subtext: "The trusted partner for City of Ilagan's critical infrastructure. We navigate the complexities of DENR, EMB, and environmental law so you can focus on scale."
    - Primary CTA: "View Compliance Roadmap"
    - Secondary: "Contact an Expert"
- **Micro-Interactions**: Staggered text entrance (Framer Motion). Parallax on hero image.

## Section 3: The "Authority" Bar
- **Layout**: Marquee or flex row.
- **Content**: "Trusted by leaders in Region 2 infrastructure:" Followed by project names (San Mariano Water Treatment Plant, City of Ilagan Medical Center, etc.)
- **UX**: Fade-in on scroll.

## Section 4: Services (The Compliance Suite)
- **Layout**: 3-column interactive card grid.
- **Content**:
    1. **Licensing & Permitting**: ECC, CNC, Permit to Operate, Discharge Permits.
    2. **Monitoring & Reporting**: Self-Monitoring Reports (SMR), Compliance Monitoring.
    3. **Strategy & Consultancy**: EIA, EIS, Pollution Control Officer (PCO) support.
- **UX**: `whileHover` scale-up and glow effect.

## Section 5: Signature Section (The North Green Roadmap)
- **Layout**: Vertical timeline with a progress-tracing line.
- **Content**: 5 stages from "Initial Assessment" to "Government Issuance".
- **21st.dev Evaluation**: **ADAPT** — Use the "Tracing Beam" pattern for the vertical progress line. Manual implementation for maximum control over the "Green/Sustainable" aesthetic.

## Section 6: Featured Projects (Track Record)
- **Layout**: Horizontal scroll or high-contrast alternating bento grid.
- **Content**: Showcase San Mariano Water Treatment Plant and Medical projects with "Public Scoping" photos.
- **UX**: Image reveal on scroll with `mask-image` or `clip-path` animation.

---

## Technical Stack
- **Framework**: Vite + React + TS
- **Styling**: Vanilla CSS (Modern CSS variables)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Smooth Scroll**: Lenis

---

## Next Steps
1. [ ] Build Design System (Phase 4)
2. [ ] Section-by-section implementation (Phase 5)
3. [ ] AI Asset Generation (Phase 6)
