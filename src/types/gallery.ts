export type MediaRecord = {
  id: string;
  src: string | null;
  alt: string;
  width: number;
  height: number;
  aspectRatio: string;
  date: string | null;
  location: string | null;
  blurDataURL: string | null;
};

export type GalleryContent = {
  title: string;
  description: string;
  items: MediaRecord[];
};
