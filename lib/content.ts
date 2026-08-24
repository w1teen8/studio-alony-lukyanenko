import servicesData from "@/content/services.json";
import galleryData from "@/content/gallery.json";
import reviewsData from "@/content/reviews.json";
import settingsData from "@/content/settings.json";
import type { Service, GalleryItem, Review, Settings } from "@/lib/types";

export const services = servicesData as Service[];
export const gallery = galleryData as GalleryItem[];
export const reviews = reviewsData as Review[];
export const settings = settingsData as Settings;
