# Project rules

- Keep the first-offer and fixed purchase buttons in `aprender/ValueCTA.tsx` so their wording, appearance and checkout action stay aligned.
- Opt into enlarged pricing buttons through HeroV2 props so other routes using the hero keep their existing presentation.
- Use the first testimonial wrapper's measured midpoint for the fixed CTA threshold; recalculate on scroll and size changes so image loading and viewport changes remain accurate.
- WhatsApp elevation is an optional prop; only pages with a visible bottom CTA enable it to prevent overlap without changing other pages.