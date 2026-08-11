export type PlaylistTrack = {
  id: string;
  title: string;
  artist: string;
  href: string | null;
};

export type PlaylistContent = {
  title: string;
  description: string;
  backgroundTrack: {
    src: string | null;
    title: string;
    artist: string;
  };
  tracks: PlaylistTrack[];
};
