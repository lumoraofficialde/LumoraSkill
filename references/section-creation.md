# Section Creation Reference

Use this reference before adding any new section-like layout to LumoraSkill. The shared core library is protected; customer automations may create project-local custom sections, but they must not promote sections into the core library automatically.

## Decision Rule

Default to the existing core section library. Create a new section only when all three are true:

1. The customer need has a clear conversion or content job.
2. No existing section can be adapted without weakening the design or misleading the content.
3. The new section can be built from the same library patterns, spacing, responsiveness, and asset rules.

If the need is mostly copy, media, order, CTA, pricing, footer, or link changes, adapt an existing section instead.

## Section Types

- `core section`: reusable, reviewed Library component in the shared `src/sections/` system and registry.
- `project custom section`: one-off section for a concrete customer website. It lives only in that generated project.
- `candidate section`: project custom section that may be promoted later if it proves useful across several customers.

## Automation Governance

Outreach and preview automations must keep the core library stable:

1. Map the approved preview to existing core sections first.
2. Configure the closest section harder before creating anything new.
3. If no core section can honestly fit, create a project-local custom section inside the customer project.
4. Do not change the shared `src/sections/registry.ts` during normal customer builds.
5. If the custom layout looks reusable, document it as a candidate section for later manual review.

## Existing Archetypes

Start from the closest archetype:

- `woodnestHero` or `hero`: first viewport, navigation, opening promise, strong media.
- `about`: editorial intro, image pair, context, short CTA.
- `method`: process, service logic, tabs, explanation, image panel.
- `metrics`: compact proof, numbers, contact facts, guarantees.
- `pricing`: offers, packages, product/service cards.
- `features`: visual bento, media-led feature storytelling.
- `behindLensBlog`: editorial/blog/resource grid with featured media.
- `cta`: final conversion block.
- `haulFooter`, `footer`, or `studioFooter`: customer-specific footer variants.

## New Section Contract

Every new section must:

- Have one clear job: conversion, proof, education, offer, trust, gallery, team, FAQ, process, or location.
- Use content data from `src/lib/content.ts` or a similarly typed content module.
- Use customer media through the asset manifest, never hard-import customer assets in the section component.
- Preserve one page font mode and the current palette/radius logic.
- Keep rounded outer corners through the global section radius.
- Include explicit desktop and mobile layouts.
- Avoid isolated theme islands that feel unrelated to the rest of the page.
- Use real links and CTAs that match the customer.
- Stay project-local by default. Do not register it in the shared `src/sections/registry.ts` unless manual core promotion was explicitly requested.
- Pass `npm run build`.

## Build Pattern

1. Name the section by its job, not by the source customer.
2. Pick the closest existing section as the spacing and quality model.
3. Define a typed content object before styling.
4. Build mobile-first, then add desktop grid/layout behavior.
5. Use `siteHref()` for internal links.
6. Use existing media helpers for image/video fallback where relevant.
7. Keep component-specific CSS scoped by a unique class prefix if Tailwind utilities are not enough.
8. For customer projects, add the section only to that project's page composition; do not export it as a new core section.

## Quality Gate

Before delivery, confirm:

- The section looks like part of the library, not a pasted foreign block.
- It does not duplicate a section that already exists.
- It does not introduce fake data, fake links, or placeholder customer names.
- It follows the selected Taste mode without forcing cinematic motion.
- It renders cleanly at desktop, tablet, and mobile widths.
- It did not mutate the core registry during an automated customer build.

## Manual Promotion Gate

Promote a project custom section into the core library only after a human review confirms all of the following:

- The section has general value for multiple future customers.
- The content contract is clean, typed, and customer-neutral.
- No customer names, copy, links, or assets remain inside the component.
- It uses the shared asset manifest and existing helpers.
- It is responsive on desktop, tablet, and mobile.
- `npm run build` passes.
- The visual quality matches the existing Library sections.

Only after this review should the section be added to `src/sections/registry.ts` and exported from `src/sections/index.ts` if needed.

## Example

If a customer needs a team section and no current section fits, create a `team` or `peopleGrid` archetype:

- Use `about` for editorial spacing and image sizing inspiration.
- Use `features` for grid rhythm if there are multiple people.
- Use real names, roles, portraits, and contact links from the customer source.
- Keep `TeamSection` project-local and add it only to that customer's page order where it supports trust or conversion.
- If several future sites need the same team pattern, document it as a candidate section and promote it only after manual review.
