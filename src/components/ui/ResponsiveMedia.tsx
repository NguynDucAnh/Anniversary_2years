"use client";

import Image from "next/image";
import { useState } from "react";
import { classNames } from "@/lib/class-names";
import type { MediaRecord } from "@/types";
import { MediaFallback } from "./MediaFallback";

type ResponsiveMediaProps = {
  media: MediaRecord | null;
  sizes: string;
  eager?: boolean;
  imageClassName?: string;
  fallbackClassName?: string;
};

export function ResponsiveMedia({
  media,
  sizes,
  eager = false,
  imageClassName,
  fallbackClassName,
}: ResponsiveMediaProps) {
  const [failed, setFailed] = useState(false);
  const source = media?.src ?? null;

  if (!media || !source || failed) {
    return (
      <MediaFallback
        className={classNames("absolute inset-0", fallbackClassName)}
      />
    );
  }

  return (
    <Image
      src={source}
      alt={media.alt}
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      placeholder={media.blurDataURL ? "blur" : "empty"}
      blurDataURL={media.blurDataURL ?? undefined}
      unoptimized={source.endsWith(".svg")}
      className={classNames("object-cover", imageClassName)}
      onError={() => setFailed(true)}
    />
  );
}
