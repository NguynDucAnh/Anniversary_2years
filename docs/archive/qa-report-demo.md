# Demo UI QA Report

Date: 2026-08-10  
Project: `our-two-years`  
Scope: Phase 8 — complete UI and technical QA using the current mixed real/demo content layer

## Executive summary

The four-route experience is functional in the production build at laptop and mobile widths. Core navigation, persistent background music, timeline progress, interactive questions, masonry gallery, lightbox keyboard controls, playlist, love-letter reveal, missing media, and missing final-video fallback all passed the checks described below.

One functional issue was found during E2E testing: the gallery lightbox depended on the browser's native `<dialog>` cancel event, so Escape did not close consistently. An explicit Escape handler was added and retested successfully, including focus restoration to the originating gallery card.

## Test environment

- Next.js `16.3.0`, React `19.2.8`, TypeScript `5.9.3`.
- Windows local production server started from the optimized Next.js build.
- Codex in-app Chromium browser.
- Laptop viewport: `1280 × 720`.
- Mobile viewport: `390 × 844` (`375px` document client width with scrollbar).
- Package installation recreated from `package-lock.json` using `npm ci`.

## Results matrix

| Area | Result | Evidence |
| --- | --- | --- |
| All routes | Pass | `/`, `/story`, `/gallery`, and `/finale` returned and rendered successfully. |
| Laptop layout | Pass | Opening, timeline, gallery, and finale were inspected at `1280 × 720`; no horizontal overflow was detected. |
| Mobile layout | Pass | All routes were inspected at `390 × 844`; no horizontal overflow was detected. |
| Timeline progress | Pass | 12 progress markers rendered; selecting marker `04` scrolled to memory 04 and updated `aria-current`. |
| Interactive questions | Pass | A response choice updated `aria-pressed` and displayed the corresponding warm response without scoring. |
| Gallery masonry | Pass | 25 JSON-driven cards rendered; desktop masonry and single-column `390px` layout were confirmed. |
| Gallery lightbox | Pass after fix | Arrow Right advanced to `02 / 25`, Arrow Left returned, Escape closed, and focus returned to the source card. |
| Keyboard navigation | Pass | Native controls were focusable; lightbox arrows/Escape and playlist Escape were verified; both overlays restored focus. |
| Reduced motion | Pass — conditional paths | Every motion surface contains a reduced-motion media query. Finale shows the complete letter and hides the typewriter-only layer under reduced motion. Automated assertions cover these fallbacks. |
| Placeholder media | Pass | Responsive SVG placeholders rendered with correct portrait, landscape, square, and hero proportions. |
| Missing media | Pass | `media-15` intentionally has a null source in the demo dataset and rendered the accessible missing-image fallback. |
| Missing final video | Pass | No `<video>` is mounted for the null URL; the poster and accessible fallback message are shown. |
| Background audio | Pass | Fresh load remained paused; opening interaction started playback; pause/resume controls worked; one audio instance continued from `/story` to `/gallery`. |
| Audio unavailable | Pass — code path | Missing/null track and media error branches disable the control and expose the unavailable label. Static tests protect the branch while the supplied licensed audio remains available. |
| Console | Pass | No browser warnings or errors were captured during the tested journey. |

## Route details

### Opening `/`

- Correct title and `Cá & Hói` heading rendered.
- Exactly one audio element was present.
- `autoplay` was false and the audio was paused on fresh load.
- Clicking `Open our story` started audio after explicit interaction and navigated to `/story`.
- Desktop and mobile layouts had zero horizontal overflow.
- At `390px`, the music dock collapsed to icon-only controls without covering the primary action.

### Story `/story`

- Rendered 12 memory articles, 24 visible photo figures, two chapters, and three interactive questions.
- Desktop progress rail rendered 12 markers and tracked the selected memory.
- The mobile rail was hidden and the timeline used a single content column beside the timeline axis.
- One-, two-, and three-image configurations remain represented in the JSON-driven timeline.
- The difficult-period memory retains its restrained, image-free presentation.
- Background audio remained a single playing instance after route navigation.

### Gallery `/gallery`

- Rendered all 25 media records without introducing a second image-loading component.
- Timeline-to-gallery navigation preserved the same audio instance; playback time advanced across the route change.
- The intentional missing source rendered `Hình ảnh đang được cập nhật` with an accessible image role.
- Lightbox opened with focus on the close button, exposed date/location metadata, wrapped previous/next navigation, and restored focus on close.
- The explicit Escape handler fixed the cancel inconsistency discovered during QA.
- At `390px`, masonry resolved to one column and the missing-image card remained fully visible.

### Finale `/finale`

- Opening sentence used the typewriter layer; remaining paragraphs became fully visible in under three seconds.
- Signature, final sentence, and replay label were read from JSON.
- The configured video URL is null, so zero video elements were mounted and the poster fallback rendered instead.
- On mobile, the poster fallback used a `4 / 5` aspect ratio and the letter remained readable.
- Replay points to `/`.
- Video/audio coordination is guarded so background music cannot be restarted while a real final video is active; pause, end, error, and unmount release the music state correctly.

## Automated validation

The clean environment and all project validation commands passed:

```text
npm ci --no-audit --no-fund   PASS
npm run lint                  PASS
npm run typecheck             PASS
npm test                      PASS (7/7)
npm run build                 PASS
```

The production build statically prerendered `/`, `/story`, `/gallery`, and `/finale`.

## Phase 8 changes

- Added a dependency-free Node test suite for content, media, audio architecture, finale fallback, and reduced-motion safeguards.
- Added the `npm test` script.
- Regenerated `package-lock.json` through npm to repair an invalid Windows optional-peer entry; a subsequent clean install succeeded.
- Added one intentional null-source demo media record to exercise the missing-image UI.
- Added an explicit Escape handler to the gallery lightbox.

## Known limitations

- Story narratives, gallery media, playlist metadata, finale letter, signature, and final video remain demonstration placeholders. The supplied couple identity, canonical start date, and licensed background track are real values from earlier phases.
- The connected browser did not expose media-feature or network-failure emulation. Reduced-motion and audio-unavailable behavior were therefore verified through protected code paths and automated source assertions rather than a toggled browser profile.
- No real final video or caption track is available yet; only the designed fallback can be tested.
- Lighthouse and deployment checks are outside Phase 8 scope.

## Conclusion

The demo UI is complete and functional for the current phase. No Phase 9 content-handoff work has been started.
