"use client";

import { useEffect, useRef, useState } from "react";
import { useMusic } from "@/components/music/MusicProvider";
import { ButtonLink } from "@/components/ui/Button";
import { ResponsiveMedia } from "@/components/ui/ResponsiveMedia";
import type { FinaleContent, RouteCopy } from "@/types";
import styles from "./FinaleExperience.module.css";

type FinaleExperienceProps = {
  content: FinaleContent;
  pageCopy: RouteCopy;
};

export function FinaleExperience({
  content,
  pageCopy,
}: FinaleExperienceProps) {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <span className={styles.heroGlow} aria-hidden="true" />
        <span className={styles.heroStarOne} aria-hidden="true">
          ✦
        </span>
        <span className={styles.heroStarTwo} aria-hidden="true">
          ❀
        </span>
        <p className={styles.eyebrow}>{pageCopy.eyebrow}</p>
        <h1>{pageCopy.title}</h1>
        <p className={styles.heroDescription}>{pageCopy.description}</p>
        <a className={styles.scrollCue} href="#love-letter">
          <span aria-hidden="true">↓</span>
          Mở lá thư nhỏ
        </a>
      </header>

      <LoveLetter content={content} />

      <section className={styles.videoSection} aria-labelledby="final-video-title">
        <div className={styles.videoIntro}>
          <p className={styles.videoEyebrow}>One last memory</p>
          <h2
            id="final-video-title"
            className={content.video.showTitle ? undefined : styles.screenReaderOnly}
          >
            {content.video.title}
          </h2>
        </div>

        <FinalVideo video={content.video} />
      </section>

      <footer className={styles.finalMoment}>
        <span className={styles.finalMark} aria-hidden="true">
          ✦
        </span>
        <p>{content.finalSentence}</p>
        <ButtonLink href="/" className={styles.replayButton}>
          <span>{content.replayLabel}</span>
          <span aria-hidden="true">↺</span>
        </ButtonLink>
      </footer>
    </main>
  );
}

function LoveLetter({ content }: { content: FinaleContent }) {
  const [typedLength, setTypedLength] = useState(0);
  const [visibleParagraphs, setVisibleParagraphs] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let characterIndex = 0;
    const paragraphTimers: ReturnType<typeof setTimeout>[] = [];
    const typeTimer = setInterval(() => {
      characterIndex += 1;
      setTypedLength(characterIndex);

      if (characterIndex >= content.openingSentence.length) {
        clearInterval(typeTimer);

        content.paragraphs.forEach((_, index) => {
          const timer = setTimeout(
            () => setVisibleParagraphs(index + 1),
            220 + index * 420,
          );
          paragraphTimers.push(timer);
        });
      }
    }, 38);

    return () => {
      clearInterval(typeTimer);
      paragraphTimers.forEach(clearTimeout);
    };
  }, [content.openingSentence, content.paragraphs]);

  const visibleOpening = content.openingSentence.slice(0, typedLength);

  return (
    <section id="love-letter" className={styles.letterSection}>
      <article className={styles.letterPaper}>
        <span className={styles.tape} aria-hidden="true" />
        <div className={styles.letterTopline}>
          <span>A little letter</span>
          <span aria-hidden="true">For us · always</span>
        </div>

        <div className={styles.letterContent}>
          <p className={styles.letterLabel}>Gửi đến người sẽ đọc lá thư này,</p>
          <h2 className={styles.openingSentence}>
            <span className={styles.screenReaderOnly}>
              {content.openingSentence}
            </span>
            <span className={styles.animatedOpening} aria-hidden="true">
              {visibleOpening}
              {typedLength < content.openingSentence.length ? (
                <span className={styles.typeCursor} />
              ) : null}
            </span>
            <span className={styles.reducedMotionOpening} aria-hidden="true">
              {content.openingSentence}
            </span>
          </h2>

          <div className={styles.letterBody}>
            {content.paragraphs.map((paragraph, index) => (
              <p
                key={`${index}-${paragraph}`}
                className={styles.paragraph}
                data-visible={index < visibleParagraphs ? "true" : "false"}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className={styles.signature}>
            <span>Thương,</span>
            <strong>{content.signature}</strong>
          </div>
        </div>
      </article>
    </section>
  );
}

function FinalVideo({ video }: { video: FinaleContent["video"] }) {
  const { pauseForVideo, resumeAfterVideo } = useMusic();
  const playbackActiveRef = useRef(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const hasVideo = Boolean(video.src) && !videoFailed;

  useEffect(() => {
    return () => {
      if (playbackActiveRef.current) void resumeAfterVideo();
    };
  }, [resumeAfterVideo]);

  function handlePlay() {
    if (!playbackActiveRef.current) {
      playbackActiveRef.current = true;
      pauseForVideo();
    }
    setVideoPlaying(true);
  }

  function releaseBackgroundMusic() {
    if (playbackActiveRef.current) {
      playbackActiveRef.current = false;
      void resumeAfterVideo();
    }
    setVideoPlaying(false);
  }

  function handleVideoError() {
    releaseBackgroundMusic();
    setVideoFailed(true);
  }

  return (
    <div className={styles.videoShell} data-playing={videoPlaying ? "true" : "false"}>
      {hasVideo && video.src ? (
        <video
          className={styles.video}
          style={
            video.poster.src
              ? { backgroundImage: `url("${video.poster.src}")` }
              : undefined
          }
          controls
          playsInline
          preload="metadata"
          poster={video.poster.src ?? undefined}
          aria-label={video.title}
          onPlay={handlePlay}
          onPause={releaseBackgroundMusic}
          onEnded={releaseBackgroundMusic}
          onError={handleVideoError}
        >
          <source src={video.src} type="video/mp4" />
          Trình duyệt của bạn không hỗ trợ phát video.
        </video>
      ) : (
        <div className={styles.videoFallback} role="status">
          <div
            className={styles.poster}
            style={{ aspectRatio: video.poster.aspectRatio }}
          >
            <ResponsiveMedia
              media={video.poster}
              sizes="(max-width: 900px) 94vw, 76vw"
              imageClassName={styles.posterImage}
              fallbackClassName={styles.posterFallback}
            />
            <span className={styles.posterShade} aria-hidden="true" />
          </div>
          <div className={styles.fallbackCard}>
            <span aria-hidden="true">▶</span>
            <div>
              <strong>Video không thể phát lúc này</strong>
              <p>{video.fallbackMessage}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
