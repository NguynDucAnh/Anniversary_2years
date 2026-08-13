# Cá & Hói — Our Love Story

A private-by-intent, public-source anniversary website built as a cinematic editorial story. The experience contains an opening scene, a two-chapter timeline, a masonry gallery, persistent opt-in music, interactive questions, a love letter, and a final video.

## Important privacy note

This repository contains approved personal photographs, relationship copy, licensed background audio, and a personal video. A public GitHub repository or public Vercel URL makes those files downloadable by anyone who can access the URL.

`NEXT_PUBLIC_NOINDEX=true` asks search engines not to index the site; it is not authentication and does not make the site private. Review the repository visibility and every file under `public/media/` before pushing or deploying.

The personal media in this repository is not provided for reuse or redistribution.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4 and CSS Modules
- JSON content layer
- Native browser audio and video APIs

No third-party animation, gallery, audio-player, database, or authentication dependency is required.

## Routes

| Route | Experience |
| --- | --- |
| `/` | Opening and explicit music opt-in |
| `/story` | Two-chapter vertical timeline and questions |
| `/gallery` | Masonry gallery and keyboard-accessible lightbox |
| `/finale` | Love letter and final video |

## Local setup

Requirements:

- Node.js 20 or newer
- npm 10 or newer

Install from the lockfile and start development:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production verification:

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run start
```

## Environment variables

Copy `.env.example` to `.env.local` when local overrides are needed:

```text
NEXT_PUBLIC_NOINDEX=true
```

| Variable | Default behavior | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_NOINDEX` | Any value other than `false` produces `noindex, nofollow` | Controls the page robots metadata at build time |

Keep the value `true` for previews and personal review deployments. Set it to `false` only after explicit publication approval, then rebuild or redeploy.

## Editing content

Production content lives in `src/data/content/`:

| File | Content |
| --- | --- |
| `site.json` | Couple identity, relationship date, opening and route copy |
| `memories.json` | Chapters and 10–15 timeline memories |
| `gallery.json` | Shared media records and Vietnamese alt text |
| `questions.json` | Non-scored interactive questions |
| `playlist.json` | Background track configuration and playlist entries |
| `finale.json` | Letter, signature, final sentence, poster and video |

All application pages read through `src/lib/content.ts`. Do not place personal copy directly in React components. The archived `src/data/demo/` directory is reference data and is not imported by production pages.

See `docs/content-import-guide.md` and `docs/content-completeness-checklist.md` before changing the real dataset.

## Media conventions

Use only optimized derivatives in the repository; keep original private files elsewhere.

```text
public/media/images/       Optimized timeline and gallery images
public/media/audio/        Licensed background audio
public/media/posters/      Optimized video poster
public/media/video/        Final browser-playable video
```

Conventions:

- Use lowercase ASCII kebab-case filenames.
- Prefer WebP or AVIF for photographs.
- Record exact intrinsic width, height, aspect ratio, and Vietnamese alt text in `gallery.json`.
- Remove EXIF, GPS, author, device, and other private metadata.
- Check frames for addresses, screens, documents, plates, notifications, and unrelated people.
- Keep each GitHub file below 100 MB. Re-encode or move larger videos to a configurable media service.
- Preserve media IDs when replacing a file already referenced by the timeline.

## GitHub repository

The configured remote repository is:

`https://github.com/NguynDucAnh/Anniversary_2years`

The local `main` branch tracks `origin/main`. Before every push, review `git status`, the complete diff, repository visibility, and whether every personal media file may be published. Use normal non-force Git workflows; never rewrite shared history to perform routine updates.

The storage and privacy audit is documented in `docs/media-storage-audit.md`.

## Vercel setup

No `vercel.json` override is required. Vercel can detect the Next.js project and use the existing package scripts.

The project is already connected to Vercel through GitHub. For future deployments, keep these settings:

1. Framework Preset: `Next.js`.
2. Root Directory: repository root.
3. Install Command: `npm install` or Vercel default.
4. Build Command: `npm run build`; leave Output Directory on the Next.js default.
5. Keep `NEXT_PUBLIC_NOINDEX=true` in Preview and Production unless indexing is explicitly approved.
6. Review repository visibility, deployment access, and the final media list before deploying a new revision.

Git-based deployments create a preview for branch/PR changes and update production from the configured production branch, normally `main`.

## Quality and QA

Final QA documentation:

- `docs/qa-report-final.md`
- `docs/content-completeness-checklist.md`

Latest local validation:

```text
npm ci             PASS
npm run lint       PASS
npm run typecheck  PASS
npm test           PASS — 9/9
npm run build      PASS
```

Responsive checks at the remaining target viewports, a keyboard-only question pass, and an operating-system reduced-motion pass are documented as pre-deployment manual checks in the final QA report.

## Repository safety

- `.env*` is ignored except `.env.example`.
- `.next/`, `node_modules/`, build output, Vercel state, logs, and TypeScript build caches are ignored.
- Never commit credentials, service tokens, unapproved original media, or private environment files.
- Keep `NEXT_PUBLIC_NOINDEX=true` until publication is approved.
