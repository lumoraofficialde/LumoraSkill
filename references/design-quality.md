# Design Quality Reference

Use this reference as the local, condensed Taste layer for LumoraSkill. It is not a replacement for installed Taste skills; it is the fallback quality gate when another agent only has this repo.

## Core Rules

- Start with a design read: page kind, audience, vibe, and design family.
- Pick one site-wide font mode, one palette logic, one radius system, and one primary CTA intent.
- Use existing LumoraSkill sections first. New sections must follow `references/section-creation.md`.
- Treat the core section registry as protected. Customer-specific layouts stay project-local unless a human explicitly promotes them.
- Keep the page theme coherent. Do not flip randomly between unrelated light and dark sections.
- Use real or generated media for customer-facing pages. Placeholder SVGs are only for previews and tests.
- Do not reuse `examples/` assets for final customer output.
- Keep footer content real: customer brand, actual routes, legal links that exist, and fitting CTA buttons.

## Anti-Slop Checks

- No AI-purple or blue glow defaults unless the brand explicitly uses that world.
- No fake screenshots built from generic div rectangles.
- No generic three-identical-feature-card row as the default layout.
- No new section from scratch when an existing archetype can be adapted.
- No core registry mutation during automated preview-to-production work.
- No repeated left-text/right-image pattern for multiple sections in a row.
- No overpacked hero: headline fits the first viewport, subcopy stays short, CTA is visible without scrolling.
- No decorative section numbering, fake version labels, scroll cues, weather strips, or filler meta labels.
- No fake-precise numbers unless they come from the customer source or are clearly marked as examples.

## Media And Motion

- Generate or source niche-specific media for hero, blog/BehindLens, footer background, and media cards.
- If only a still image is available, render it as a still image. Do not add Ken Burns, parallax, hover zoom, or slide motion to still images.
- Use motion only when it communicates hierarchy, storytelling, feedback, or state. Avoid GSAP-for-show.
- Respect reduced motion for any non-trivial animation.

## Layout Quality

- Every section keeps rounded outer corners.
- Every desktop navigation stays on one line.
- Bento or card grids must have exact content count and no dead cells.
- Long lists should become grouped cards, tabs, accordions, or compact sections instead of raw bullet dumps.
- Buttons must have readable contrast and no desktop wrapping.
- Check mobile layout explicitly for every multi-column section.

## Final Design Gate

Before delivery, verify:

1. The page reads as one customer-specific brand, not a template.
2. The hero has a real visual direction and fits the initial viewport.
3. Images, CTAs, footer links, pricing, and labels match the customer.
4. Placeholder media is absent from final customer output unless the user asked for a template preview.
5. `npm run build` passes.
