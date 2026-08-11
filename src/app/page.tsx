import { OpeningExperience } from "@/components/opening/OpeningExperience";
import { PageTransition } from "@/components/providers/PageTransition";
import {
  getMediaById,
  relationshipDisplayDate,
  siteContent,
} from "@/lib/content";

export default function OpeningPage() {
  return (
    <PageTransition>
      <OpeningExperience
        site={siteContent}
        heroMedia={
          siteContent.openingMediaId
            ? getMediaById(siteContent.openingMediaId)
            : null
        }
        relationshipDisplayDate={relationshipDisplayDate}
      />
    </PageTransition>
  );
}
