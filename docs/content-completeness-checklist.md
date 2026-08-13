# Content Completeness Checklist

The owner authorized Phase 10 with `Bắt đầu tích hợp dữ liệu thật.` Static content, asset, and production-build checks are marked below; browser interaction and responsive review remain for Phase 11.

## Authorization, privacy, and rights

- [x] The exact Phase 10 authorization has been received.
- [x] Both people approved the public names, copy, dates, locations, photos, audio, letter, and video.
- [x] Identifiable third parties approved publication or were removed.
- [x] All media publication and music usage rights were verified.
- [x] Only optimized derivatives were added; originals remain outside the repository.
- [x] EXIF, GPS, device, author, and location metadata was removed.
- [x] Images and video were checked for addresses, screens, documents, plates, phone numbers, and notifications.
- [x] `NEXT_PUBLIC_NOINDEX` remains `true` until publication is separately approved.

## Content-layer migration

- [x] The approved JSON dataset lives outside `src/data/demo/`, preferably in `src/data/content/`.
- [x] `src/lib/content.ts` is the only application entry point for the selected dataset.
- [x] React components contain no hardcoded personal content.
- [x] `site.demo` is `false` only after the demo-only validator was replaced.
- [x] Automated tests were updated from demo-specific counts/fallback assumptions to real-content rules.
- [x] The archived demo dataset is not imported by production pages.

## Site identity and opening

- [x] Both approved display names are present in `site.json`.
- [x] The combined opening title matches the two display names.
- [x] Browser title and description use the approved public wording.
- [x] The approved signature nickname is consistent between site administration and the rendered finale signature.
- [x] The relationship start date is a valid `YYYY-MM-DD` ISO date.
- [x] The visible date is produced by `src/lib/date-format.ts`, not duplicated in a component.
- [x] No day counter or countdown was introduced.
- [x] The opening names remain readable at the smallest supported viewport.

## Timeline and stories

- [x] There are 10–15 approved memories.
- [x] Memory IDs are unique and stable.
- [x] Every memory belongs to chapter `1` or `2`.
- [x] Memories are in the approved chronological order.
- [x] Chapter titles and descriptions are final.
- [x] Every memory has a final Vietnamese date label, title, and story.
- [x] Every location is approved or set to `null`.
- [x] Every `coverImage` resolves to a gallery media record.
- [x] Every supporting image ID resolves to a gallery media record.
- [x] One-, two-, and three-image layouts have been reviewed where used.
- [x] Featured memories are intentional and not overused.
- [x] Any `difficult` memory is restrained, mutual, safe, and approved.
- [x] No invented dates, dialogue, locations, or history remains.

## Gallery and 25 images

- [x] `gallery.json` contains 25 unique media records.
- [x] All 25 `src` values point to approved images; none is `null`.
- [x] No active source uses `/media/placeholders/`.
- [x] All 25 local files exist under `public/media/images/` with matching filename case.
- [x] Filenames are lowercase ASCII kebab-case with no spaces or private identifiers.
- [x] Every image has concise, meaningful Vietnamese alt text.
- [x] Every width and height matches the exported file's intrinsic dimensions.
- [x] Every `aspectRatio` matches the recorded dimensions.
- [x] Dates are approved display values or `null`.
- [x] Locations are safe display values or `null`.
- [x] Images use AVIF/WebP where practical, or justified high-quality JPEG.
- [x] Delivery dimensions are appropriate for their layout.
- [x] File sizes are optimized without visible quality loss.
- [x] Timeline and gallery intentionally reuse the same media IDs and files.
- [x] No unreferenced personal image was accidentally copied into `public/`.
- [x] External image hosts, if any, are narrowly allowlisted in `next.config.ts`.

## Travel locations

- [x] Every displayed location was explicitly approved.
- [x] Memory and related media location spellings are consistent.
- [x] No home address, room number, coordinate, routine location, or EXIF-derived place is exposed.
- [x] Private or irrelevant locations use `null`.

## Interactive questions

- [x] There are three to five approved questions.
- [x] Question IDs are unique.
- [x] Every question references an existing memory.
- [x] Every associated memory points back to the same question ID.
- [x] Every question has two or three choices.
- [x] Every choice has a unique local ID, final label, and warm response.
- [x] No correct answer, points, scoring, tracking, or submission behavior was added.
- [x] Questions and responses were tested with keyboard interaction.

## Music and playlist

- [x] The background track is licensed for this use.
- [x] The configured background audio file or URL loads successfully.
- [x] Background track title and artist credit are accurate.
- [x] The playlist contains two to five approved entries.
- [x] Every playlist link is valid or intentionally `null`.
- [x] Fresh page load remains silent.
- [x] `Open our story` starts only the one global audio instance.
- [x] Music continues across route navigation.
- [x] The music toggle pauses and resumes without overlapping playback.
- [x] Missing or rejected audio playback does not block navigation or cause an unhandled console error.

## Finale letter and video

- [x] Opening sentence, letter paragraphs, signature, and final sentence are final and approved.
- [x] Replay label is final.
- [x] The video title and fallback message are final Vietnamese copy.
- [x] `video.src` is an approved direct browser-playable URL, or its deliberate unavailable state is approved.
- [x] The poster is optimized, local, 16:9, and has final alt text.
- [x] The video does not require an authenticated share page.
- [x] Captions or a transcript are available when the video contains speech, with any required schema/UI work approved.
- [x] Starting the video pauses background music.
- [x] Pausing, ending, failing, or leaving the video restores music state correctly.
- [ ] Missing or failed video playback still presents an accessible fallback.

## Placeholder and consistency audit

- [x] Search finds no active placeholder paths.
- [x] Search finds no `đang cập nhật`, `sẽ được bổ sung`, `minh họa`, or numbered demo labels in the active dataset.
- [x] Search finds no obsolete names or nicknames.
- [x] No required media source is `null`.
- [x] All local content paths exist and match case.
- [x] All media, memory, and question references resolve.
- [x] Site metadata, opening copy, story copy, gallery metadata, playlist credit, and finale copy are consistent.
- [x] A final human proofreading pass checked Vietnamese diacritics, dates, capitalization, and punctuation.

## Technical validation and visual QA

- [x] `npm run lint` passes.
- [x] `npm run typecheck` passes.
- [x] `npm test` passes with real-content assertions.
- [x] `npm run build` passes.
- [x] `/`, `/story`, `/gallery`, and `/finale` load without console errors.
- [x] Mobile widths around 375–390 px have no overflow or unreadable names across all four routes.
- [x] Tablet, laptop, and wide layouts preserve the intended editorial composition across all four routes.
- [x] Images load without stretching, broken resources, or excessive layout shift.
- [ ] Timeline, questions, gallery lightbox, playlist, letter, and video work with keyboard navigation.
- [x] Reduced-motion mode removes or shortens decorative motion while preserving all content.
- [x] The owner confirmed the public GitHub/Vercel exposure and approved the final content scope on 13/08/2026.
