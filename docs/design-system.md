# Anniversary Design System

## Purpose

This system supports an original `Pastel Cinematic Love Story` experience. It is editorial and romantic without reproducing an existing brand. Components remain content-agnostic; Vietnamese demo and future personal copy enter through `src/lib/content.ts`.

## Token hierarchy

`src/styles/tokens.css` is the source of truth. Components use semantic variables rather than raw values.

### Color

- `--color-background-page`: warm page background.
- `--color-surface-primary`: primary paper surface.
- `--color-primary-pink`: primary decorative color.
- `--color-accent-pink`, `--color-accent-lavender`, `--color-accent-sky`, `--color-warm-light`: supporting accents.
- `--color-text-primary`, `--color-text-secondary`: readable foreground colors.
- `--color-focus-ring`: deliberately darker than the pastel palette for visible keyboard focus.
- `--color-border-soft`, `--color-border-strong`, `--color-overlay`: structure and modal states.

Pastels should normally appear on large surfaces or decorations. Body text and interactive labels use dark semantic text tokens.

### Spacing and shape

The spacing scale is based on quarter-rem increments and grows to larger editorial section gaps. Use `--radius-sm` for compact controls, `--radius-md` for photographs, `--radius-lg` for editorial cards, and `--radius-pill` for primary calls to action.

### Typography

- Playfair Display (`--font-display`): page, chapter, and section headings.
- Dancing Script (`--font-handwritten`): short eyebrows and handwritten accents only.
- Be Vietnam Pro (`--font-body`): Vietnamese body text and controls.

Long text must never use the handwritten font. Paragraph measure should remain near `--content-reading` (68 characters) where practical.

## Motion rules

- `--motion-duration-fast`: hover and direct feedback.
- `--motion-duration-standard`: local reveal or media state.
- `--motion-duration-chapter`: later page/chapter transitions.
- `--motion-ease-standard`: ordinary feedback.
- `--motion-ease-emphasized`: a single focal transition.

Motion must never delay readable content. No parallax is permitted. Global reduced-motion CSS collapses durations and disables smooth scrolling. Later interactive motion must also query the user's reduced-motion preference where CSS alone is insufficient.

## Component contracts

### Button

Use `primary` once for the main next-chapter action, `secondary` for ordinary alternatives, and `ghost` for low-emphasis actions such as closing a modal. Buttons and links keep a minimum 48-pixel-equivalent height and a visible global focus ring.

### ChapterHeading

They establish semantic hierarchy and controlled line length. A page must not skip heading levels solely for visual sizing.

### EditorialCard

Use tone variants to group related story material. Avoid nesting several shadowed cards; one paper layer should dominate each composition.

### PhotoFrame

Receives a typed media record, reserves its declared aspect ratio, uses responsive `next/image`, and handles loading, missing source, and failed requests. Captions are optional but alternative text is required in JSON. Placeholder SVGs are unoptimized because vector optimization adds no value.

### DecorativeTape

Purely decorative and hidden from assistive technology. It must not communicate state or replace a text label.

### Gallery lightbox

The gallery owns its focused lightbox implementation, including a programmatic label, visible close action, Escape handling, previous/next controls, and focus restoration.

### ProgressMarker

Communicates current progress with `aria-current="step"`. When interactive it is a native button; otherwise it renders as non-interactive progress information.

## Media and content rules

- Timeline and gallery share stable media IDs.
- Components never import files from `src/data/demo` directly.
- `src/lib/content.ts` is the only selected-data entry point.
- Archived demo values remain isolated in `src/data/demo/` and are never imported by production pages.
- Historical media replacement decisions are archived in `docs/archive/media-replacement-plan.md`; current maintenance follows `docs/content-import-guide.md`.

## Accessibility baseline

- Semantic elements before ARIA.
- Visible focus for every interactive control.
- Alternative text supplied from content data.
- Sufficient contrast for text and controls.
- Logical DOM order independent of editorial or masonry placement.
- Touch targets at least approximately 44 by 44 pixels.
- No interaction depends only on hover, color, or animation.
