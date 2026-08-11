import finaleData from "@/data/content/finale.json";
import galleryData from "@/data/content/gallery.json";
import memoriesData from "@/data/content/memories.json";
import playlistData from "@/data/content/playlist.json";
import questionsData from "@/data/content/questions.json";
import siteData from "@/data/content/site.json";
import { formatVietnameseDisplayDate } from "@/lib/date-format";
import type {
  FinaleContent,
  GalleryContent,
  InteractiveQuestion,
  MediaRecord,
  Memory,
  MemoryContent,
  PlaylistContent,
  QuestionContent,
  SiteContent,
} from "@/types";

export const siteContent = siteData as SiteContent;
export const relationshipDisplayDate = formatVietnameseDisplayDate(
  siteContent.relationshipStartDate,
);
export const memoryContent = memoriesData as MemoryContent;
export const galleryContent = galleryData as GalleryContent;
export const playlistContent = playlistData as PlaylistContent;
export const questionContent = questionsData as QuestionContent;
export const finaleContent = finaleData as FinaleContent;

const mediaById = new Map(
  galleryContent.items.map((item) => [item.id, item] as const),
);
const questionById = new Map(
  questionContent.questions.map((question) => [question.id, question] as const),
);

export function getMediaById(id: string): MediaRecord | null {
  return mediaById.get(id) ?? null;
}

export function getMemoryMedia(memory: Memory): MediaRecord[] {
  return [memory.coverImage, ...memory.images]
    .map(getMediaById)
    .filter((item): item is MediaRecord => item !== null);
}

export function getQuestionById(id: string | null): InteractiveQuestion | null {
  return id ? (questionById.get(id) ?? null) : null;
}

export const content = {
  site: siteContent,
  memories: memoryContent,
  gallery: galleryContent,
  playlist: playlistContent,
  questions: questionContent,
  finale: finaleContent,
} as const;

function validateContent() {
  if (siteContent.demo) {
    throw new Error("The active dataset must be marked as real content.");
  }

  if (
    memoryContent.memories.length < 10 ||
    memoryContent.memories.length > 15
  ) {
    throw new Error("Real content must contain between 10 and 15 memories.");
  }

  if (galleryContent.items.length !== 25) {
    throw new Error("Real content must contain exactly 25 media records.");
  }

  if (
    questionContent.questions.length < 3 ||
    questionContent.questions.length > 5
  ) {
    throw new Error("Real content must contain between 3 and 5 questions.");
  }

  if (
    !siteContent.relationshipStartDate ||
    !/^\d{4}-\d{2}-\d{2}$/.test(siteContent.relationshipStartDate)
  ) {
    throw new Error("The relationship start date must use YYYY-MM-DD.");
  }

  const mediaIds = galleryContent.items.map((item) => item.id);
  if (new Set(mediaIds).size !== mediaIds.length) {
    throw new Error("Media IDs must be unique.");
  }

  const memoryIds = memoryContent.memories.map((memory) => memory.id);
  if (new Set(memoryIds).size !== memoryIds.length) {
    throw new Error("Memory IDs must be unique.");
  }

  const questionIds = questionContent.questions.map((question) => question.id);
  if (new Set(questionIds).size !== questionIds.length) {
    throw new Error("Question IDs must be unique.");
  }

  const missingMedia = memoryContent.memories.flatMap((memory) =>
    [memory.coverImage, ...memory.images].filter((id) => !mediaById.has(id)),
  );

  if (missingMedia.length > 0) {
    throw new Error(`Unknown media IDs: ${missingMedia.join(", ")}`);
  }

  const missingSources = galleryContent.items
    .filter((item) => !item.src)
    .map((item) => item.id);
  if (missingSources.length > 0) {
    throw new Error(`Media sources are required: ${missingSources.join(", ")}`);
  }

  if (
    siteContent.openingMediaId &&
    !mediaById.has(siteContent.openingMediaId)
  ) {
    throw new Error(`Unknown opening media ID: ${siteContent.openingMediaId}`);
  }

  const memoryById = new Map(
    memoryContent.memories.map((memory) => [memory.id, memory] as const),
  );
  for (const question of questionContent.questions) {
    const memory = memoryById.get(question.memoryId);
    if (!memory || memory.questionId !== question.id) {
      throw new Error(`Question link is inconsistent: ${question.id}`);
    }
  }

  for (const memory of memoryContent.memories) {
    if (memory.questionId && !questionById.has(memory.questionId)) {
      throw new Error(`Unknown question ID: ${memory.questionId}`);
    }
  }
}

validateContent();
