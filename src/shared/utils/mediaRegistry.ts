import type { ImageMetadata } from "astro";
import heroMithai from "@/assets/editorial/hero-mithai.jpg";
import storyCraft from "@/assets/editorial/story-craft.jpg";
import storyIngredients from "@/assets/editorial/story-ingredients.jpg";
import kajuKatliStyle from "@/assets/editorial/kaju-katli-style.jpg";
import motichoorLadduStyle from "@/assets/editorial/motichoor-laddu-style.jpg";
import gulabJamunStyle from "@/assets/editorial/gulab-jamun-style.jpg";
import rasmalaiStyle from "@/assets/editorial/rasmalai-style.jpg";
import kesarPedaStyle from "@/assets/editorial/kesar-peda-style.jpg";
import besanLadduStyle from "@/assets/editorial/besan-laddu-style.jpg";
import farsanKhamanDhokla from "@/assets/editorial/farsan-khaman-dhokla.jpg";
import farsanKhandvi from "@/assets/editorial/farsan-khandvi.jpg";
import farsanFafdaGathiya from "@/assets/editorial/farsan-fafda-gathiya.jpg";
import farsanPatraChevdo from "@/assets/editorial/farsan-patra-chevdo.jpg";

export const MEDIA_REGISTRY = {
  "hero-mithai": heroMithai,
  "story-craft": storyCraft,
  "story-ingredients": storyIngredients,
  "kaju-katli-style": kajuKatliStyle,
  "motichoor-laddu-style": motichoorLadduStyle,
  "gulab-jamun-style": gulabJamunStyle,
  "rasmalai-style": rasmalaiStyle,
  "kesar-peda-style": kesarPedaStyle,
  "besan-laddu-style": besanLadduStyle,
  "farsan-khaman-dhokla": farsanKhamanDhokla,
  "farsan-khandvi": farsanKhandvi,
  "farsan-fafda-gathiya": farsanFafdaGathiya,
  "farsan-patra-chevdo": farsanPatraChevdo,
} as const satisfies Record<string, ImageMetadata>;

export type MediaKey = keyof typeof MEDIA_REGISTRY;

export function getMediaAsset(key: string | null | undefined): ImageMetadata | null {
  if (!key) return null;
  if (key in MEDIA_REGISTRY) {
    return MEDIA_REGISTRY[key as MediaKey];
  }
  return null;
}
