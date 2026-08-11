"use client";

import {
  type MouseEvent,
  type SyntheticEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { ButtonLink } from "@/components/ui/Button";
import { ResponsiveMedia } from "@/components/ui/ResponsiveMedia";
import type { GalleryContent, MediaRecord, RouteCopy } from "@/types";
import styles from "./GalleryExperience.module.css";

type GalleryExperienceProps = {
  content: GalleryContent;
  pageCopy: RouteCopy;
};

export function GalleryExperience({
  content,
  pageCopy,
}: GalleryExperienceProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const lightboxTitleId = useId();
  const lightboxDescriptionId = useId();
  const isOpen = selectedIndex !== null;
  const selectedItem = selectedIndex === null ? null : content.items[selectedIndex];

  const showPrevious = useCallback(() => {
    setSelectedIndex((current) => {
      if (current === null || content.items.length === 0) return null;
      return (current - 1 + content.items.length) % content.items.length;
    });
  }, [content.items.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((current) => {
      if (current === null || content.items.length === 0) return null;
      return (current + 1) % content.items.length;
    });
  }, [content.items.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else if (!isOpen && dialog.open) {
      dialog.close();
      document.body.style.overflow = "";
      triggerRef.current?.focus();
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrevious();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      } else if (event.key === "Escape") {
        event.preventDefault();
        setSelectedIndex(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, showNext, showPrevious]);

  function openLightbox(index: number, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setSelectedIndex(index);
  }

  function closeLightbox() {
    setSelectedIndex(null);
  }

  function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
    event.preventDefault();
    closeLightbox();
  }

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) closeLightbox();
  }

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <span className={styles.heroGlow} aria-hidden="true" />
        <p className={styles.eyebrow}>{pageCopy.eyebrow}</p>
        <h1>{content.title}</h1>
        <p className={styles.description}>{content.description}</p>
        <a className={styles.scrollCue} href="#gallery-grid">
          <span aria-hidden="true">↓</span>
          Xem từng khung hình
        </a>
      </header>

      <section
        id="gallery-grid"
        className={styles.gallerySection}
        aria-labelledby="gallery-heading"
      >
        <div className={styles.galleryHeading}>
          <div>
            <p className={styles.sectionEyebrow}>Memory album</p>
            <h2 id="gallery-heading">Hai mươi lăm mảnh ghép</h2>
          </div>
          <p>
            Chọn một khung hình để mở toàn màn hình. Dùng phím mũi tên để xem
            tiếp và phím Escape để đóng.
          </p>
        </div>

        {content.items.length === 0 ? (
          <div className={styles.emptyState} role="status">
            <span aria-hidden="true">◇</span>
            <h3>Album đang chờ những khung hình đầu tiên</h3>
            <p>Ảnh sẽ xuất hiện tại đây sau khi nội dung được cập nhật.</p>
          </div>
        ) : (
          <ol className={styles.masonry} aria-label="Album ảnh của chúng mình">
            {content.items.map((item, index) => (
              <li key={item.id} className={styles.masonryItem}>
                <GalleryCard
                  item={item}
                  index={index}
                  onOpen={(trigger) => openLightbox(index, trigger)}
                />
              </li>
            ))}
          </ol>
        )}
      </section>

      <footer className={styles.nextChapter}>
        <p>Album đã mở. Còn một điều nhỏ ở chương cuối.</p>
        <ButtonLink href="/finale">{pageCopy.actionLabel}</ButtonLink>
      </footer>

      <dialog
        ref={dialogRef}
        className={styles.lightbox}
        aria-labelledby={lightboxTitleId}
        aria-describedby={lightboxDescriptionId}
        onCancel={handleCancel}
        onClick={handleBackdropClick}
      >
        {selectedItem && selectedIndex !== null ? (
          <div className={styles.lightboxPanel}>
            <div className={styles.lightboxTopbar}>
              <p aria-live="polite">
                {(selectedIndex + 1).toString().padStart(2, "0")} /{" "}
                {content.items.length.toString().padStart(2, "0")}
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                className={styles.closeButton}
                onClick={closeLightbox}
                aria-label="Đóng ảnh toàn màn hình"
              >
                <span aria-hidden="true">×</span>
                Đóng
              </button>
            </div>

            <div className={styles.lightboxBody}>
              <button
                type="button"
                className={styles.previousButton}
                onClick={showPrevious}
                aria-label="Xem ảnh trước"
              >
                <span aria-hidden="true">←</span>
              </button>

              <figure className={styles.lightboxFigure}>
                <div
                  className={styles.lightboxMedia}
                  style={{ aspectRatio: selectedItem.aspectRatio }}
                >
                  <ResponsiveMedia
                    key={selectedItem.id}
                    media={selectedItem}
                    sizes="100vw"
                    eager
                    imageClassName={styles.lightboxImage}
                    fallbackClassName={styles.lightboxFallback}
                  />
                </div>
                <figcaption className={styles.lightboxCaption}>
                  <div>
                    <p id={lightboxTitleId}>{selectedItem.alt}</p>
                    <p id={lightboxDescriptionId}>{selectedItem.date}</p>
                  </div>
                  {selectedItem.location ? (
                    <p className={styles.location}>⌖ {selectedItem.location}</p>
                  ) : null}
                </figcaption>
              </figure>

              <button
                type="button"
                className={styles.nextButton}
                onClick={showNext}
                aria-label="Xem ảnh tiếp theo"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </main>
  );
}

type GalleryCardProps = {
  item: MediaRecord;
  index: number;
  onOpen: (trigger: HTMLButtonElement) => void;
};

function GalleryCard({ item, index, onOpen }: GalleryCardProps) {
  return (
    <button
      type="button"
      className={styles.galleryCard}
      onClick={(event) => onOpen(event.currentTarget)}
      aria-label={`Mở ${item.alt}`}
    >
      <span
        className={styles.cardMedia}
        style={{ aspectRatio: item.aspectRatio }}
      >
        <ResponsiveMedia
          key={item.src}
          media={item}
          sizes="(max-width: 520px) 92vw, (max-width: 760px) 44vw, (max-width: 1100px) 30vw, 22vw"
          eager={index < 4}
          imageClassName={styles.cardImage}
          fallbackClassName={styles.cardFallback}
        />
        <span className={styles.cardNumber} aria-hidden="true">
          {(index + 1).toString().padStart(2, "0")}
        </span>
      </span>
      <span className={styles.cardCaption}>
        <span>{item.date}</span>
        {item.location ? <span>⌖ {item.location}</span> : null}
      </span>
    </button>
  );
}
