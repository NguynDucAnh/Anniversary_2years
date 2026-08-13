# Content Import Guide

## Status

The approved real dataset is active. This document now describes how to maintain it without hardcoding personal content in React components.

Any new personal content or media still requires owner approval before it is added. Keep names, dates, stories, locations, questions, track details, letter copy, and media paths in the JSON content layer and shared media folders.

## Current content boundary

The UI reads the six production files below through `src/lib/content.ts`:

| Content | Current source | Runtime type |
| --- | --- | --- |
| Site identity and route copy | `src/data/content/site.json` | `SiteContent` |
| Timeline chapters and memories | `src/data/content/memories.json` | `MemoryContent` |
| Gallery and shared media records | `src/data/content/gallery.json` | `GalleryContent` |
| Interactive questions | `src/data/content/questions.json` | `QuestionContent` |
| Music and playlist | `src/data/content/playlist.json` | `PlaylistContent` |
| Letter and final video | `src/data/content/finale.json` | `FinaleContent` |

Media records are shared by the timeline, gallery, lightbox, and final-video poster. Keep this single-source relationship intact.

### Archived demo dataset

`src/data/demo/` is retained only as historical reference and is excluded from Vercel upload. Production code must not import it.

The active validator and `tests/content.test.mjs` enforce the real-content constraints:

1. `site.demo` remains `false`.
2. Timeline contains 10–15 memories.
3. All 25 media sources exist and cross-references resolve.
4. Questions, global audio, finale media and reduced-motion fallbacks remain valid.

## Before importing anything

- Use only content approved for publication by both people.
- Work with optimized derivatives; keep original photos and videos outside the repository.
- Remove EXIF, GPS, device, author, and location metadata.
- Check backgrounds for addresses, screens, documents, license plates, phone numbers, and notifications.
- Confirm permission for identifiable third parties.
- Confirm publication rights for every photo, audio track, poster, decoration, and video.
- Keep `NEXT_PUBLIC_NOINDEX=true` until publication is explicitly approved.
- Make a backup of the approved copy and the final media manifest outside the repository.

## 1. Replace names and nicknames

Edit `site.json`:

- `couple[0].displayName` and `couple[1].displayName`: the two approved public names or nicknames.
- `routes.opening.title`: the combined display heading, kept in sync with the two names.
- `title`: the complete browser and sharing title.
- `signatureNickname`: the approved private-facing nickname used for content administration.

Edit `finale.json`:

- `signature`: the signature actually rendered at the end of the letter.

Keep the member IDs stable unless the application has a concrete reason to use different identifiers. Search the JSON dataset after editing so the old names and nickname placeholders do not remain in route copy, image alt text, questions, or the letter.

The opening names already use the editorial display font and responsive sizing in the UI. Do not add line-break markup or styling instructions to the JSON value.

## 2. Enter the relationship start date

Store the canonical date only in `site.json` as an ISO calendar date:

```json
{
  "relationshipStartDate": "YYYY-MM-DD"
}
```

`src/lib/date-format.ts` converts this value to `DD.MM.YYYY` for display. Do not add a second manually formatted relationship date to a component or JSON copy field, and do not add a day counter or countdown.

Timeline and gallery `date` fields are currently presentation strings, not canonical date fields. Enter an approved Vietnamese display value for each event or image, such as an exact date, month and year, or another intentionally less-specific form. Use the same convention consistently and avoid publishing precision that was not approved.

## 3. Add 10–15 timeline events

Edit `memories.json`. Preserve the two chapter IDs (`1` and `2`) because the current `MemoryChapter` type accepts only those values.

Each memory must contain:

```json
{
  "id": "memory-01",
  "chapter": 1,
  "date": "Approved display date",
  "title": "Approved Vietnamese title",
  "shortDescription": "Approved story copy.",
  "location": null,
  "coverImage": "media-01",
  "images": ["media-02"],
  "featured": false,
  "questionId": null,
  "tone": "default"
}
```

Rules:

- Keep 10–15 events in chronological order.
- Use stable, unique IDs such as `memory-01` through `memory-15`.
- Assign every event to chapter `1` or `2` and keep the chapter descriptions accurate.
- `coverImage` must reference one existing gallery media ID.
- `images` may reference zero, one, or two additional media IDs.
- Use `featured: true` sparingly for major visual beats.
- Use `tone: "difficult"` only for an approved restrained section; all other events use `"default"`.
- Set `questionId` to a valid question ID or `null`.
- Do not invent missing dates, locations, dialogue, or relationship history.

The existing UI supports one-, two-, and three-image event layouts. Keep a deliberate mix so the timeline does not become visually repetitive.

## 4. Replace placeholder stories

Replace every demo `title`, `shortDescription`, chapter description, and route description with approved Vietnamese copy.

Writing guidance:

- Give each memory one clear idea and a concise title.
- Keep `shortDescription` readable as a short editorial paragraph; it is a string, not rich HTML.
- Prefer concrete but safe details over invented or overly private detail.
- Keep the difficult-period section calm, mutual, and forward-looking.
- Avoid private messages, exact quotes, names of unapproved third parties, and sensitive conflict details.
- Preserve Vietnamese diacritics and proofread punctuation.

Do not paste HTML, Markdown, or manual line-break tags into story fields.

## 5. Replace all 25 placeholder images

The target dataset should keep 25 media records in `gallery.json`, all reusable by the timeline. Retaining IDs `media-01` through `media-25` minimizes reference mistakes.

For every record:

- Copy the approved optimized image to `public/media/images/`.
- Replace `src` with `/media/images/<filename>`.
- Replace the demo `alt` with concise Vietnamese alternative text describing meaningful visual content.
- Record the file's actual intrinsic `width` and `height`.
- Set `aspectRatio` to match those dimensions, such as `4 / 5`, `3 / 2`, `16 / 9`, or `1 / 1`.
- Enter an approved display `date` or use `null`.
- Enter a safe display `location` or use `null`.
- Keep `blurDataURL` as `null` unless an optimized blur value is deliberately generated.

No production media record should retain `src: null` or a `/media/placeholders/` path. Every `coverImage` and `images` reference in `memories.json` must resolve to one of these 25 records.

Local files are preferred. If an external image service is approved later, use HTTPS and add only its exact host to `images.remotePatterns` in `next.config.ts` in the same reviewed change.

## 6. Filename conventions

Use lowercase ASCII kebab-case with no spaces or Vietnamese diacritics:

```text
2024-08-19-first-date-01.webp
2025-03-trip-da-lat-02.avif
finale-poster-01.webp
```

Recommended pattern:

```text
<date-or-year-month>-<short-event-slug>-<sequence>.<extension>
```

Additional rules:

- Use two-digit sequence numbers.
- Do not put full names, private locations, phone numbers, or internal IDs in filenames.
- Keep extensions lowercase.
- Do not reuse one filename for different image contents.
- Match filename casing exactly in JSON; production hosts can be case-sensitive.

## 7. Image dimensions and formats

Preferred delivery formats are AVIF or WebP. Use high-quality JPEG only where it offers a practical compatibility or quality advantage. Do not convert real photographs to SVG.

Recommended delivery sizes:

| Use | Recommended dimensions | Ratio |
| --- | --- | --- |
| Opening or wide feature | about 2400 × 1350 | 16:9 |
| Timeline landscape | about 1800 × 1200 | 3:2 |
| Timeline portrait | about 1440 × 1800 | 4:5 |
| Square gallery image | about 1600 × 1600 | 1:1 |
| Final video poster | about 1920 × 1080 | 16:9 |

Aim for roughly 500 KB or less per delivered image where visual quality allows. Use the actual exported dimensions in JSON, not the recommended target values. Never stretch an image to claim a different ratio.

## 8. Add travel locations safely

Locations belong in `memories.json` and the related media records in `gallery.json`.

- Use a city, region, or approved venue name only.
- Use `null` when the place is private, irrelevant, or not approved.
- Keep spelling consistent between a memory and its photos.
- Do not include home addresses, hotel room numbers, precise coordinates, routine locations, or location data inferred only from EXIF.
- Confirm whether a trip location is safe to publish before adding it to captions or alt text.

## 9. Replace interactive questions

Edit `questions.json` with three to five unscored questions. Each question needs a unique ID, a matching timeline memory, a Vietnamese prompt, and two or three choices.

```json
{
  "id": "question-01",
  "memoryId": "memory-04",
  "prompt": "Approved question",
  "choices": [
    {
      "id": "choice-a",
      "label": "Approved choice",
      "response": "Approved warm response"
    }
  ]
}
```

For each association, both directions must match:

- `questions.json`: `memoryId` points to the memory.
- `memories.json`: that memory's `questionId` points back to the question.

Questions are playful pauses, not a quiz. Do not add correct-answer fields, points, scoring, tracking, or data submission. Responses should be warm even when the visitor chooses an unexpected answer.

## 10. Update the music playlist

Edit `playlist.json`:

- `backgroundTrack.src`: one approved licensed audio source.
- `backgroundTrack.title` and `artist`: accurate public credit.
- `tracks`: two to five approved playlist entries.
- `tracks[].href`: an approved external link or `null`.

The licensed background file currently expected by the application is:

```text
public/media/audio/background-music.mp3
```

Keep only one background audio source. Preserve the global `MusicProvider`, initial volume, loop, explicit click-to-play behavior, fade-in, route persistence, toggle, and video coordination. Do not enable autoplay or mount additional audio elements.

Confirm that each track may be used in this context. A streaming link does not automatically grant permission to embed or redistribute audio.

## 11. Add the final letter and video

Edit `finale.json`:

- `openingSentence`: the short typewriter line.
- `paragraphs`: the approved letter paragraphs.
- `signature`: the rendered signature nickname.
- `finalSentence`: the closing line.
- `video.title`: an accessible, approved title.
- `video.src`: a direct playable video URL, or `null` until approved.
- `video.poster`: a complete media record for the approved local poster.
- `video.fallbackMessage`: useful Vietnamese copy for unavailable or failed playback.

Store the optimized poster under `public/media/posters/`. The current optimized final video is local because it remains within the approved repository-size target. Re-evaluate external storage only if a future video is substantially larger than 25 MB or is replaced frequently. Any remote URL must point to a browser-playable media resource, not a private dashboard or share page that requires authentication.

The runtime reads `video.src` from `finale.json`. If environment-based video configuration is desired later, implement it explicitly through `src/lib/content.ts` and keep JSON as the fallback.

The current schema has no caption-track field. If a future video contains speech, prepare captions or a transcript and approve the small type/UI extension rather than adding an unused JSON property.

Keep the existing behavior that pauses background music for video playback and resumes it afterward. Do not redesign the finale while importing content.

## 12. Verify no placeholders remain

After every content update, search the active production dataset, not the documentation or archived demo dataset:

```powershell
rg -n -i 'placeholder|đang cập nhật|sẽ được bổ sung|minh họa|Người A|Người B|Kỷ niệm [0-9]{2}|Câu hỏi minh họa|Bài hát minh họa' src/data/content
rg -n '"src"\s*:\s*null|/media/placeholders/' src/data/content
```

Review every match. A deliberate `null` may remain only where the approved product behavior truly requires an unavailable optional item; it must not conceal missing required content.

Also verify:

- Every local JSON media path exists under `public/` with matching case.
- All timeline media and question IDs resolve in both directions.
- No unused approved personal media was accidentally copied into `public/`.
- No original high-resolution file or EXIF metadata remains.
- Browser metadata, route copy, image alt text, playlist credit, and the finale are internally consistent.
- The four routes work at mobile and desktop widths with keyboard navigation.

Do not delete test coverage for cross-references, media existence, audio architecture, final-video fallback, or reduced motion.

Run:

```text
npm run lint
npm run typecheck
npm test
npm run build
```

Complete `docs/content-completeness-checklist.md` and obtain the final privacy/content sign-off before any publication step.
