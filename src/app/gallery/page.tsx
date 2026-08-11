import type { Metadata } from "next";
import { GalleryExperience } from "@/components/gallery/GalleryExperience";
import { PageTransition } from "@/components/providers/PageTransition";
import { galleryContent, siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: `${siteContent.routes.gallery.title} | ${siteContent.title}`,
  description: galleryContent.description,
};

export default function GalleryPage() {
  return (
    <PageTransition>
      <GalleryExperience
        content={galleryContent}
        pageCopy={siteContent.routes.gallery}
      />
    </PageTransition>
  );
}
