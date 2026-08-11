"use client";

import { type MouseEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useMusic } from "@/components/music/MusicProvider";
import { ButtonLink } from "@/components/ui/Button";
import { DecorativeTape } from "@/components/ui/DecorativeTape";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import type { MediaRecord, SiteContent } from "@/types";
import styles from "./OpeningExperience.module.css";

type OpeningExperienceProps = {
  site: SiteContent;
  heroMedia: MediaRecord | null;
  relationshipDisplayDate: string | null;
};

export function OpeningExperience({
  site,
  heroMedia,
  relationshipDisplayDate,
}: OpeningExperienceProps) {
  const router = useRouter();
  const { hasTrack, status, play } = useMusic();
  const [isLeaving, setIsLeaving] = useState(false);
  const navigationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const names = site.couple.map((person) => person.displayName).join(" & ");

  useEffect(() => {
    router.prefetch("/story");

    return () => {
      if (navigationTimer.current) clearTimeout(navigationTimer.current);
    };
  }, [router]);

  function openStory(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    if (isLeaving) return;

    void play();
    setIsLeaving(true);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const delay = reduceMotion ? 120 : 760;
    navigationTimer.current = setTimeout(() => router.push("/story"), delay);
  }

  const audioStatus = getAudioStatus(status, hasTrack);

  return (
    <main className={styles.page}>
      <AmbientDecorations />

      <div className={styles.shell}>
        <div className={styles.topline}>
          <span>Our little archive</span>
          <span aria-hidden="true">✦</span>
          <span>Two chapters · one story</span>
        </div>

        <div className={styles.heroGrid}>
          <section className={styles.copy}>
            <p className={styles.kicker}>{site.routes.opening.eyebrow}</p>
            <h1 className={styles.names}>{names}</h1>
            <p className={styles.subtitle}>{site.subtitle}</p>
            {relationshipDisplayDate && site.relationshipStartDate ? (
              <p className={styles.startDate}>
                Từ ngày{" "}
                <time dateTime={site.relationshipStartDate}>
                  {relationshipDisplayDate}
                </time>
              </p>
            ) : null}

            <div className={styles.audioNote} aria-live="polite">
              <span className={styles.audioIcon} aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span>
                <strong>{audioStatus.title}</strong>
                <small>{audioStatus.description}</small>
              </span>
            </div>

            <div className={styles.actions}>
              <ButtonLink
                href="/story"
                onClick={openStory}
                aria-disabled={isLeaving}
                aria-describedby="opening-audio-note"
                className={styles.startButton}
              >
                <span>
                  {isLeaving
                    ? "Đang mở câu chuyện..."
                    : site.routes.opening.actionLabel}
                </span>
                <span aria-hidden="true">↗</span>
              </ButtonLink>
              <p id="opening-audio-note" className={styles.recommendation}>
                {site.audioRecommendation}
              </p>
            </div>
          </section>

          <section
            className={styles.visual}
            aria-label="Khung ảnh mở đầu câu chuyện"
          >
            <div className={styles.photoWrap}>
              <DecorativeTape tone="warm" className={styles.tapeTop} />
              <PhotoFrame
                media={heroMedia}
                eager
                sizes="(max-width: 768px) 88vw, 46vw"
                className={styles.photo}
                caption={heroMedia?.alt}
              />
              <div className={styles.dateStamp}>
                <span>Ngày bắt đầu</span>
                <strong>{relationshipDisplayDate}</strong>
              </div>
            </div>

            <div className={styles.noteCard}>
              <span aria-hidden="true">✦</span>
              <p>15 mảnh ký ức</p>
              <small>trong hai chương của chúng mình</small>
            </div>
          </section>
        </div>

        <div className={styles.footerLine}>
          <span>01</span>
          <span className={styles.rule} aria-hidden="true" />
          <span>Opening</span>
        </div>
      </div>

      {isLeaving ? (
        <div className={styles.transitionOverlay} aria-hidden="true">
          <span>Chapter One</span>
        </div>
      ) : null}
    </main>
  );
}

function AmbientDecorations() {
  return (
    <div className={styles.ambient} aria-hidden="true">
      <span className={styles.glowPink} />
      <span className={styles.glowBlue} />
      <span className={styles.starOne}>✦</span>
      <span className={styles.starTwo}>❀</span>
    </div>
  );
}

function getAudioStatus(status: string, hasTrack: boolean) {
  if (!hasTrack || status === "unavailable") {
    return {
      title: "Nhạc nền hiện không khả dụng",
      description: "Bạn vẫn có thể mở câu chuyện mà không cần âm thanh.",
    };
  }

  if (status === "blocked") {
    return {
      title: "Trình duyệt chưa phát được nhạc",
      description: "Bạn vẫn có thể tiếp tục và bật lại ở điều khiển âm thanh sau.",
    };
  }

  if (status === "playing") {
    return {
      title: "Âm thanh đang phát",
      description: "Nhạc nền sẽ theo bạn qua các chương.",
    };
  }

  return {
    title: "Bật âm thanh khi bắt đầu",
    description: "Nhạc chỉ phát sau khi bạn chủ động mở câu chuyện.",
  };
}
