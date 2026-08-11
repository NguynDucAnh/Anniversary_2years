import type { MediaRecord } from "./gallery";

export type FinaleContent = {
  openingSentence: string;
  paragraphs: string[];
  signature: string;
  finalSentence: string;
  replayLabel: string;
  video: {
    title: string;
    showTitle: boolean;
    src: string | null;
    poster: MediaRecord;
    fallbackMessage: string;
  };
};
