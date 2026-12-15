# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: Sri Lankan SME owners and managers.** They need a website, app, online store or marketing, compare two or three local vendors, and want to know cost, timeline and who they will talk to before they commit.
- **Secondary: growing mid-market companies** in Sri Lanka and the wider region buying custom software, cloud, infrastructure and security work. Longer sales cycle, more stakeholders, want evidence of technical depth.
- The SME path leads; the deeper path for larger custom projects stays one step away.

## Product Purpose

Marketing site for Evision IT (PVT) Ltd. It explains what the company builds, shows proof, and turns a visitor into a consultation request (contact form, WhatsApp, phone, email) or a solution-finder quiz submission. Success is a qualified enquiry.

## Positioning

One local team that covers both the growth side (websites, apps, e-commerce, SEO and marketing) and the infrastructure side (cloud, networking, security, managed IT), so an SME does not need two vendors.

## Operating Context

- Locales: English, Sinhala, Tamil, Arabic (RTL). Copy lives in `lib/i18n/dictionaries/*.json`.
- Lead capture: `/api/contact-submission`, `/api/quiz-submission` (MongoDB), email via `lib/email`.
- Pages: home, services (+ detail), solutions, case studies, blog, resources, company, contact, pricing, developer profile, legal.
- Analytics: GTM / GA4. Agent readiness: llms.txt, markdown negotiation, WebMCP.

## Capabilities and Constraints

- Next.js 16 App Router, React 19, Tailwind 4, framer-motion, three / @react-three/fiber present. Cache Components (`cacheLife`).
- Must stay fast on mid-range Android phones over mobile data; Core Web Vitals matter for SEO.
- Must honour `prefers-reduced-motion` and work without WebGL.
- No public pricing is published yet (pricing page exists; figures undecided).

## Brand Commitments

- Name: Evision IT. Logo files: `public/logo/logo_dark.png`, `logo_light.png`, `logo_white.png`, `public/logo/square`.
- The logo is binding. The palette may evolve as long as it still reads as Evision (incumbent: Evision Blue `#0A1665`, Cyan `#25BBE8`).
- Voice: plain, direct, no hype.

## Evidence on Hand

- Service catalogue: `lib/data.ts` (`services`).
- Process (discovery, strategy, build, launch & support) and FAQ answers in the dictionaries.
- Developer profile with live GitHub data: `/developer`.
- **Unverified, do not present as fact:** "100+ projects", "30+ active clients", "99.9% uptime SLA", "ISO 27001 certified", outcome percentages (traffic, conversion, speed), client logo names in the trust bar (marked mock in code), and case-study figures in `lib/data.ts` (their images do not exist). Future work must not invent replacements; the owner will supply real figures.

## Product Principles

1. Honest by default: show only claims the company can back; no fake urgency, fake proof or dark patterns.
2. One clear next step on every screen: book a consultation.
3. Let the visitor recognise their need (pick a goal) instead of reading a catalogue.
4. Speed is part of the brand: an IT company with a slow site loses the argument.

## Accessibility & Inclusion

WCAG 2.2 AA. Full keyboard support, visible focus, RTL layout for Arabic, Sinhala and Tamil script support, reduced-motion fallbacks for every animation and the WebGL scene.
