import { Eye, Feather, Zap, Droplet, type LucideIcon } from "lucide-react";

// Shared per-service-category icon used everywhere a photo would normally
// go (service rows, portfolio tiles, lightbox) so the brand-gradient art
// panels stay visually consistent with what each image represents.
export const categoryIcons: Record<"brows" | "lashes" | "laser" | "face", LucideIcon> = {
  brows: Eye,
  lashes: Feather,
  laser: Zap,
  face: Droplet,
};
