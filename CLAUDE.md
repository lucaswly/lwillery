# lwillery — Portfolio Rebuild

## Project Overview

Personal portfolio for Lucas Willery (lwillery.com), rebuilt from scratch to replace the current Cargo-hosted site. The goal is a fully hand-crafted, motion-rich site that reflects a creative technologist identity — not a template, not a CMS.

## Owner

Lucas Willery — Senior UX Designer & Brand Strategist pivoting to Creative Technologist. Bilingual French/English, based in French Polynesia. Currently prospecting local agencies (Manao Agency, etc.) while preparing a relocation to Canada in late 2026. Targeting the North American market.

## Tech Stack

- **HTML/CSS** — semantic markup, custom CSS (no frameworks)
- **GSAP** — all animations and motion
- **Vanilla JS** — no frameworks, no build tools unless explicitly added
- Keep dependencies minimal and intentional

## Strategic Purpose

This portfolio serves two audiences simultaneously:
1. **Local agencies** (French Polynesia) — short-term prospecting while still based there
2. **North American clients** — proof of concept for a creative technologist positioning ahead of the Canada relocation

The site itself is the argument. It needs to demonstrate that Lucas can design *and* build at a high level.

## Design Workflow

- Design in Figma first, then move to code
- Figma is the source of truth for layouts, components, and motion specs before implementation

## Design Direction

- Motion-rich and interactive — animation is a first-class citizen, not decoration
- Reflects creative technologist identity: craft + code
- English-language UI (North American market)
- No generic portfolio vibes — this should feel authored and distinct

## Working Conventions

- Write clean, readable code — Lucas owns and maintains this end-to-end
- Prefer explicit, understandable code over clever abstractions
- No unnecessary dependencies or boilerplate
- When proposing animations or interactions, think in terms of GSAP timelines and scroll triggers
- **Always explain technical choices** — Lucas is learning GSAP and vanilla JS; don't assume familiarity with JS patterns, GSAP APIs, or browser quirks. Brief, clear explanations on the why and how are expected
- Assume Lucas understands UX/design deeply — no need to explain design rationale unless asked
- When writing copy or labels, use English (unless Lucas specifies otherwise)

## File Structure (to be defined as project grows)

```
/
├── index.html
├── css/
├── js/
└── assets/
```
