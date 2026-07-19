# Damien Boyle Interior Design — Design System

## Concept
Cinematic, editorial, boutique. Feels like a film title sequence meets a luxury print magazine — not a SaaS landing page. Slow reveals, full-bleed photography, generous negative space, confident typography contrast.

## Typography
- Display / headings: **Playfair Display** (serif, elegant, editorial) — large sizes, tight tracking on big type, wide tracking on small labels.
- Body / UI: **Inter** — clean, quiet, gets out of the way.
- Eyebrow labels: uppercase, small, wide letter-spacing (0.2em), serif or Inter light.
- Type scale: 14 / 16 / 18 / 22 / 28 / 40 / 56 / 80px. Big hero type goes up to clamp(3rem, 8vw, 6.5rem).

## Color Palette
- `--ink` #14110d — near-black warm charcoal (text, dark sections)
- `--parchment` #f7f2e9 — warm off-white background
- `--sand` #d8c4a0 — warm accent / dividers
- `--brass` #b08d57 — primary accent (CTAs, highlights, hover states)
- `--brass-dark` #8a6a3d — accent hover/pressed
- `--stone` #6b6862 — muted secondary text
- `--white` #ffffff

Dark, moody hero and section backgrounds alternating with warm parchment sections. Accent brass used sparingly (buttons, underlines, icon strokes) — never decorative gradients.

## Layout & Motion
- Full-bleed cinematic photography sections with dark gradient overlays and large serif type sitting on top.
- Asymmetric grids — offset image/text columns, not centered card grids.
- Generous vertical rhythm: 120–180px section padding on desktop.
- Scroll-triggered fade/slide-up reveals (staggered), subtle parallax on hero image, smooth anchor scrolling.
- Thin brass hairline dividers instead of boxed cards where possible.
- Rounded corners minimal (2-4px) or none — sharp, architectural edges befitting interior design.

## Components
- Nav: transparent over hero, solidifies to parchment/ink on scroll. Serif logotype left, thin nav links right, brass CTA button.
- Buttons: solid brass on dark, outline/underline on light, uppercase small tracked label, subtle scale/shadow on hover.
- Section eyebrow + serif heading + short supporting copy pattern repeated throughout.
- Testimonial: large serif quote, thin rule, name/role in small caps.
- Booking assistant: a slide-in panel (bottom-right launcher "Ask the Concierge") — dark glass panel, serif header, chat bubbles in parchment/ink, quick-reply chips for date/time slots.

## Imagery
Warm, moody interior photography (Unsplash sourced) — living rooms, penthouse, styled vignettes — treated with a slight warm grade to unify tone.

## Sections (single page)
1. Hero — full-bleed image, cinematic overlay, name + tagline, two CTAs (Start Your Project / Discover Our Work)
2. About Damien — portrait + bio, pull quote
3. Featured Works — asymmetric image showcase (3 projects)
4. Design Philosophy — 4-phase process, numbered serif
5. Services — 6 offerings, minimal list style not boxy cards
6. Testimonials — large quote carousel/stack
7. Contact / Booking — form + "Ask Damien's Concierge" AI booking assistant
8. Footer — minimal, brass hairline top border
