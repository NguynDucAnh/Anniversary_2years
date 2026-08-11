export type MemoryChapter = 1 | 2;
export type MemoryTone = "default" | "difficult";

export type Memory = {
  id: string;
  chapter: MemoryChapter;
  date: string;
  title: string;
  shortDescription: string;
  location: string | null;
  coverImage: string;
  images: string[];
  featured: boolean;
  questionId: string | null;
  tone: MemoryTone;
};

export type MemoryContent = {
  chapters: Array<{
    id: MemoryChapter;
    eyebrow: string;
    title: string;
    description: string;
  }>;
  memories: Memory[];
};
