export interface Service {
  id: string;
  title: string;
  icon: string;
  description: string;
  duration: string;
  priceFrom: string;
  category: "hair" | "nails" | "face" | "care";
}

export interface PriceItem {
  name: string;
  duration: string;
  price: string;
}

export interface PriceCategory {
  category: string;
  items: PriceItem[];
}

export interface GalleryItem {
  id: string;
  category: "hair" | "coloring" | "manicure" | "pedicure" | "eyebrows" | "before-after";
  title: string;
  aspect: "portrait" | "square" | "landscape";
  file: string;
  src?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  instagram: string;
  bio: string;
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

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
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
