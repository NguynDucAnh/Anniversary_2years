export type CoupleMember = {
  id: string;
  displayName: string;
};

export type RouteCopy = {
  eyebrow: string;
  title: string;
  description: string;
  actionLabel: string;
};

export type SiteContent = {
  demo: boolean;
  title: string;
  englishTitle: string;
  subtitle: string;
  audioRecommendation: string;
  relationshipStartDate: string | null;
  openingMediaId: string | null;
  couple: CoupleMember[];
  signatureNickname: string;
  routes: {
    opening: RouteCopy;
    story: RouteCopy;
    gallery: RouteCopy;
    finale: RouteCopy;
  };
};
