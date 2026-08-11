import type { Metadata } from "next";
import { PageTransition } from "@/components/providers/PageTransition";
import { StoryTimeline } from "@/components/story/StoryTimeline";
import {
  getMemoryMedia,
  getQuestionById,
  memoryContent,
  siteContent,
} from "@/lib/content";

export const metadata: Metadata = {
  title: `${siteContent.routes.story.title} | ${siteContent.title}`,
  description: siteContent.routes.story.description,
};

export default function StoryPage() {
  const entries = memoryContent.memories.map((memory) => ({
    memory,
    media: getMemoryMedia(memory),
    question: getQuestionById(memory.questionId),
  }));

  return (
    <PageTransition>
      <StoryTimeline
        chapters={memoryContent.chapters}
        entries={entries}
        pageCopy={siteContent.routes.story}
      />
    </PageTransition>
  );
}
