---
name: lumora-skill
description: Build customer-specific premium React/Vite websites from a source URL using a reusable section library. Use when Codex is asked to create, adapt, or regenerate a customer website from an existing link, preserve section-quality rules, choose fitting typography, generate or source niche-specific media, and validate the finished page.
---

# LumoraSkill

Use this skill to turn a customer URL or brief into a polished website using the bundled React/Vite section system.

## Workflow

1. Inspect the customer URL, brand, offer, page structure, real links, visual language, and available media.
2. Choose exactly one site-wide font mode: Classic Inter or BehindLensBlog Outfit.
3. Select sections from the library and adapt copy, links, CTAs, pricing, footer labels, and routes to the customer.
4. Generate, scrape, or select new niche-specific media for the customer project. Do not reuse another customer's assets as core output.
5. Put customer media into the generated website project and update the asset manifest before previewing.
6. Run the local build and visually verify desktop and mobile before delivery.

## Asset Rules

- Keep the skill core customer-neutral.
- Use `public/assets/placeholders/` only as a preview fallback when real customer media is not available yet.
- Keep customer-specific reference media under `examples/`, not in the core asset manifest.
- Replace every placeholder before final customer delivery unless the user explicitly asks for a wireframe or template preview.
- If a section expects video but only an image is available, render the image as a still fallback. Do not animate still images.

## Section Rules

- Every section must keep rounded outer corners.
- Every page must use one global font mode, not mixed per-section font overrides.
- The `haulFooter` section must have no "View Below" spacer and exactly one static background image.
- The `haulFooter` brand, link groups, bottom links, and buttons must be renamed to the current customer and contain only real links for that site or niche.
- Prefer real customer media or freshly generated media over stock-looking generic images.

## Validation

- Run `npm run build`.
- Preview at desktop and mobile widths.
- Check that hero media, blog/BehindLens media, footer background, cards, links, and CTAs are customer-specific.
- Confirm no required section imports assets from an unrelated customer example.
