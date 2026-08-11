import type { Metadata } from "next";
import { FinaleExperience } from "@/components/finale/FinaleExperience";
import { PageTransition } from "@/components/providers/PageTransition";
import { finaleContent, siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: `${siteContent.routes.finale.title} | ${siteContent.title}`,
  description: siteContent.routes.finale.description,
};

export default function FinalePage() {
  return (
    <PageTransition>
      <FinaleExperience
        content={finaleContent}
        pageCopy={siteContent.routes.finale}
      />
    </PageTransition>
  );
}
