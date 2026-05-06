import type { Position } from "@/types/map";
import type { ThemeId } from "@/types/theme";

export type ArtworkNode = {
  id: string;
  theme: ThemeId;
  title: string;
  category: string;
  era?: string;
  position: Position;
  imagePosition?: Position;
  image: string;
  imageCaption?: string;
  artworkMeta?: string[];
  artworkInfo: string;
  inspirationTitle?: string;
  inspirationImages?: {
    src: string;
    alt: string;
    caption?: string;
  }[];
  inspiration: string;
  keywords: string[];
};

export type ArtworkPanel = "artwork" | "inspiration";
