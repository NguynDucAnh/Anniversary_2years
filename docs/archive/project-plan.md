# Project Plan

## Phase 0 audit snapshot

- Audit date: 2026-08-09 (Asia/Saigon).
- Workspace: `C:\Users\user\Desktop\Anni`.
- Starting state: only the Phase 0 `docs/` directory exists; there is no application scaffold.
- Git: not initialized; branch and working-tree status are not applicable.
- Instructions: no `AGENTS.md` or other repository-local agent instructions exist.
- Framework, package manager, and dependencies: none detected.
- Target: a new local project named `our-two-years`, created directly in the current workspace.
- Remote repository: intentionally deferred until the website passes final QA.

Phase 1 may scaffold directly into the current directory after explicit approval. Local Git initialization is allowed only after the foundation works. No remote, commit, push, deployment, or real personal data is authorized during UI-building phases.

## Architecture

The application will use Next.js App Router, TypeScript, Tailwind CSS, `next/image`, JSON content, and Motion for React if the confirmed stable versions are compatible. npm is the default because no lockfile establishes another package manager.

Routes are `/`, `/story`, `/gallery`, and `/finale`. A root client provider owns cross-route music state. Pages receive typed content only through `src/lib/content.ts`; components never import demo or personal values directly. Large video remains external and configurable, with a complete missing-video fallback.

Until real content arrives, every route and interaction uses clearly marked neutral demonstration content. The demo must exercise 12 memories across two chapters, 25 image records, one/two/three-image layouts, a travel layout, a restrained difficult-period layout, three questions, a playlist example, a letter placeholder, and a missing-video state.

## Phase and file map

### Phase 1 — Local project foundation

- `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`
- `src/app/layout.tsx`, `globals.css`, `page.tsx`, `story/page.tsx`, `gallery/page.tsx`, `finale/page.tsx`
- `src/styles/tokens.css`, `src/components/providers/AppProviders.tsx`
- `.env.example`, `.gitignore`
- `public/media/{placeholders,images,posters,decorations,audio}/`

All four routes render placeholders; fonts, metadata, tokens, lint, typecheck, and production build work.

### Phase 2 — Design system and demo data

- `src/types/site.ts`, `memory.ts`, `gallery.ts`, `playlist.ts`, `question.ts`, `finale.ts`
- `src/data/demo/site.json`, `memories.json`, `gallery.json`, `playlist.json`, `questions.json`, `finale.json`
- `src/lib/content.ts`, `src/lib/media.ts`
- `src/components/ui/Button.tsx`, `SectionHeading.tsx`, `EditorialCard.tsx`, `PhotoFrame.tsx`, `DecorativeTape.tsx`, `ChapterHeading.tsx`, `Modal.tsx`, `ProgressMarker.tsx`, `MediaFallback.tsx`
- `public/media/placeholders/placeholder-hero.svg`, portrait, landscape, square, video-poster, and missing-image SVGs
- `docs/design-system.md`

### Phase 3 — Opening

- `src/components/opening/OpeningExperience.tsx`, `AmbientDecorations.tsx`, `OpeningCopy.tsx`, `StartStoryButton.tsx`
- `src/app/page.tsx`
- Initial interaction contract for `src/components/music/MusicProvider.tsx`

### Phase 4 — Timeline

- `src/components/story/StoryTimeline.tsx`, `StoryChapter.tsx`, `MemoryCard.tsx`, `MemoryImages.tsx`, `TimelineProgress.tsx`, `InteractiveQuestion.tsx`, `DifficultMoment.tsx`
- `src/hooks/useTimelineProgress.ts`, `useReducedMotion.ts`
- `src/app/story/page.tsx`

### Phase 5 — Gallery

- `src/components/gallery/MasonryGallery.tsx`, `GalleryItem.tsx`, `PhotoLightbox.tsx`, `GalleryEmptyState.tsx`
- `src/hooks/useLightbox.ts`
- `src/app/gallery/page.tsx`

### Phase 6 — Music and interaction polish

- `src/components/music/MusicProvider.tsx`, `MusicControl.tsx`, `Playlist.tsx`
- `src/components/ui/PageTransition.tsx`, `HeartCursor.tsx`
- `src/hooks/usePersistentAudio.ts`, `usePointerCapability.ts`
- `src/app/template.tsx`

### Phase 7 — Finale

- `src/components/finale/LoveLetter.tsx`, `TypewriterIntro.tsx`, `FinalVideo.tsx`, `EndingMessage.tsx`
- `src/app/finale/page.tsx`

### Phase 8 — Complete demo QA

- Full route, responsive, keyboard, reduced-motion, media-fallback, audio-fallback, and missing-video validation.
- `docs/archive/qa-report-demo.md`
- Lint, typecheck, tests, `npm ci`, and production build.

### Phase 9 — Content handoff

- `docs/content-import-guide.md`
- Content-completeness checklist for names, dates, 10–15 events, stories, 25 image replacements, filenames, dimensions, locations, questions, playlist, video, and placeholder removal.

### Phase 10 — Real data integration

Begins only after the user's exact authorization. Approved JSON and optimized files replace demo inputs through the content layer. Keep 10–15 events and fewer than 30 unique photographs.

### Phase 11 — Final QA

- `docs/qa-report-final.md`
- Repeat route, resource, audio, chronology, responsive, privacy, lint, typecheck, tests, `npm ci`, and production-build checks.

### Phase 12 — GitHub and Vercel preparation

- `README.md`, `.gitignore`, `.env.example`, and optional narrowly justified `vercel.json`.
- Prepare instructions, but do not create a remote, commit, push, or deploy without explicit approval.

## Validation strategy

Before every phase, inspect Git when available, the current directory, repository instructions, and user changes. Each implementation phase ends with the narrowest relevant checks plus lint, typecheck, and build. Target visual widths are approximately 375, 768, 1024, and 1440 pixels.

Core interaction checks include visible focus, logical reading order, Escape-to-close lightbox, previous/next keys, non-scored questions, music opt-in, one audio instance across route changes, video/music mutual exclusion, reduced motion, and no horizontal overflow.

## Risks and mitigations

1. **No personal data yet:** use conspicuous neutral demo JSON; never invent realistic history.
2. **Media performance:** reuse media IDs, cap photographs below 30, reserve intrinsic space, lazy-load below the fold, and keep video external.
3. **Audio duplication:** mount one provider above routes; playback begins only after user interaction.
4. **Animation overload:** use a small motion-token vocabulary, never gate reading, and respect reduced motion.
5. **Pastel contrast:** reserve pastel colors for surfaces and decoration; validate dark text and focus/control contrast.
6. **Masonry reading order:** preserve logical DOM order independent of columns.
7. **Public-repository privacy:** remove metadata and private originals; review tracked resources before GitHub preparation.
8. **Dependency drift:** choose stable compatible versions in Phase 1, explain production additions, synchronize the npm lockfile, and verify `npm ci`.

## Phase 0 exit

The workspace, architecture, research basis, demo-content strategy, media replacement path, concrete files, risks, and future inputs are documented. No application UI has been scaffolded. Phase 1 requires explicit approval only; it does not require a GitHub URL or real relationship data.
