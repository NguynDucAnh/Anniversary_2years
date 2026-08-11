"use client";

import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { ButtonLink } from "@/components/ui/Button";
import { ChapterHeading } from "@/components/ui/ChapterHeading";
import { EditorialCard } from "@/components/ui/EditorialCard";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { ProgressMarker } from "@/components/ui/ProgressMarker";
import { classNames } from "@/lib/class-names";
import type {
  InteractiveQuestion,
  MediaRecord,
  Memory,
  MemoryContent,
  RouteCopy,
} from "@/types";
import styles from "./StoryTimeline.module.css";

type StoryEntry = {
  memory: Memory;
  media: MediaRecord[];
  question: InteractiveQuestion | null;
};

type StoryTimelineProps = {
  chapters: MemoryContent["chapters"];
  entries: StoryEntry[];
  pageCopy: RouteCopy;
};

type ProgressStyle = CSSProperties & { "--story-progress": string };

export function StoryTimeline({
  chapters,
  entries,
  pageCopy,
}: StoryTimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const memoryElements = useRef(new Map<string, HTMLElement>());
  const [activeMemoryId, setActiveMemoryId] = useState(entries[0]?.memory.id);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame: number | null = null;

    const updateProgress = () => {
      frame = null;
      const anchor = window.innerHeight * 0.42;
      let closestId = entries[0]?.memory.id;
      let closestDistance = Number.POSITIVE_INFINITY;

      for (const entry of entries) {
        const element = memoryElements.current.get(entry.memory.id);
        if (!element) continue;

        const rect = element.getBoundingClientRect();
        const distance = Math.abs(rect.top + rect.height * 0.25 - anchor);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestId = entry.memory.id;
        }
      }

      if (closestId) setActiveMemoryId(closestId);

      const timeline = timelineRef.current;
      if (timeline) {
        const rect = timeline.getBoundingClientRect();
        const nextProgress = ((anchor - rect.top) / rect.height) * 100;
        setProgress(Math.max(0, Math.min(nextProgress, 100)));
      }
    };

    const requestUpdate = () => {
      if (frame === null) frame = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [entries]);

  const activeIndex = Math.max(
    entries.findIndex((entry) => entry.memory.id === activeMemoryId),
    0,
  );
  const progressStyle: ProgressStyle = {
    "--story-progress": `${progress}%`,
  };

  function scrollToMemory(id: string) {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    memoryElements.current.get(id)?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "center",
    });
  }

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <span className={styles.heroGlow} aria-hidden="true" />
        <p className={styles.eyebrow}>{pageCopy.eyebrow}</p>
        <h1>{pageCopy.title}</h1>
        <p className={styles.heroDescription}>{pageCopy.description}</p>
        <a className={styles.scrollCue} href="#timeline-start">
          <span aria-hidden="true">↓</span>
          Cuộn để bắt đầu
        </a>
      </header>

      <nav className={styles.progressRail} aria-label="Tiến trình câu chuyện">
        <span className={styles.progressRailLine} aria-hidden="true">
          <span style={{ height: `${progress}%` }} />
        </span>
        {entries.map((entry, index) => (
          <ProgressMarker
            key={entry.memory.id}
            label={(index + 1).toString().padStart(2, "0")}
            active={index === activeIndex}
            completed={index < activeIndex}
            onSelect={() => scrollToMemory(entry.memory.id)}
          />
        ))}
      </nav>

      <div
        id="timeline-start"
        ref={timelineRef}
        className={styles.timeline}
        style={progressStyle}
      >
        <span className={styles.timelineLine} aria-hidden="true">
          <span />
        </span>

        {chapters.map((chapter) => {
          const chapterEntries = entries.filter(
            (entry) => entry.memory.chapter === chapter.id,
          );

          return (
            <section
              key={chapter.id}
              className={styles.chapter}
              aria-label={chapter.title}
            >
              <ChapterHeading
                eyebrow={chapter.eyebrow}
                title={chapter.title}
                description={chapter.description}
                chapterNumber={chapter.id}
              />

              <div className={styles.chapterMemories}>
                {chapterEntries.map((entry) => {
                  const globalIndex = entries.findIndex(
                    (candidate) => candidate.memory.id === entry.memory.id,
                  );

                  return (
                    <MemoryTimelineItem
                      key={entry.memory.id}
                      entry={entry}
                      index={globalIndex}
                      setElement={(element) => {
                        if (element) {
                          memoryElements.current.set(entry.memory.id, element);
                        } else {
                          memoryElements.current.delete(entry.memory.id);
                        }
                      }}
                    />
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <footer className={styles.nextChapter}>
        <p>Hai chương nhỏ, một album đang chờ phía trước.</p>
        <ButtonLink href="/gallery">{pageCopy.actionLabel}</ButtonLink>
      </footer>
    </main>
  );
}

type MemoryTimelineItemProps = {
  entry: StoryEntry;
  index: number;
  setElement: (element: HTMLElement | null) => void;
};

function MemoryTimelineItem({
  entry,
  index,
  setElement,
}: MemoryTimelineItemProps) {
  const { memory, media, question } = entry;
  const side = index % 2 === 0 ? "left" : "right";

  if (memory.tone === "difficult") {
    return (
      <article
        id={memory.id}
        ref={setElement}
        className={classNames(styles.memoryRow, styles.difficultRow)}
      >
        <TimelineNode index={index} />
        <ScrollReveal className={styles.difficultReveal}>
          <EditorialCard
            as="div"
            tone="lavender"
            className={styles.difficultCard}
          >
            <span className={styles.difficultSymbol} aria-hidden="true">
              —
            </span>
            <MemoryCopy memory={memory} index={index} />
          </EditorialCard>
        </ScrollReveal>
      </article>
    );
  }

  return (
    <article
      id={memory.id}
      ref={setElement}
      className={classNames(
        styles.memoryRow,
        side === "left" ? styles.left : styles.right,
      )}
    >
      <ScrollReveal className={styles.mediaReveal}>
        <MemoryMediaLayout media={media} memoryId={memory.id} />
      </ScrollReveal>

      <TimelineNode index={index} />

      <ScrollReveal className={styles.copyReveal}>
        <EditorialCard
          as="div"
          tone={memory.featured ? "pink" : "paper"}
          className={styles.storyCard}
        >
          <MemoryCopy memory={memory} index={index} />
          {question ? <MemoryQuestion question={question} /> : null}
        </EditorialCard>
      </ScrollReveal>
    </article>
  );
}

function TimelineNode({ index }: { index: number }) {
  return (
    <span className={styles.timelineNode} aria-hidden="true">
      {(index + 1).toString().padStart(2, "0")}
    </span>
  );
}

function MemoryCopy({ memory, index }: { memory: Memory; index: number }) {
  return (
    <>
      <div className={styles.memoryMeta}>
        <span>{memory.date}</span>
        {memory.location ? <span>⌖ {memory.location}</span> : null}
      </div>
      {memory.featured ? (
        <span className={styles.featuredLabel}>Khoảnh khắc nổi bật</span>
      ) : null}
      <p className={styles.memoryNumber} aria-hidden="true">
        Memory {(index + 1).toString().padStart(2, "0")}
      </p>
      <h3>{memory.title}</h3>
      <p className={styles.memoryDescription}>{memory.shortDescription}</p>
    </>
  );
}

function MemoryMediaLayout({
  media,
  memoryId,
}: {
  media: MediaRecord[];
  memoryId: string;
}) {
  const layoutClass =
    media.length >= 3
      ? styles.mediaThree
      : media.length === 2
        ? styles.mediaTwo
        : styles.mediaOne;

  return (
    <div className={classNames(styles.mediaLayout, layoutClass)}>
      {media.slice(0, 3).map((item, index) => (
        <PhotoFrame
          key={item.id}
          media={item}
          sizes="(max-width: 900px) 82vw, 38vw"
          className={styles.photoFrame}
          imageClassName={styles.photoAsset}
          caption={`${memoryId.replace("memory-", "Kỷ niệm ")} · ảnh ${index + 1}`}
        />
      ))}
    </div>
  );
}

function MemoryQuestion({ question }: { question: InteractiveQuestion }) {
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const selectedChoice = question.choices.find(
    (choice) => choice.id === selectedChoiceId,
  );

  return (
    <div className={styles.question}>
      <p className={styles.questionLabel}>Một câu hỏi nhỏ</p>
      <p className={styles.questionPrompt}>{question.prompt}</p>
      <div className={styles.questionChoices} role="group" aria-label={question.prompt}>
        {question.choices.map((choice) => (
          <button
            key={choice.id}
            type="button"
            className={classNames(
              styles.questionChoice,
              selectedChoiceId === choice.id && styles.questionChoiceSelected,
            )}
            aria-pressed={selectedChoiceId === choice.id}
            onClick={() => setSelectedChoiceId(choice.id)}
          >
            {choice.label}
          </button>
        ))}
      </div>
      <p className={styles.questionResponse} aria-live="polite">
        {selectedChoice?.response ?? "Không có đáp án đúng hay sai ở đây."}
      </p>
    </div>
  );
}

function ScrollReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.dataset.visible = "true";
      return;
    }

    element.dataset.enhanced = "true";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.dataset.visible = "true";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12%", threshold: 0.12 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={elementRef} className={classNames(styles.reveal, className)}>
      {children}
    </div>
  );
}
