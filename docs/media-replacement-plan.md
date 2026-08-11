# Media Replacement Plan

## Purpose

The UI must be complete before personal media exists. Demo media will therefore use small local abstract SVGs with pastel gradients, neutral shapes, realistic aspect ratios, and visible placeholder labels. They will not depict or imply a fictional couple.

## Directory contract

```text
public/media/
├── placeholders/
├── images/
├── posters/
├── decorations/
└── audio/
```

- `placeholders/`: hero, portrait, landscape, square, video-poster, and missing-image SVGs.
- `images/`: approved optimized personal photographs added only during Phase 10.
- `posters/`: approved local poster frames for externally hosted video.
- `decorations/`: original lightweight non-personal assets when CSS is insufficient.
- `audio/`: only legally usable repository-appropriate audio; otherwise the UI shows an unavailable state.

## Demo assets

Phase 2 will create lightweight files such as:

```text
placeholder-hero.svg              16:9
placeholder-portrait-01.svg       4:5
placeholder-landscape-01.svg      3:2
placeholder-square-01.svg         1:1
placeholder-video-poster.svg      16:9
placeholder-missing-image.svg     neutral error state
```

The 25 demo records may reuse these binaries. Separate records exercise order, captions, layout ratios, loading, and lightbox behavior without bloating the repository.

## Media model

Every media record supports:

```ts
type MediaRecord = {
  id: string;
  src: string | null;
  alt: string;
  width: number;
  height: number;
  aspectRatio: string;
  date: string | null;
  location: string | null;
  blurDataURL: string | null;
};
```

`src: null` explicitly selects the missing-media state. Runtime loading and failure state belongs to the shared media component, not JSON.

## Data boundary

```text
src/data/demo/*.json
        ↓
src/lib/content.ts
        ↓ typed content
pages and components
        ↓ media records
PhotoFrame / GalleryItem / FinalVideo
```

Components never import demo JSON directly. Real content can later replace the selected dataset without page or layout changes.

## Supported sources

### Local images

- Store optimized files under `public/media/images/`.
- Reference them as `/media/images/<filename>`.
- Prefer AVIF/WebP; keep originals outside the repository.

### Local posters

- Store under `public/media/posters/`.
- Match the final video ratio, normally 16:9.

### External optimized images

- Permit HTTPS sources in the type.
- Add only approved exact hosts to Next.js `images.remotePatterns`.
- Keep intrinsic dimensions and Vietnamese alternative text in JSON.

### External video

- Use an approved public playback URL from content JSON or a documented public environment variable.
- Do not configure Cloudinary credentials before real media exists.
- Do not commit large video files.
- Render a complete accessible fallback when the URL is missing or invalid.

## Shared component behavior

- Reserve layout space from width, height, and aspect ratio.
- Use `next/image` with responsive `sizes` for valid images.
- Prioritize only the true opening hero; lazy-load below-fold gallery media.
- Show a neutral loading surface and a readable failed-image fallback.
- Handle incorrect aspect ratios with deliberate `object-fit`, never stretching.
- Keep meaningful images in semantic markup with alternative text rather than CSS backgrounds.
- Preserve stable IDs so timeline, gallery, and lightbox share the same record and file.

## Replacement workflow

1. Create approved optimized derivatives outside the project.
2. Copy photographs to `public/media/images/` and the video poster to `public/media/posters/`.
3. Update the approved content dataset through `src/lib/content.ts`.
4. Replace each record's source, Vietnamese alt text, intrinsic dimensions, ratio, date, safe location, and optional blur placeholder.
5. Keep media IDs stable and reuse them between timeline and gallery.
6. Configure an exact external host only if an approved URL requires it.
7. Search for demo labels and placeholder paths.
8. Run resource, responsive, keyboard, lint, typecheck, test, and production-build checks.

## Recommended delivery sizes

- Hero: about 2400×1350.
- Timeline landscape: about 1800×1200.
- Timeline portrait: about 1440×1800.
- Square: about 1600×1600.
- Video poster: about 1920×1080.

Prefer optimized files below roughly 500 KB where visual quality allows. These are delivery recommendations; JSON records must contain actual intrinsic dimensions.

## Privacy and rights gate

- Remove EXIF, GPS, device, author, and location metadata.
- Check backgrounds for addresses, screens, documents, plates, and notifications.
- Obtain permission for identifiable third parties.
- Verify publication rights for photographs, audio, video, posters, and decorations.
- Exclude private chats and original high-resolution files.
- Ensure filenames do not reveal private locations or identifiers.

## Completion checks

- No `placeholder-` path remains in the production dataset.
- No `Người A`, `Người B`, `đang cập nhật`, or demo memory label remains.
- Every meaningful image has Vietnamese alternative text.
- Every referenced local file exists with matching case.
- Remote hosts are narrowly configured.
- No resource fails at approximately 375, 768, 1024, or 1440 pixels.
- Timeline and gallery intentionally reuse IDs and files.
- Unique personal photographs remain below 30.
- Missing final video still degrades gracefully.
