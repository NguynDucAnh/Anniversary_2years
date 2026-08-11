# Design Research

## Research method and catalog interpretation

The reference catalog is [Awesome Design Systems](https://github.com/alexpate/awesome-design-systems). Its README defines a design system as documentation of principles and best practices that may extend beyond components into areas such as voice and tone. Its table tags indicate whether a reference includes **Components**, **Voice & Tone**, **Designers Kit**, and **Source code**. The catalog also warns that open source visibility does not automatically grant permission to reuse a project; licenses must be checked before copying.

Four references were selected—below the limit of five—because together they cover editorial reading, responsive accessibility, galleries, tokens, and motion. They are research references only. No package, source code, visual identity, or asset will be copied into this project.

## 1. BBC Global Experience Language (GEL)

Catalog relevance: Components, Voice & Tone, and Designers Kit are tagged. Official guidance: [GEL technical documentation](https://bbc.github.io/gel/) and [Typography](https://bbc.github.io/gel/foundations/typography/).

Why selected: GEL is unusually strong for content-led, editorial interfaces and framework-agnostic accessibility guidance.

Lessons adopted:

- Preserve semantic document hierarchy even when the visual timeline alternates left and right.
- Use relative typography units, allow browser zoom, and target readable body line lengths near 60–70 characters.
- Avoid justified body copy and all-caps paragraphs; use the handwritten face only for short accents.
- Keep text away from visually complex photographs unless a reliable contrast surface is present.
- Provide explicit focus styles, 44-by-44-pixel-equivalent touch targets, and reduced-motion behavior.
- Treat SPA route changes like page loads by restoring focus and announcing meaningful page context.

Original application: a calm editorial type scale, semantic chapter headings, narrow story measures, and visible focus rings expressed in the project's own pastel tokens and fonts.

## 2. Pinterest Gestalt

Catalog relevance: Components are tagged. Official project: [Pinterest Gestalt repository](https://github.com/pinterest/gestalt) and [Gestalt design tokens package documentation](https://www.npmjs.com/package/gestalt-design-tokens).

Why selected: Pinterest is a directly relevant reference for image-dense discovery and variable-height gallery layouts. Gestalt also demonstrates a cross-platform token model rather than isolated component styling.

Lessons adopted:

- A masonry surface needs consistent gaps, stable image aspect information, responsive columns, and progressive loading.
- Visual density must not obscure the interactive target, caption, or focus state of an image.
- Tokenize spacing, typography, color, elevation, and component states so gallery and timeline frames feel related.
- Keep the gallery's source/DOM sequence logical even when the rendered columns create a different visual rhythm.
- Treat the full-screen viewer as an accessible dialog with close, previous, next, focus management, and Escape behavior.

Original application: a lightweight CSS-based masonry layout sized for fewer than 30 images, using this project's white frames, soft radii, Vietnamese metadata, and cinematic lightbox. Gestalt itself will not be installed.

## 3. Adobe Spectrum

Catalog relevance: Components, Voice & Tone, and Designers Kit are tagged. Official guidance: [Spectrum design tokens](https://spectrum.adobe.com/page/design-tokens/).

Why selected: Spectrum documents a mature separation among global, alias/semantic, and component-specific tokens.

Lessons adopted:

- Represent design decisions as named data instead of scattering raw values.
- Prefer semantic aliases such as `--color-text-primary` or `--color-surface-soft` over direct palette names at component call sites.
- Keep the token set focused; only add component tokens where the component truly needs a stable contract.
- Use predictable, human-readable naming shared by design and engineering.
- Include color, spacing, type, radii, shadow, duration, and easing in the token model.

Original application: the approved colors become a small foundational palette; components consume semantic aliases. This enables contrast adjustments without rewriting every component and avoids reproducing Spectrum's look.

## 4. Material Design motion guidance

Catalog relevance: Components, Voice & Tone, and Designers Kit are tagged for Google Material Design. Official guidance: [Material motion](https://m1.material.io/motion/material-motion.html).

Why selected: The project calls for a cinematic experience, but motion must clarify continuity rather than delay reading.

Lessons adopted:

- Motion should guide focus, establish relationship between views, and confirm user action.
- Keep transitions quick, clear, cohesive, and anchored to a small number of focal elements.
- Avoid long cascades or excessive stagger that makes the user wait.
- Create a consistent duration and easing vocabulary rather than one-off animations.
- Let user actions initiate consequential motion, particularly the opening transition and lightbox.

Original application: short fades and gentle transform changes connect chapters; timeline reveals never gate content; the final-video transition darkens one focal surface. Reduced motion removes nonessential transforms and typewriter waiting.

## Synthesis: original anniversary design system

The project will combine lessons, not brand aesthetics:

- **Editorial foundation:** semantic chapters, restrained line length, responsive reading rhythm.
- **Media behavior:** stable framed images, logical source order, lazy loading, accessible lightbox controls.
- **Token architecture:** foundation values feed semantic aliases, which feed a small number of component contracts.
- **Motion grammar:** three broad speeds (quick feedback, standard reveal, chapter transition), shared easing curves, no parallax, and a reduced-motion path.
- **Tone:** intimate and concise Vietnamese copy, avoiding generic Valentine slogans and excessive heart decoration.

## Licensing boundary

The catalog repository itself uses the Unlicense, while linked systems have their own licenses and terms. Researching public documentation does not authorize copying branded assets or implementation code. Before any future reuse, the specific source license must be checked. The current plan requires no copied source, assets, package dependency, or submodule.
