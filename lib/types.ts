export interface Service {
  id: string;
  title: string;
  icon: string;
  description: string;
  duration: string;
  priceFrom: string;
  category: "brows" | "lashes" | "laser" | "face";
  image: string;
}

export type GalleryTileSize = "large" | "wide" | "tall" | "medium" | "small";

export interface GalleryItem {
  id: string;
  category: "brows" | "lashes" | "laser" | "face";
  title: string;
  size: GalleryTileSize;
  file: string;
  src?: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  service: string;
}

export interface WorkingHours {
  days: string;
  hours: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Settings {
  brand: {
    name: string;
    shortName: string;
    tagline: string;
  };
  contacts: {
    phone: string;
    phoneHref: string;
    instagram: string;
    instagramHref: string;
    email: string;
    address: string;
    mapsUrl: string;
    mapEmbedUrl: string;
    coordinates: { lat: number; lng: number };
  };
  workingHours: WorkingHours[];
  stats: Stat[];
  media: {
    heroImage: string | null;
  };
}
