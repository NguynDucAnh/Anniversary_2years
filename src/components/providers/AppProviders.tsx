"use client";

import type { ReactNode } from "react";
import { MusicProvider } from "@/components/music/MusicProvider";
import { HeartCursor } from "@/components/providers/HeartCursor";
import type { PlaylistContent } from "@/types";

type AppProvidersProps = {
  children: ReactNode;
  playlist: PlaylistContent;
};

export function AppProviders({
  children,
  playlist,
}: AppProvidersProps) {
  return (
    <MusicProvider playlist={playlist}>
      {children}
      <HeartCursor />
    </MusicProvider>
  );
}
