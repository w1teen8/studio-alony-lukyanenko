import servicesData from "@/content/services.json";
import pricesData from "@/content/prices.json";
import galleryData from "@/content/gallery.json";
import teamData from "@/content/team.json";
import reviewsData from "@/content/reviews.json";
import faqData from "@/content/faq.json";
import settingsData from "@/content/settings.json";
import type {
  Service,
  PriceCategory,
  GalleryItem,
  TeamMember,
  Review,
  FaqItem,
  Settings,
} from "@/lib/types";

export const services = servicesData as Service[];
export const prices = pricesData as PriceCategory[];
export const gallery = galleryData as GalleryItem[];
export const team = teamData as TeamMember[];
export const reviews = reviewsData as Review[];
export const faq = faqData as FaqItem[];
export const settings = settingsData as Settings;
