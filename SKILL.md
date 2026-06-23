---
name: lumora-skill
description: Build customer-specific premium React/Vite websites from a source URL using a protected reusable section library and Taste-style design quality gates. Use when Codex is asked to create, adapt, or regenerate a customer website from an existing link, preserve section-quality rules, choose fitting typography, generate or source niche-specific media, create optional section previews, protect core sections from automatic promotion, and validate the finished page.
---

# LumoraSkill

Use this skill to turn a customer URL or brief into a polished website using the bundled React/Vite section system.

## Workflow

1. Inspect the customer URL, brand, offer, page structure, real links, visual language, and available media.
2. Choose exactly one site-wide font mode: Classic Inter or BehindLensBlog Outfit.
3. Select existing core sections from the library first and adapt copy, links, CTAs, pricing, footer labels, and routes to the customer.
4. Generate, scrape, or select new niche-specific media for the customer project. Do not reuse another customer's assets as core output.
5. Put customer media into the generated website project and update the asset manifest before previewing.
6. Run the local build and visually verify desktop and mobile before delivery.

## Design Pipeline

Start every website task with a one-line design read: "Reading this as: <page kind> for <audience>, with a <vibe> language, leaning toward <design family>."

Choose one Taste mode before selecting sections:

- `practical`: default for local businesses, practices, coaches, trades, and service providers. Use clear conversion, real customer media, restrained motion, and the design-quality reference.
- `premium`: use for brands, studios, agencies, high-end products, and visually led services. Use the design-quality reference and consider section previews from the preview workflow.
- `cinematic`: use only when the brief explicitly wants an Awwwards, cinematic, highly creative, or scroll-driven site. Consider `gpt-taste` patterns, GSAP, and large chapter spacing, but never make this the default for normal customer sites.

When `design-taste-frontend`, `imagegen-frontend-web`, or `gpt-taste` are installed, use them as companion skills. If they are not installed, still follow the condensed rules in [references/design-quality.md](references/design-quality.md). Use [references/preview-workflow.md](references/preview-workflow.md) when visual direction is unclear or when the user asks for previews.

## Section Creation Standard

Use existing library sections by default. Create a new section only when the customer need cannot be represented well by adapting an existing section.

Core sections are protected. Automations and customer builds must not add new sections to the shared library registry automatically. New customer-only layouts are project-local custom sections by default. Treat reusable discoveries as candidate sections until a human explicitly promotes them to core.

Before creating a new section, read [references/section-creation.md](references/section-creation.md). New sections must inherit the library's spacing, rounded outer corners, font mode, responsive behavior, asset manifest rules, and content architecture. Taste rules are quality gates and art direction; they are not permission to introduce an unrelated layout system.

Section types:

- `core section`: reusable, reviewed Library component available in the shared section registry.
- `project custom section`: one-off section for one concrete customer website; stays inside that generated customer project.
- `candidate section`: project custom section that may be promoted later after manual review.

## Asset Rules

- Keep the skill core customer-neutral.
- Use `public/assets/placeholders/` only as a preview fallback when real customer media is not available yet.
- Keep customer-specific reference media under `examples/`, not in the core asset manifest.
- Replace every placeholder before final customer delivery unless the user explicitly asks for a wireframe or template preview.
- If a section expects video but only an image is available, render the image as a still fallback. Do not animate still images.

## Section Rules

- Every section must keep rounded outer corners.
- Every page must use one global font mode, not mixed per-section font overrides.
- New sections must be based on an existing section archetype or a clearly named new archetype documented through the section-creation reference.
- The `haulFooter` section must have no "View Below" spacer and exactly one static background image.
- The `haulFooter` brand, link groups, bottom links, and buttons must be renamed to the current customer and contain only real links for that site or niche.
- Prefer real customer media or freshly generated media over stock-looking generic images.

## Validation

- Run `npm run build`.
- Preview at desktop and mobile widths.
- Check that hero media, blog/BehindLens media, footer background, cards, links, and CTAs are customer-specific.
- Check the chosen Taste mode is appropriate for the customer and did not add unnecessary cinematic motion.
- If a project custom section was added, confirm it follows the section-creation contract and did not change the core section registry unless manual promotion was explicitly requested.
- Confirm no required section imports assets from an unrelated customer example.
