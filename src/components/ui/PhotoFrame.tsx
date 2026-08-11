"use client";

import { classNames } from "@/lib/class-names";
import type { MediaRecord } from "@/types";
import { MediaFallback } from "./MediaFallback";
import { ResponsiveMedia } from "./ResponsiveMedia";

type PhotoFrameProps = {
  media: MediaRecord | null;
  caption?: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  eager?: boolean;
};

export function PhotoFrame({
  media,
  caption,
  className,
  imageClassName,
  sizes = "(max-width: 768px) 100vw, 50vw",
  eager = false,
}: PhotoFrameProps) {
  return (
    <figure
      className={classNames(
        "overflow-hidden rounded-[var(--radius-md)] border-[0.5rem] border-white bg-white shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div
        className="relative overflow-hidden bg-[var(--color-background-page)]"
        style={{ aspectRatio: media?.aspectRatio ?? "4 / 3" }}
      >
        {!media ? (
          <MediaFallback className="absolute inset-0" />
        ) : (
          <ResponsiveMedia
            key={media.src}
            media={media}
            sizes={sizes}
            eager={eager}
            imageClassName={imageClassName}
          />
        )}
      </div>
      {caption ? (
        <figcaption className="px-3 py-3 text-sm leading-6 text-[var(--color-text-secondary)]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
